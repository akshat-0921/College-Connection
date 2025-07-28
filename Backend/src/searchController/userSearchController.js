import { userSearchService } from "./userSearchServices.js";

export const searchUsers = async (req, res) => {
  const { q } = req.query;
  try {
    const users = await userSearchService.searchUsers(q || "");
    const sanitizedUsers = users.map(({ password, ...rest }) => rest);
    return res.json({ success: true, data: sanitizedUsers });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const getUserById = async (req, res) => {
  const { id } = req.params;
  const includePosts = req.query.includePosts === "true";

  try {
    const user = await userSearchService.prisma.user.findUnique({
      where: { id },
      include: includePosts
        ? {
            posts: {
              orderBy: { createdAt: "desc" },
              select: {
                id: true,
                content: true,
                image: true,
                createdAt: true,
              },
            },
          }
        : undefined,
    });

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, data: user });
  } catch (error) {
    console.error("Get user error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

