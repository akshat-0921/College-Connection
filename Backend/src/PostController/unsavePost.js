import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const unsavePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user.id;

    const existingSave = await prisma.savedPost.findUnique({
      where: {
        userId_postId: { userId, postId },
      },
    });

    if (!existingSave) {
      return res.status(404).json({ message: "Saved post not found" });
    }

    await prisma.savedPost.delete({
      where: { id: existingSave.id },
    });

    return res.status(200).json({ message: "Post unsaved successfully" });
  } catch (err) {
    console.error("Unsave post error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export default unsavePost;
