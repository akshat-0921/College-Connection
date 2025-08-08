import { Router } from 'express';
import { authenticateToken } from '../src/middlewares/authMiddleware.js';
import { isMember, canManageClassroom ,isClassroomOwnerOnly } from '../src/middlewares/isMember.js';
import * as classroom from '../src/classroomController/classroom.controller.js';
import * as post from '../src/classroomController/post.controller.js';
import * as assignment from '../src/classroomController/assignment.controller.js';
import * as live from '../src/classroomController/live.controller.js';

const router = Router();

// Classroom-level operations
router.post('/', authenticateToken, classroom.createClassroom);
router.get('/', authenticateToken, classroom.getUserClassrooms);
router.post('/join', authenticateToken, classroom.joinClassroom);
router.get('/:classroomId', authenticateToken, isMember, classroom.getClassroomById);
router.get('/:classroomId/members', authenticateToken, isMember, classroom.getClassroomMembers);

// Posts in classroom
router.post('/:classroomId/posts', authenticateToken, isMember, post.createClassroomPost);
router.get('/:classroomId/posts', authenticateToken, isMember, post.getClassroomPosts);

// Assignments - Updated with better permission handling
router.post('/:classroomId/assignments', authenticateToken, isMember,isClassroomOwnerOnly, assignment.createAssignment);
router.get('/:classroomId/assignments', authenticateToken, isMember, assignment.getClassroomAssignments);
router.get('/:classroomId/assignments/:assignmentId', authenticateToken, isMember, assignment.getAssignmentById);

// Submissions - Students can submit, professors can view all
router.get('/:classroomId/assignments/:assignmentId/submissions', authenticateToken, isMember, assignment.getAssignmentSubmissions);
router.post('/:classroomId/assignments/:assignmentId/submissions', authenticateToken, isMember, assignment.createSubmission);
router.put('/:classroomId/assignments/:assignmentId/submissions/:submissionId/grade', authenticateToken, isMember, assignment.gradeSubmission);
router.get('/:classroomId/assignments/:assignmentId/submissions/me',authenticateToken,isMember,assignment.getStudentSubmission);
// Live Sessions - Only professors can start sessions
router.post('/:classroomId/live', authenticateToken, isMember, canManageClassroom, live.startLiveSession);
router.get('/live/:sessionId/whiteboard', authenticateToken, live.getWhiteboardState);

export default router;