import { prisma } from '../utils/prismaClient.js';

export const isMember = async (req, res, next) => {
  const { classroomId } = req.params;
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ message: 'Authentication required.' });
  try {
    const member = await prisma.classroomMember.findUnique({ where: { classroomId_userId: { classroomId, userId } } });
    if (!member) return res.status(403).json({ message: 'Forbidden: You are not a member of this class.' });
    req.memberRole = member.role;
    next();
  } catch (error) {
    res.status(500).json({ message: 'Server error while verifying membership.' });
  }
};

export const isProfessor = (req, res, next) => {
  if (req.memberRole !== 'PROFESSOR') return res.status(403).json({ message: 'Forbidden: Professor access required.' });
  next();
};