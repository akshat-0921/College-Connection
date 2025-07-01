import { generateOtp } from "../utils/otpGenerate.js";
import { sendOtpEmail } from "../utils/sendOtpMail.js";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const sendOtp = async (req, res) => {
  const { email } = req.body;

  try {
    // Check if the user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists. Please login.' });
    }

    const now = new Date();

    // Check if OTP already exists for the email
    const existingOtp = await prisma.otp.findFirst({ where: { email } });

    if (existingOtp) {
      // Check if it was created less than 1 minute ago
      const timeSinceCreation = (now - existingOtp.createdAt) / 1000; // in seconds

      if (timeSinceCreation < 60) {
        // Less than 1 minute has passed; ask user to wait
        const waitTime = Math.ceil(60 - timeSinceCreation);
        return res.status(429).json({
          message: `OTP already sent. Please wait ${waitTime} seconds before requesting again.`,
        });
      }

      // Generate new OTP since more than 1 minute passed
      const otp = generateOtp();
      const expiresAt = new Date(now.getTime() + 5 * 60 * 1000); // 5 minutes validity

      await prisma.otp.update({
        where: { id: existingOtp.id },
        data: {
          otp: otp,
          expiresAt: expiresAt,
          createdAt: now, // update createdAt to now
        },
      });

      await sendOtpEmail(email, otp);
      console.log('Existing OTP updated and resent.');

      return res.json({ message: 'OTP resent successfully' });
    }

    // No existing OTP: create new
    const otp = generateOtp();
    const expiresAt = new Date(now.getTime() + 5 * 60 * 1000); // 5 minutes validity

    await prisma.otp.create({
      data: {
        email: email,
        otp: otp,
        expiresAt: expiresAt,
        createdAt: now,
      },
    });

    await sendOtpEmail(email, otp);
    console.log('New OTP created and sent.');

    res.json({ message: 'OTP sent successfully' });
  } catch (error) {
    console.error('Error sending OTP:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
