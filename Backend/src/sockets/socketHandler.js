import { prisma } from '../utils/prismaClient.js';

export const handleSocketEvents = (io) => {
  io.on('connection', (socket) => {
    // General purpose room for classroom-wide events like session start/end
    socket.on('join_classroom', (classroomId) => {
        socket.join(`classroom-${classroomId}`);
    });

    // Persistent chat for a classroom
    socket.on('join_classroom_chat', (classroomId) => socket.join(`classroom-chat-${classroomId}`));
    socket.on('chat:send_message', async ({ classroomId, content, senderId }) => {
      try {
        const message = await prisma.chatMessage.create({
          data: { classroomId, content, senderId },
          include: { sender: { select: { id: true, name: true, profileImage: true } } },
        });
        io.to(`classroom-chat-${classroomId}`).emit('chat:receive_message', message);
      } catch (error) { console.error('Error saving chat message:', error); }
    });

    // Live session rooms for whiteboard and ephemeral chat
    socket.on('join_live_session', ({ sessionId }) => socket.join(`live-session-${sessionId}`));
    socket.on('whiteboard:draw', ({ sessionId, drawData }) => socket.to(`live-session-${sessionId}`).emit('whiteboard:draw', drawData));
    socket.on('whiteboard:clear', ({ sessionId }) => io.to(`live-session-${sessionId}`).emit('whiteboard:clear'));
    socket.on('livechat:send_message', ({ sessionId, message }) => io.to(`live-session-${sessionId}`).emit('livechat:receive_message', message));
  });
};
