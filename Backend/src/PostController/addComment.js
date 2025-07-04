import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// 1. Add Comment (with update logic)
const addComment = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user.id;
    const { content } = req.body;

    console.log("Adding comment - PostId:", postId, "UserId:", userId);

    if (!content || content.trim() === "") {
      return res.status(400).json({ message: "Comment content cannot be empty." });
    }

    // Check if user has already commented on this post
    const existingComment = await prisma.comment.findUnique({
      where: {
        postId_authorId: {
          postId,
          authorId: userId,
        },
      },
    });

    if (existingComment) {
      console.log("Updating existing comment:", existingComment.id);
      // Update the existing comment instead
      const updated = await prisma.comment.update({
        where: { id: existingComment.id },
        data: {
          content: content.trim(),
          updatedAt: new Date(),
        },
      });

      return res.status(200).json({ message: "Comment updated", comment: updated });
    }

    // Create new comment
    console.log("Creating new comment");
    const comment = await prisma.comment.create({
      data: {
        content: content.trim(),
        postId,
        authorId: userId,
      },
    });

    return res.status(201).json({ message: "Comment added", comment });
  } catch (err) {
    console.error("Error in addComment:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export default addComment;
