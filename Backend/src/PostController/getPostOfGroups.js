import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
//NEED TO BE CHANGED -> CURRENTLY ALL THE GROUP POST IS TAKEN OUT, BUT WE NEED MY GROUPS POSTS ONLY
//NOT TESTED
const getAllPost = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      where: { visibility: 'GRPS_ONLY' }, // <-- filter for PUBLIC visibility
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
