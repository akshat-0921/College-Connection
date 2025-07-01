import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Update user details based on role (STUDENT or PROFESSOR)
 * Expects: id, role, and fields to update in req.body
 */
export const updateUser = async (req, res) => {
  const { role, name, department, dob, gender, scholarId, job } = req.body;
  
  const id = req.user.id;
  try {
    // Find the existing user
    const existingUser = await prisma.user.findUnique({ where: { id } });

    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Build data to update based on role
    let updateData = {
      name,
      department,
      dob: new Date(dob),
      gender,
    };

    if (role === "STUDENT") {
      updateData.scholarId = scholarId;
      updateData.job = null; // clear job field for students
    } else if (role === "PROFESSOR") {
      updateData.job = job;
      updateData.scholarId = null; // clear scholarId for professors
    } else {
      return res.status(400).json({ message: "Invalid role provided" });
    }

    // Perform the update
    const updatedUser = await prisma.user.update({
      where: { id },
      data: updateData,
    });

    return res.json({
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Error updating user:", error);
    return res.status(500).json({ message: "Internal server error during update" });
  }
};
