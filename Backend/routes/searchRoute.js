import express from "express";
import { searchUsers,getUserById } from "../src/searchController/userSearchController.js";

const router = express.Router();

router.get("/search", searchUsers);
router.get("/:id", getUserById);

export default router;
