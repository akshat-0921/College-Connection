// FILE: backend/src/routes/upload.routes.js

import { Router } from 'express';
import { authenticateToken } from '../src/middlewares/authMiddleware.js';
import { upload } from '../src/middlewares/multerSetup.js';
import { uploadAttachmentFile, uploadWhiteboardImage } from '../src/uploadController/upload.controller.js';

const router = Router();

// Route for uploading assignment/submission files (PDF, DOCX, etc.)
// The frontend form should use the field name 'attachment'
router.post('/attachment', authenticateToken, upload.single('attachment'), uploadAttachmentFile);

// Route for uploading whiteboard images, which are sent as a data URL from the frontend
router.post('/whiteboard', authenticateToken, uploadWhiteboardImage);

export default router;