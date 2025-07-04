import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const report = async (req, res) => {
  try {
    const { reason, postId, commentId } = req.body;
    const userId = req.user.id;

    // Validate input
    if (!reason || (!postId && !commentId)) {
      return res.status(400).json({ message: 'Reason and either postId or commentId are required.' });
    }

    if (postId && commentId) {
      return res.status(400).json({ message: 'You can only report a post or a comment, not both.' });
    }

    const report = await prisma.report.create({
      data: {
        userId,
        reason,
        postId: postId || null,
        commentId: commentId || null,
      },
    });

    res.status(201).json({ message: 'Report submitted successfully.', report });
  } catch (err) {
    console.error('Error creating report:', err);
    res.status(500).json({ message: 'Internal server error.' });
  }
};

export default report;