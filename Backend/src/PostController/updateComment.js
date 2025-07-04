import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user.id;
    const { content } = req.body;

    console.log("Updating comment - CommentId:", commentId, "UserId:", userId);

    if (!content || content.trim() === "") {
      return res.status(400).json({ message: "Comment content cannot be empty." });
    }

    const comment = await prisma.comment.findUnique({ where: { id: commentId } });

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.authorId !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const updated = await prisma.comment.update({
      where: { id: commentId },
      data: {
        content: content.trim(),
        updatedAt: new Date(),
      },
    });

    return res.status(200).json({ message: "Comment updated", comment: updated });
  } catch (err) {
    console.error("Error in updateComment:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export default updateComment;
