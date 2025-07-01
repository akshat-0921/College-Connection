import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user.id;

    // Check if post exists and belongs to the user
    const post = await prisma.post.findUnique({
      where: { id: postId },
      select: { authorId: true }
    });

    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }

    if (post.authorId !== userId) {
      return res.status(403).json({ success: false, message: "Unauthorized to delete this post" });
    }

    // Delete the post
    await prisma.post.delete({ where: { id: postId } });

    return res.status(200).json({ success: true, message: "Post deleted successfully" });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete post",
      error: error.message
    });
  }
};

export default deletePost;
