import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const getPostByFilter = async (req, res) => {
  try {
    const { filter } = req.query;
    const userId = req.user.id;

    let whereCondition = {
      visibility: "PUBLIC",
    };

    if (filter === "Students") {
      whereCondition.author = { is: { role: "STUDENT" } };
    } else if (filter === "Professors") {
      whereCondition.author = { is: { role: "PROFESSOR" } };
    }

    const posts = await prisma.post.findMany({
      where: whereCondition,
      orderBy: { createdAt: "desc" },
      include: {
        author: {
          select: {
            name: true,
            role: true,
            email: true,
            department: true,
            profileImage: true,
          },
        },
        comments: {
          select: {
            id: true,
            content: true,
            authorId: true,
          },
        },
        likes: true,
      },
    });

    // Get current user's liked/saved/favorited post IDs
    const [likedPosts, savedPosts, favoritedPosts] = await Promise.all([
      prisma.postLike.findMany({ where: { userId } }),
      prisma.savedPost.findMany({ where: { userId } }),
      prisma.favoritePost.findMany({ where: { userId } }),
    ]);

    const likedSet = new Set(likedPosts.map((like) => like.postId));
    const savedSet = new Set(savedPosts.map((save) => save.postId));
    const favoriteSet = new Set(favoritedPosts.map((fav) => fav.postId));

    const enhancedPosts = posts.map((post) => {
      const userComment = post.comments.find((c) => c.authorId === userId);

      return {
        ...post,
        isLikedByCurrentUser: likedSet.has(post.id),
        isSavedByCurrentUser: savedSet.has(post.id),
        isFavoritedByCurrentUser: favoriteSet.has(post.id),
        hasCommentedByCurrentUser: !!userComment,
        currentUserComment: userComment || null,
      };
    });

    return res.status(200).json({ success: true, posts: enhancedPosts });
  } catch (error) {
    console.error("❌ getPostByFilter error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch posts by filter",
      error: error.message,
    });
  }
};

export default getPostByFilter;
