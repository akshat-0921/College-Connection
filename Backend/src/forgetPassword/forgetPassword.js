import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import { sendResetPasswordEmail } from "../utils/sendResetPswdMail.js"; // you will create this

const prisma = new PrismaClient();

export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    // Check if user exists
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "No user found with this email" });
    }

    // Generate reset token valid for 15 minutes
    const resetToken = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    // Create reset password URL
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    // Send reset password email
    await sendResetPasswordEmail(email, resetUrl);

    return res.json({ message: "Password reset email sent successfully" });
  } catch (error) {
    console.error("Error in forgot password:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
