import express from "express";
import { authenticateToken } from "../src/middlewares/authMiddleware.js";
import { upload } from "../src/middlewares/multerSetup.js";
import {
  getUserProfile,
  updateProfileDetails,
  updateProfileImage,
  updateCoverImage,
} from "../src/profileController/profileController.js";

const router = express.Router();

// @route   GET /api/profile
// @desc    Get current user's profile
// @access  Private
router.get("/", authenticateToken, getUserProfile);

// @route   PUT /api/profile
// @desc    Update user profile details (name, department, etc.)
// @access  Private
router.put("/", authenticateToken, updateProfileDetails);

// @route   PUT /api/profile/image
// @desc    Update user profile image
// @access  Private
router.put(
  "/image",
  authenticateToken,
  upload.single("profileImage"),
  updateProfileImage
);

// @route   PUT /api/profile/cover
// @desc    Update user cover image
// @access  Private
router.put(
  "/cover",
  authenticateToken,
  upload.single("coverImage"),
  updateCoverImage
);

export default router;