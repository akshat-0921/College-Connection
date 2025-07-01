import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export const deleteAccount = async (req, res) => {
  const token = req.cookies.access_token; // assuming token is in cookies

  if (!token) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    // Delete user from database
    await prisma.user.delete({
      where: { id: userId },
    });

    // Optional: clear cookie after deletion
    res.clearCookie("access_token");

    return res.json({ message: "Account deleted successfully" });
  } catch (error) {
    console.error("Error deleting account:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
