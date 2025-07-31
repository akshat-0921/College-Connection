// Add this import statement at the top of your file
import { prisma } from '../utils/prismaClient.js'; 

import { uploadOnCloudinary, uploadDataStream } from "../utils/uploadOnCloudinary.js"

export const uploadAttachmentFile = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
  const cloudinaryResponse = await uploadOnCloudinary(req.file.path);
  if (!cloudinaryResponse) return res.status(500).json({ message: 'Failed to upload file to cloud.' });
  res.status(201).json({ message: 'File uploaded successfully!', file: { url: cloudinaryResponse.secure_url, name: req.file.originalname } });
};

export const uploadWhiteboardImage = async (req, res) => {
    const { imageDataUrl, sessionId } = req.body;
    if (!imageDataUrl || !sessionId) return res.status(400).json({ message: 'Image data and session ID are required.' });
    const cloudinaryResponse = await uploadDataStream(imageDataUrl, "classroom_whiteboards");
    if (!cloudinaryResponse) return res.status(500).json({ message: 'Failed to upload whiteboard image.' });
    
    // This line will now work correctly because prisma is imported
    await prisma.whiteboardState.update({
        where: { sessionId },
        data: { state: { url: cloudinaryResponse.secure_url, type: 'image' }, updatedAt: new Date() },
    });
    res.status(201).json({ message: 'Whiteboard saved successfully!', file: { url: cloudinaryResponse.secure_url } });
};