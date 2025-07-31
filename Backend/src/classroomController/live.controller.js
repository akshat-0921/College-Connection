import { prisma } from '../utils/prismaClient.js';

export const startLiveSession = async (req, res) => {
    const { classroomId } = req.params;
    const { title } = req.body;
    try {
        const session = await prisma.liveSession.create({
            data: {
                title: title || `Live Session - ${new Date().toLocaleDateString()}`,
                classroomId,
                whiteboard: { create: { state: { lines: [] } } }
            },
            include: { whiteboard: true }
        });
        res.status(201).json(session);
    } catch (error) { res.status(500).json({ message: "Failed to start live session." }); }
};

export const getWhiteboardState = async (req, res) => {
    const { sessionId } = req.params;
    try {
        const whiteboard = await prisma.whiteboardState.findUnique({ where: { sessionId } });
        if (!whiteboard) return res.status(404).json({ message: "Whiteboard not found." });
        res.status(200).json(whiteboard);
    } catch (error) { res.status(500).json({ message: "Failed to get whiteboard state." }); }
};
