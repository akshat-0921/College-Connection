import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const getMyPost = async (req, res) => {
  try {
    const userId = req.user.id; // Assumes authenticateToken adds user info to req

    const posts = await prisma.post.findMany({
      where: {
        authorId: userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        author: {
          select: {
            name: true,
            email: true,
            role: true,
            profileImage: true,
            department: true,
          },
        },
        comments: true,
        likes: true,
      },
    });

    return res.status(200).json({
      success: true,
      posts,
    });
  } catch (error) {
    console.error("❌ Error fetching my posts:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch your posts",
      error: error.message,
    });
  }
};

export default getMyPost;
