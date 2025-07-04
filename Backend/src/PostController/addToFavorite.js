import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const addToFavorite = async (req, res) => {
  try {
    const userId = req.user.id; // assumes authentication middleware sets req.user
    const { postId } = req.body;

    if (!postId) {
      return res.status(400).json({ error: "Post ID is required." });
    }

    // Check if the post is already favorited
    const alreadyFavorited = await prisma.favoritePost.findUnique({
      where: {
        userId_postId: {
          userId,
          postId,
        },
      },
    });

    if (alreadyFavorited) {
      return res.status(409).json({ message: "Post is already in favorites." });
    }

    // Add to favorites
    const favorite = await prisma.favoritePost.create({
      data: {
        userId,
        postId,
      },
    });

    return res.status(201).json({ message: "Post added to favorites.", favorite });
  } catch (error) {
    console.error("Add to Favorite Error:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
};

export default addToFavorite;
