import { Router } from 'express';
import { authenticateToken } from '../src/middlewares/authMiddleware.js';
import { isMember, isProfessor } from '../src/middlewares/role.middleware.js';
import * as classroom from '../src/classroomController/classroom.controller.js';
import * as post from '../src/classroomController/post.controller.js';
import * as assignment from '../src/classroomController/assignment.controller.js';
import * as live from '../src/classroomController/live.controller.js';

const router = Router();

// Classroom-level
router.post('/', authenticateToken, classroom.createClassroom);
router.get('/', authenticateToken, classroom.getUserClassrooms);
router.post('/join', authenticateToken, classroom.joinClassroom);
router.get('/:classroomId', authenticateToken, isMember, classroom.getClassroomById);
router.get('/:classroomId/members', authenticateToken, isMember, classroom.getClassroomMembers);

// Posts
router.post('/:classroomId/posts', authenticateToken, isMember, post.createClassroomPost);
router.get('/:classroomId/posts', authenticateToken, isMember, post.getClassroomPosts);

// Assignments
router.post('/:classroomId/assignments', authenticateToken, isMember, isProfessor, assignment.createAssignment);
router.get('/:classroomId/assignments', authenticateToken, isMember, assignment.getClassroomAssignments);

// Submissions
router.get('/:classroomId/assignments/:assignmentId/submissions', authenticateToken, isMember, isProfessor, assignment.getAssignmentSubmissions);
router.post('/:classroomId/assignments/:assignmentId/submissions', authenticateToken, isMember, assignment.createSubmission);
router.put('/:classroomId/assignments/:assignmentId/submissions/:submissionId/grade', authenticateToken, isMember, isProfessor, assignment.gradeSubmission);

// Live Sessions
router.post('/:classroomId/live', authenticateToken, isMember, isProfessor, live.startLiveSession);
router.get('/live/:sessionId/whiteboard', authenticateToken, live.getWhiteboardState);

export default router;