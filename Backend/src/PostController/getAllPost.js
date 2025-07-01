import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const getAllPost = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        author: {
          select: {
            name: true,
            role: true,
            email: true
          }
        },
        comments: true,
        likes: true
      }
    });

    return res.status(200).json({ success: true, posts });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch posts', error: error.message });
  }
};

export default getAllPost;
