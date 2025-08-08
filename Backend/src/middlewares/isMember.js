import { prisma } from '../utils/prismaClient.js';

// Middleware to check if user is a member of the classroom
export const isMember = async (req, res, next) => {
    const { classroomId } = req.params;
    const userId = req.user.id;

    try {
        // Check if user is the professor of the classroom
        const classroom = await prisma.classroom.findFirst({
            where: { 
                id: classroomId, 
                professorId: userId 
            }
        });

        if (classroom) {
            req.userRole = 'PROFESSOR';
            req.isClassroomOwner = true;
            return next();
        }

        // Check if user is a member of the classroom
        const member = await prisma.classroomMember.findUnique({
            where: {
                classroomId_userId: {
                    classroomId,
                    userId
                }
            }
        });

        if (member) {
            req.userRole = member.role;
            req.isClassroomOwner = false;
            return next();
        }

        return res.status(403).json({ message: 'Access denied. You are not a member of this classroom.' });
    } catch (error) {
        console.error('Member check error:', error);
        return res.status(500).json({ message: 'Server error while checking permissions.' });
    }
};

// Middleware to check if user is a professor (either by role or classroom ownership)
export const isProfessor = async (req, res, next) => {
    const { classroomId } = req.params;
    const userId = req.user.id;

    try {
        // Check if user is the professor/owner of the classroom
        const classroom = await prisma.classroom.findFirst({
            where: { 
                id: classroomId, 
                professorId: userId 
            }
        });

        

        // Also check if user has PROFESSOR role globally and is a member
        if (req.user.role === 'PROFESSOR') {
            const member = await prisma.classroomMember.findUnique({
                where: {
                    classroomId_userId: {
                        classroomId,
                        userId
                    }
                }
            });

            if (member && member.role === 'PROFESSOR') {
                return next();
            }
        }

        return res.status(403).json({ 
            message: 'Access denied. You must be a professor to perform this action.' 
        });
    } catch (error) {
        console.error('Professor check error:', error);
        return res.status(500).json({ message: 'Server error while checking permissions.' });
    }
};

// Middleware to check if user is a student
export const isStudent = async (req, res, next) => {
    if (req.userRole === 'STUDENT') {
        return next();
    }
    
    return res.status(403).json({ 
        message: 'Access denied. This action is only available to students.' 
    });
};

// Alternative middleware that checks classroom ownership or professor role
export const canManageClassroom = async (req, res, next) => {
    const { classroomId } = req.params;
    const userId = req.user.id;

    try {
        // Check if user owns the classroom
        const classroom = await prisma.classroom.findFirst({
            where: { 
                id: classroomId, 
                professorId: userId 
            }
        });

        if (classroom) {
            return next();
        }

        // Check if user is a PROFESSOR by global role
        if (req.user.role === 'PROFESSOR') {
            return next();
        }

        return res.status(403).json({ 
            message: 'Access denied. You must be a classroom owner or professor to manage this classroom.' 
        });
    } catch (error) {
        console.error('Classroom management check error:', error);
        return res.status(500).json({ message: 'Server error while checking permissions.' });
    }
};

// Middleware: Only the classroom owner (creator/professor) can proceed
export const isClassroomOwnerOnly = async (req, res, next) => {
    const { classroomId } = req.params;
    const userId = req.user.id;

    try {
        const classroom = await prisma.classroom.findFirst({
            where: {
                id: classroomId,
                professorId: userId
            }
        });

        if (classroom) {
            return next();
        }

        return res.status(403).json({
            message: 'Only the professor who created the classroom can perform this action.'
        });
    } catch (error) {
        console.error('Classroom ownership check error:', error);
        return res.status(500).json({ message: 'Server error while checking classroom ownership.' });
    }
};
