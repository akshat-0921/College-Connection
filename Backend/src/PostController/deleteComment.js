import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user.id;

    const comment = await prisma.comment.findUnique({ where: { id: commentId } });

    if (!comment || comment.authorId !== userId) {
      return res.status(403).json({ message: "Unauthorized or comment not found" });
    }

    await prisma.comment.delete({ where: { id: commentId } });

    return res.status(200).json({ message: "Comment deleted" });
  } catch (err) {
    console.error("Error in deleteComment:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export default deleteComment;
