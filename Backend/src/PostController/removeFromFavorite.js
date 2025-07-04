import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const removeFromFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { postId } = req.body;

    if (!postId) {
      return res.status(400).json({ error: "Post ID is required." });
    }

    // Check if the post is actually favorited
    const favorite = await prisma.favoritePost.findUnique({
      where: {
        userId_postId: {
          userId,
          postId,
        },
      },
    });

    if (!favorite) {
      return res.status(404).json({ message: "Post is not in favorites." });
    }

    // Delete the favorite entry
    await prisma.favoritePost.delete({
      where: {
        userId_postId: {
          userId,
          postId,
        },
      },
    });

    return res.status(200).json({ message: "Post removed from favorites." });
  } catch (error) {
    console.error("Remove from Favorite Error:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
};

export default removeFromFavorite;