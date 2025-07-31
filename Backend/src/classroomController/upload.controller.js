// FILE: backend/src/controllers/upload.controller.js

import { uploadOnCloudinary, uploadDataStream } from '../uploadController/upload.controller.js';

/**
 * Controller for handling assignment/submission file uploads.
 * This function is called *after* the `multer` middleware has saved the file to a temporary local directory.
 */
export const uploadAttachmentFile = async (req, res) => {
  // 1. Check if a file was actually uploaded by multer.
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }

  // 2. Get the local path of the temporarily saved file.
  const localFilePath = req.file.path;

  // 3. Call your utility function to upload the file from the local path to Cloudinary.
  const cloudinaryResponse = await uploadOnCloudinary(localFilePath);

  // 4. Handle potential upload failure.
  if (!cloudinaryResponse) {
    return res.status(500).json({ message: 'Failed to upload file to cloud storage.' });
  }

  // 5. If successful, send back a response with the file's public URL and original name.
  res.status(201).json({
    message: 'File uploaded successfully!',
    file: {
      url: cloudinaryResponse.secure_url, // The secure URL from Cloudinary
      name: req.file.originalname,      // The original name of the file
    },
  });
};


/**
 * Controller for uploading whiteboard images.
 * This function receives a base64 data URL in the request body.
 */
export const uploadWhiteboardImage = async (req, res) => {
  const { imageDataUrl, sessionId } = req.body;

  // 1. Validate the incoming request.
  if (!imageDataUrl || !sessionId) {
    return res.status(400).json({ message: 'Image data and session ID are required.' });
  }

  // 2. Call the utility function to upload the data stream directly to Cloudinary.
  const cloudinaryResponse = await uploadDataStream(imageDataUrl, "classroom_whiteboards");

  // 3. Handle potential upload failure.
  if (!cloudinaryResponse) {
    return res.status(500).json({ message: 'Failed to upload whiteboard image.' });
  }

  // 4. (Optional but recommended) Update the database with the URL of the saved whiteboard.
  try {
      await prisma.whiteboardState.update({
          where: { sessionId },
          data: {
              // Store the URL in the 'state' JSON field.
              state: { url: cloudinaryResponse.secure_url, type: 'image' },
              updatedAt: new Date(),
          },
      });
  } catch (dbError) {
      console.error("Failed to save whiteboard URL to DB:", dbError);
      // Decide if you want to fail the whole request or just log the error.
  }

  // 5. If successful, send back the response.
  res.status(201).json({
    message: 'Whiteboard saved successfully!',
    file: {
      url: cloudinaryResponse.secure_url,
    }
  });
};