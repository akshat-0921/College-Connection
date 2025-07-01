import express from "express";
import { PrismaClient } from "@prisma/client";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer"

const prisma = new PrismaClient();

// Signup with OTP verification
// {
//   "name": "Abhay Das",
//   "email": "abhayd_ug_22@ece.nits.ac.in",
//   "password": "123",
//   "role": "STUDENT",
//   "department": "CSE",
//   "dob": "2003-08-15",
//   "gender": "Male",
//   "scholarId": "2214172"
// }
export const Signup = async (req, res) => {
  const { name, email, password, role, department, dob, gender, scholarId, otp } = req.body;

  try {
    // Check if the email already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists. Please login.' });
    }

    // Verify OTP
    const otpRecord = await prisma.otp.findFirst({ where: { email } });

    if (!otpRecord || otpRecord.otp !== otp || otpRecord.expiresAt < new Date()) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    // Hash the password
    const hashedPassword = await argon2.hash(password);

    // Create a new user
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
        department,
        dob: new Date(dob),
        gender,
        scholarId: role === "STUDENT" ? scholarId : null,
        job: null, // Professors will update later
      },
    });

    // Remove OTP record after successful signup
    await prisma.otp.delete({ where: { id: otpRecord.id } });

    // Generate JWT token
    const token = jwt.sign(
      {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    // Set cookie with the token
    res.cookie("access_token", token, {
      httpOnly: true,
      sameSite: "Lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days in milliseconds
    });

    return res.status(201).json({
      message: "User created & authenticated successfully",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
      token,
    });
  } catch (error) {
    console.error("Error during signup:", error);
    return res.status(500).json({ message: "Internal server error during signup" });
  }
};