import { prisma } from '../utils/prismaClient.js';

export const createAssignment = async (req, res) => {
    const { classroomId } = req.params;
    const { title, description, points, dueDate, attachments } = req.body;
    
    if (!title) {
        return res.status(400).json({ message: "Assignment title is required." });
    }

    try {
        // Check if user can create assignments in this classroom
        const classroom = await prisma.classroom.findUnique({
            where: { id: classroomId }
        });

        if (!classroom) {
            return res.status(404).json({ message: "Classroom not found." });
        }

        // Only classroom owner or professors can create assignments
        const canCreate = classroom.professorId === req.user.id || req.user.role === 'PROFESSOR';
        
        if (!canCreate) {
            return res.status(403).json({ 
                message: "Only professors and classroom owners can create assignments." 
            });
        }

        const newAssignment = await prisma.assignment.create({
            data: { 
                title, 
                description, 
                points: points ? parseInt(points) : null, 
                dueDate: dueDate ? new Date(dueDate) : null, 
                attachments, 
                classroomId 
            }
        });

        res.status(201).json(newAssignment);
    } catch (error) {
        console.error('Create assignment error:', error);
        res.status(500).json({ message: "Failed to create assignment" });
    }
};

export const getClassroomAssignments = async (req, res) => {
    const { classroomId } = req.params;
    
    try {
        const assignments = await prisma.assignment.findMany({
            where: { classroomId },
            orderBy: { createdAt: 'desc' },
            include: { 
                submissions: { 
                    where: { studentId: req.user.id },
                    select: {
                        id: true,
                        status: true,
                        grade: true,
                        submittedAt: true,
                        feedback: true,
                        studentId: true
                    }
                }
            }
        });

        res.status(200).json(assignments);
    } catch (error) {
        console.error('Get assignments error:', error);
        res.status(500).json({ message: "Failed to fetch assignments" });
    }
};

export const getAssignmentSubmissions = async (req, res) => {
    const { assignmentId, classroomId } = req.params;
    
    try {
        // Check if user can view submissions (must be professor or classroom owner)
        const classroom = await prisma.classroom.findUnique({
            where: { id: classroomId }
        });

        if (!classroom) {
            return res.status(404).json({ message: "Classroom not found." });
        }

        const canView = classroom.professorId === req.user.id || req.user.role === 'PROFESSOR';
        
        if (!canView) {
            return res.status(403).json({ 
                message: "Only professors can view assignment submissions." 
            });
        }

        const submissions = await prisma.submission.findMany({
            where: { assignmentId },
            include: { 
                student: { 
                    select: { 
                        id: true, 
                        name: true, 
                        profileImage: true,
                        email: true,
                        scholarId: true
                    } 
                }
            },
            orderBy: { submittedAt: 'desc' }
        });

        res.status(200).json(submissions);
    } catch (error) {
        console.error('Get submissions error:', error);
        res.status(500).json({ message: "Failed to fetch submissions" });
    }
};

export const createSubmission = async (req, res) => {
    const { assignmentId, classroomId } = req.params;
    const { attachments } = req.body;
    
    if (!attachments || !attachments.files || attachments.files.length === 0) {
        return res.status(400).json({ message: "At least one file attachment is required." });
    }

    try {
        // Check if assignment exists and user has access to the classroom
        const assignment = await prisma.assignment.findFirst({
            where: { 
                id: assignmentId,
                classroomId: classroomId
            },
            include: {
                classroom: true
            }
        });

        if (!assignment) {
            return res.status(404).json({ message: "Assignment not found." });
        }

        // Check if assignment is past due date
        if (assignment.dueDate && new Date() > new Date(assignment.dueDate)) {
            return res.status(400).json({ 
                message: "Cannot submit assignment after due date." 
            });
        }

        const submission = await prisma.submission.upsert({
            where: { 
                assignmentId_studentId: { 
                    assignmentId, 
                    studentId: req.user.id 
                } 
            },
            update: { 
                attachments, 
                status: 'SUBMITTED', 
                submittedAt: new Date() 
            },
            create: { 
                assignmentId, 
                studentId: req.user.id, 
                attachments, 
                status: 'SUBMITTED' 
            },
            include: {
                student: {
                    select: {
                        id: true,
                        name: true,
                        profileImage: true
                    }
                }
            }
        });

        res.status(201).json(submission);
    } catch (error) {
        console.error('Create submission error:', error);
        res.status(500).json({ message: "Failed to create submission" });
    }
};

export const gradeSubmission = async (req, res) => {
    const { submissionId, classroomId } = req.params;
    const { grade, feedback, status = 'GRADED' } = req.body;
    
    try {
        // Check if user can grade submissions (must be professor or classroom owner)
        const classroom = await prisma.classroom.findUnique({
            where: { id: classroomId }
        });

        if (!classroom) {
            return res.status(404).json({ message: "Classroom not found." });
        }

        const canGrade = classroom.professorId === req.user.id || req.user.role === 'PROFESSOR';
        
        if (!canGrade) {
            return res.status(403).json({ 
                message: "Only professors can grade submissions." 
            });
        }

        // Verify submission exists and belongs to this classroom
        const submission = await prisma.submission.findFirst({
            where: { 
                id: submissionId,
                assignment: {
                    classroomId: classroomId
                }
            },
            include: {
                assignment: true,
                student: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        });

        if (!submission) {
            return res.status(404).json({ message: "Submission not found." });
        }

        const updatedSubmission = await prisma.submission.update({
            where: { id: submissionId },
            data: { 
                grade: grade ? parseInt(grade) : null, 
                feedback, 
                status: status || 'GRADED' 
            },
            include: {
                student: {
                    select: {
                        id: true,
                        name: true,
                        profileImage: true
                    }
                }
            }
        });

        res.status(200).json(updatedSubmission);
    } catch (error) {
        console.error('Grade submission error:', error);
        res.status(500).json({ message: "Failed to grade submission" });
    }
};

// New function to get a single assignment with details
export const getAssignmentById = async (req, res) => {
    const { assignmentId, classroomId } = req.params;
    
    try {
        const assignment = await prisma.assignment.findFirst({
            where: { 
                id: assignmentId,
                classroomId: classroomId
            },
            include: {
                submissions: {
                    where: { studentId: req.user.id },
                    select: {
                        id: true,
                        status: true,
                        grade: true,
                        submittedAt: true,
                        feedback: true,
                        attachments: true
                    }
                }
            }
        });

        if (!assignment) {
            return res.status(404).json({ message: "Assignment not found." });
        }

        res.status(200).json(assignment);
    } catch (error) {
        console.error('Get assignment by ID error:', error);
        res.status(500).json({ message: "Failed to fetch assignment details" });
    }
};



export async function getStudentSubmission({ classroomId, assignmentId, userId }) {
  if (!userId || !assignmentId) {
    throw { status: 400, message: 'Missing student or assignment ID' };
  }

  const member = await prisma.classroomMember.findFirst({
    where: {
      classroomId,
      userId,
    },
  });

  if (!member) {
    throw { status: 403, message: 'Not a member of this classroom' };
  }

  const submission = await prisma.submission.findUnique({
    where: {
      assignmentId_studentId: {
        assignmentId,
        studentId: userId,
      },
    },
    include: {
      student: {
        select: {
          id: true,
          name: true,
          email: true,
          profileImage: true,
        },
      },
    },
  });

  if (!submission) {
    throw { status: 404, message: 'Submission not found' };
  }

  return submission;
}
