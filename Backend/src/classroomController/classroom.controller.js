import { prisma } from '../utils/prismaClient.js';

export const createClassroom = async (req, res) => {
    const { name, subject, description } = req.body;
    if (!name) return res.status(400).json({ message: "Classroom name is required." });
    
    try {
        const joinCode = Math.random().toString(36).substr(2, 8).toUpperCase();
        const newClassroom = await prisma.classroom.create({
            data: { name, subject, description, joinCode, professorId: req.user.id }
        });
        res.status(201).json(newClassroom);
    } catch (error) {
        console.error('Create classroom error:', error);
        res.status(500).json({ message: "Failed to create classroom" });
    }
};

export const getUserClassrooms = async (req, res) => {
    try {
        const asProf = await prisma.classroom.findMany({
            where: { professorId: req.user.id },
            include: { 
                professor: { select: { id: true, name: true, profileImage: true } },
                _count: { select: { members: true } }
            }
        });
        
        const asMember = await prisma.classroomMember.findMany({
            where: { userId: req.user.id },
            include: { 
                classroom: {
                    include: {
                        professor: { select: { id: true, name: true, profileImage: true } },
                        _count: { select: { members: true } }
                    }
                }
            }
        });
        
        const allClassrooms = [
            ...asProf.map(c => ({ ...c, roleInClass: 'PROFESSOR', memberCount: c._count.members + 1 })),
            ...asMember.map(m => ({ 
                ...m.classroom, 
                roleInClass: m.role, 
                memberCount: m.classroom._count.members + 1 
            }))
        ];
        
        res.status(200).json(allClassrooms);
    } catch (error) {
        console.error('Get user classrooms error:', error);
        res.status(500).json({ message: "Failed to fetch classrooms" });
    }
};

export const joinClassroom = async (req, res) => {
    const { joinCode } = req.body;
    if (!joinCode) return res.status(400).json({ message: "Join code is required." });
    
    try {
        const classroom = await prisma.classroom.findUnique({ where: { joinCode } });
        if (!classroom) return res.status(404).json({ message: "Invalid join code." });
        
        const existingMember = await prisma.classroomMember.findUnique({
            where: { classroomId_userId: { classroomId: classroom.id, userId: req.user.id } }
        });
        
        if (existingMember) return res.status(400).json({ message: "You are already a member of this classroom." });
        
        await prisma.classroomMember.create({
            data: { classroomId: classroom.id, userId: req.user.id, role: 'STUDENT' }
        });
        
        res.status(200).json({ message: "Successfully joined classroom!" });
    } catch (error) {
        console.error('Join classroom error:', error);
        res.status(500).json({ message: "Failed to join classroom" });
    }
};

export const getClassroomById = async (req, res) => {
    const { classroomId } = req.params;
    
    try {
        const classroom = await prisma.classroom.findUnique({
            where: { id: classroomId },
            include: {
                professor: { 
                    select: { id: true, name: true, profileImage: true, email: true, department: true } 
                },
                _count: { select: { members: true } }
            }
        });
        
        if (!classroom) return res.status(404).json({ message: "Classroom not found." });
        
        res.status(200).json({
            ...classroom,
            memberCount: classroom._count.members + 1 // +1 for professor
        });
    } catch (error) {
        console.error('Get classroom error:', error);
        res.status(500).json({ message: "Failed to fetch classroom details" });
    }
};

export const getClassroomMembers = async (req, res) => {
    const { classroomId } = req.params;
    
    try {
        // Fetch all members with their user details
        const members = await prisma.classroomMember.findMany({
            where: { classroomId },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        profileImage: true,
                        department: true,
                        scholarId: true,
                        role: true
                    }
                }
            },
            orderBy: [
                { role: 'asc' }, // PROFESSOR first, then STUDENT
                { joinedAt: 'asc' } // Earlier joiners first
            ]
        });

        // Also get the classroom professor info if needed
        const classroom = await prisma.classroom.findUnique({
            where: { id: classroomId },
            select: {
                professor: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        profileImage: true,
                        department: true,
                        role: true
                    }
                }
            }
        });

        res.status(200).json({
            members,
            professor: classroom?.professor
        });
    } catch (error) {
        console.error('Get classroom members error:', error);
        res.status(500).json({ message: "Failed to fetch classroom members" });
    }
};