import { prisma } from '../utils/prismaClient.js';

export const createAssignment = async (req, res) => {
    const { classroomId } = req.params;
    const { title, description, points, dueDate, attachments } = req.body;
    if (!title) return res.status(400).json({ message: "Assignment title is required." });
    try {
        const newAssignment = await prisma.assignment.create({
            data: { title, description, points: points ? parseInt(points) : null, dueDate: dueDate ? new Date(dueDate) : null, attachments, classroomId }
        });
        res.status(201).json(newAssignment);
    } catch (error) { res.status(500).json({ message: "Failed to create assignment" }); }
};

export const getClassroomAssignments = async (req, res) => {
    const { classroomId } = req.params;
    try {
        const assignments = await prisma.assignment.findMany({
            where: { classroomId },
            orderBy: { createdAt: 'desc' },
            include: { submissions: { where: { studentId: req.user.id } } }
        });
        res.status(200).json(assignments);
    } catch (error) { res.status(500).json({ message: "Failed to fetch assignments" }); }
};

export const getAssignmentSubmissions = async (req, res) => {
    const { assignmentId } = req.params;
    try {
        const submissions = await prisma.submission.findMany({
            where: { assignmentId },
            include: { student: { select: { id: true, name: true, profileImage: true } } }
        });
        res.status(200).json(submissions);
    } catch (error) { res.status(500).json({ message: "Failed to fetch submissions" }); }
};

export const createSubmission = async (req, res) => {
    const { assignmentId } = req.params;
    const { attachments } = req.body;
    try {
        const submission = await prisma.submission.upsert({
            where: { assignmentId_studentId: { assignmentId, studentId: req.user.id } },
            update: { attachments, status: 'SUBMITTED', submittedAt: new Date() },
            create: { assignmentId, studentId: req.user.id, attachments, status: 'SUBMITTED' }
        });
        res.status(201).json(submission);
    } catch (error) { res.status(500).json({ message: "Failed to create submission" }); }
};

export const gradeSubmission = async (req, res) => {
    const { submissionId } = req.params;
    const { grade, feedback, status } = req.body;
    try {
        const updatedSubmission = await prisma.submission.update({
            where: { id: submissionId },
            data: { grade: grade ? parseInt(grade) : null, feedback, status: status || 'GRADED' }
        });
        res.status(200).json(updatedSubmission);
    } catch (error) { res.status(500).json({ message: "Failed to grade submission" }); }
};
