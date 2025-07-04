import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const getSavedPosts = async (req, res) => {
  try {
    const userId = req.user.id;

    const savedPosts = await prisma.savedPost.findMany({
      where: { userId },
      orderBy: { savedAt: "desc" },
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

    const posts = savedPosts.map(({ post }) => post);
    res.status(200).json({ success: true, posts });
  } catch (error) {
    console.error("Error fetching saved posts:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export default getSavedPosts;