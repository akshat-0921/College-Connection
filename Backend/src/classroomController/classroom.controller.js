import { prisma } from '../utils/prismaClient.js';
import { generateJoinCode } from '../utils/generateJoinCode.js';

export const createClassroom = async (req, res) => {
  if (req.user?.role !== 'PROFESSOR') return res.status(403).json({ message: 'Only professors can create classrooms.' });
  const { name, subject, description } = req.body;
  if (!name) return res.status(400).json({ message: 'Classroom name is required.' });
  try {
    const newClassroom = await prisma.classroom.create({
      data: { name, subject, description, joinCode: generateJoinCode(), professorId: req.user.id, members: { create: { userId: req.user.id, role: 'PROFESSOR' } } },
    });
    res.status(201).json(newClassroom);
  } catch (error) { res.status(500).json({ message: 'Failed to create classroom' }); }
};

export const joinClassroom = async (req, res) => {
  const { joinCode } = req.body;
  const userId = req.user.id;
  if (!joinCode) return res.status(400).json({ message: 'Join code is required.' });
  try {
    const classroom = await prisma.classroom.findUnique({ where: { joinCode } });
    if (!classroom) return res.status(404).json({ message: 'Classroom with this code not found.' });
    const existingMember = await prisma.classroomMember.findUnique({ where: { classroomId_userId: { classroomId: classroom.id, userId } } });
    if (existingMember) return res.status(409).json({ message: 'You are already a member of this classroom.' });
    await prisma.classroomMember.create({ data: { classroomId: classroom.id, userId, role: 'STUDENT' } });
    res.status(200).json({ message: 'Successfully joined classroom', classroomId: classroom.id });
  } catch (error) { res.status(500).json({ message: 'Failed to join classroom' }); }
};

export const getUserClassrooms = async (req, res) => {
  try {
    const memberships = await prisma.classroomMember.findMany({
      where: { userId: req.user.id },
      include: { classroom: { include: { professor: { select: { name: true } }, _count: { select: { members: true } } } } },
      orderBy: { classroom: { createdAt: 'desc' } }
    });
    const classrooms = memberships.map(m => ({ ...m.classroom, roleInClass: m.role, memberCount: m.classroom._count.members }));
    res.status(200).json(classrooms);
  } catch (error) { res.status(500).json({ message: 'Failed to fetch classrooms' }); }
};

export const getClassroomById = async (req, res) => {
    const { classroomId } = req.params;
    try {
        const classroom = await prisma.classroom.findUnique({
            where: { id: classroomId },
            include: { professor: { select: { id: true, name: true, profileImage: true } } }
        });
        if (!classroom) return res.status(404).json({ message: "Classroom not found" });
        res.status(200).json(classroom);
    } catch (error) { res.status(500).json({ message: "Failed to fetch classroom details" }); }
};

export const getClassroomMembers = async (req, res) => {
    const { classroomId } = req.params;
    try {
        const members = await prisma.classroomMember.findMany({
            where: { classroomId },
            include: { user: { select: { id: true, name: true, profileImage: true, email: true } } },
            orderBy: { role: 'asc' }
        });
        res.status(200).json(members);
    } catch (error) { res.status(500).json({ message: "Failed to fetch classroom members" }); }
};