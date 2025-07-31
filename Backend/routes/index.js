import { Router } from 'express';
import classroomRoutes from './classroom.routes.js';
import uploadRoutes from './upload.routes.js';

const router = Router();
router.use('/classrooms', classroomRoutes);
router.use('/upload', uploadRoutes);

export default router;