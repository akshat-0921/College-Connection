import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const savePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user.id;

    const existingSave = await prisma.savedPost.findUnique({
      where: {
        userId_postId: { userId, postId },
      },
    });

    if (existingSave) {
      return res.status(400).json({ message: "Post already saved" });
    }

    await prisma.savedPost.create({
      data: { userId, postId },
    });

    return res.status(200).json({ message: "Post saved successfully" });
  } catch (err) {
    console.error("Save post error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export default savePost;
