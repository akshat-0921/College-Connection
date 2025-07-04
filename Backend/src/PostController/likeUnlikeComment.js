import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const likeUnlikeComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user.id;

    const existingLike = await prisma.commentLike.findUnique({
      where: {
        userId_commentId: {
          userId,
          commentId,
        },
      },
    });

    if (existingLike) {
      await prisma.commentLike.delete({ where: { id: existingLike.id } });
      return res.status(200).json({ message: "Comment unliked" });
    } else {
      await prisma.commentLike.create({
        data: { userId, commentId },
      });
      return res.status(200).json({ message: "Comment liked" });
    }
  } catch (err) {
    console.error("Error in likeUnlikeComment:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export default likeUnlikeComment;
