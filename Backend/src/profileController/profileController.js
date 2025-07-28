import { PrismaClient } from "@prisma/client";
import { uploadOnCloudinary } from "../utils/uploadOnCloudinary.js"; // Adjust path if necessary

const prisma = new PrismaClient();

/**
 * @desc Get current user's profile
 */
export const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        posts: {
          orderBy: { createdAt: "desc" },
          include: {
            likes: true,
            comments: true,
          },
        },
        _count: {
          select: { posts: true, postLikes: true, comments: true },
        }
      },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    // Don't send the password back
    const { password, ...userProfile } = user;

    res.json({ success: true, user: userProfile });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * @desc Update user profile details (text fields)
 */
export const updateProfileDetails = async (req, res) => {
  const { name, department, dob, gender, scholarId, job } = req.body;
  const userId = req.user.id;

  try {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Build the data object with only the fields that are provided
    let updateData = {
      name,
      department,
      dob: dob ? new Date(dob) : undefined,
      gender,
    };

    if (user.role === "STUDENT") {
      updateData.scholarId = scholarId;
    } else if (user.role === "PROFESSOR") {
      updateData.job = job;
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: updateData,
    });
    
    const { password, ...userProfile } = updatedUser;

    res.json({
      message: "Profile updated successfully",
      user: userProfile,
    });
  } catch (error) {
    console.error("Error updating user details:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * @desc Generic function to update an image field
 */
const updateUserImage = async (req, res, imageType) => {
    const userId = req.user.id;
    const localFilePath = req.file?.path;

    if (!localFilePath) {
        return res.status(400).json({ message: "No file uploaded." });
    }

    try {
        const cloudinaryResponse = await uploadOnCloudinary(localFilePath);
        if (!cloudinaryResponse?.url) {
            return res.status(500).json({ message: "Failed to upload image." });
        }

        const data = {};
        if (imageType === 'profile') {
            data.profileImage = cloudinaryResponse.url;
        } else if (imageType === 'cover') {
            data.coverImage = cloudinaryResponse.url;
        }

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: data,
        });

        res.json({
            message: `${imageType === 'profile' ? 'Profile' : 'Cover'} image updated successfully.`,
            url: cloudinaryResponse.url,
        });
    } catch (error) {
        console.error(`Error updating ${imageType} image:`, error);
        res.status(500).json({ message: "Internal server error." });
    }
};

/**
 * @desc Update user profile image
 */
export const updateProfileImage = (req, res) => {
    updateUserImage(req, res, 'profile');
};

/**
 * @desc Update user cover image
 */
export const updateCoverImage = (req, res) => {
    updateUserImage(req, res, 'cover');
};