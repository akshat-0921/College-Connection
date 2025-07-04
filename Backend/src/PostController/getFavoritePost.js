import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();


const getFavoritePosts = async (req, res) => {
  try {
    const userId = req.user.id;

    const favoritePosts = await prisma.favoritePost.findMany({
      where: { userId },
      orderBy: { favoritedAt: "desc" },
      include: {
        post: {
          include: {
            author: {
              select: {
                name: true,
                email: true,
                role: true,
                profileImage: true,
              },
            },
            comments: true,
            likes: true,
          },
        },
      },
    });

    const posts = favoritePosts.map(({ post }) => post);
    res.status(200).json({ success: true, posts });
  } catch (error) {
    console.error("Error fetching favorite posts:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export default getFavoritePosts;