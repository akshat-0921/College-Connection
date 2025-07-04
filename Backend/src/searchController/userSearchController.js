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
  try {
    const user = await userSearchService.prisma.user.findUnique({ where: { id } });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, data: user });
  } catch (error) {
    console.error("Get user error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
