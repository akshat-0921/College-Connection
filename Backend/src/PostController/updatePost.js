import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

import { uploadOnCloudinary } from "../utils/uploadOnCloudinary.js";

const updatePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { content, visibility } = req.body; 
    const userId = req.user.id;

    const post = await prisma.post.findUnique({
      where: { id: postId },
      select: { authorId: true },
    });

    if (!post || post.authorId !== userId) {
      return res.status(403).json({ success: false, message: "Unauthorized or post not found" });
    }

    let imageUrl;
    if (req.file) {
      const cloudinaryResponse = await uploadOnCloudinary(req.file.path);
      if (cloudinaryResponse) {
        imageUrl = cloudinaryResponse.secure_url;
      } else {
        return res.status(500).json({ success: false, message: "Image upload failed" });
      }
    }

    const updatedPost = await prisma.post.update({
      where: { id: postId },
      data: {
        content,
        ...(imageUrl && { image: imageUrl }),
        ...(visibility && { visibility }), // updated to accept enum Visibility: PUBLIC or GRPS_ONLY
      },
      include: {
        author: true,
        comments: true,
        likes: true,
      },
    });

    return res.status(200).json({ success: true, post: updatedPost });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update post",
      error: error.message,
    });
  }
};

export default updatePost;
