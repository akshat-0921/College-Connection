import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const viewAllComments = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user.id;

    const comments = await prisma.comment.findMany({
      where: { postId },
      orderBy: { createdAt: "desc" },
      include: {
        author: true,
        likes: { where: { userId } },
        _count: {
          select: { likes: true },
        },
      },
    });

    const formatted = comments.map((comment) => ({
      ...comment,
      isLikedByCurrentUser: comment.likes.length > 0,
      likeCount: comment._count.likes,
    }));

    return res.status(200).json({ comments: formatted });
  } catch (err) {
    console.error("Error fetching comments:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export default viewAllComments;
