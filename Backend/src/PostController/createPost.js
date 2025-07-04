import { PrismaClient } from "@prisma/client";
import { uploadOnCloudinary } from "../utils/uploadOnCloudinary.js";

const prisma = new PrismaClient();

const createPost = async (req, res) => {
  try {
    const { content, visibility } = req.body; // <-- visibility added
    const userId = req.user.id;

    console.log("User ID:", userId);
    console.log("Post content:", content);

    let imageUrl = null;
    if (req.file) {
      const cloudinaryResponse = await uploadOnCloudinary(req.file.path);
      if (cloudinaryResponse) {
        imageUrl = cloudinaryResponse.secure_url;
        console.log("Image URL:", imageUrl);
      } else {
        return res.status(500).json({ success: false, message: "Image upload failed" });
      }
    }

    const newPost = await prisma.post.create({
      data: {
        content,
        image: imageUrl,
        visibility, // <-- added visibility here
        author: {
          connect: { id: userId }
        }
      }
    });

    return res.status(201).json({ success: true, post: newPost });
  } catch (error) {
    console.error("Post creation error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create post",
      error: error.message
    });
  }
};

export default createPost;
