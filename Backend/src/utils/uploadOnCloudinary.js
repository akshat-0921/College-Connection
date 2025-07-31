import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import dotenv from 'dotenv';
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

export const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;
    const response = await cloudinary.uploader.upload(localFilePath, { resource_type: "auto", folder: "classroom_attachments" });
    fs.unlinkSync(localFilePath);
    return response;
  } catch (error) {
    if (fs.existsSync(localFilePath)) fs.unlinkSync(localFilePath);
    console.error("Cloudinary Upload Error:", error);
    return null;
  }
};

export const uploadDataStream = async (dataUrl, folder) => {
    try {
        if (!dataUrl) return null;
        const response = await cloudinary.uploader.upload(dataUrl, { resource_type: "image", folder });
        return response;
    } catch (error) {
        console.error("Cloudinary Data Stream Upload Error:", error);
        return null;
    }
}