import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const likeUnlikePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user.id; 

    const existingLike = await prisma.postLike.findUnique({
      where: {
        userId_postId: {
          userId,
          postId,
        },
      },
    });

    if (existingLike) {
      // Unlike: Delete existing like
      await prisma.postLike.delete({
        where: {
          id: existingLike.id,
        },
      });
      return res.status(200).json({ message: 'Post unliked' });
    } else {
      // Like: Create new like
      await prisma.postLike.create({
        data: {
          userId,
          postId,
        },
      });
      return res.status(200).json({ message: 'Post liked' });
    }
  } catch (err) {
    console.error('Error in likeUnlikePost:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export default likeUnlikePost;