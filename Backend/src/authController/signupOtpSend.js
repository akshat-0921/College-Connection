import { generateOtp } from "../utils/otpGenerate.js";
import { sendOtpEmail } from "../utils/sendOtpMail.js";

// Send OTP endpoint
export const sendOtp = async (req, res) => {
  const { email } = req.body;

  try {
    // Check if the user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists. Please login.' });
    }

    // Check if OTP already exists for the email
    const existingOtp = await prisma.otp.findFirst({ where: { email } });

    if (existingOtp) {
      // Send the existing OTP via email
      await sendOtpEmail(email, existingOtp.code);
      console.log('OTP already sent to the email.');
      return res.json({ message: 'OTP already sent to the email.' });
    }

    // Generate OTP
    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // OTP valid for 5 minutes
    console.log('Generated OTP:', otp);
    console.log('Expires at:', expiresAt);

    // Create a new OTP record in the database
    await prisma.otp.create({
      data: { 
        email, 
        code: otp, 
        expiresAt 
      },
    });

    // Send OTP email
    await sendOtpEmail(email, otp);

    res.json({ message: 'OTP sent successfully' });
  } catch (error) {
    console.log('Error sending OTP:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
