import express from "express";
import { upload } from "../src/middlewares/multerSetup.js";
import { authenticateToken } from "../src/middlewares/authMiddleware.js";

import createPost from "../src/PostController/createPost.js";
import updatePost from "../src/PostController/updatePost.js";
import deletePost from "../src/PostController/deletePost.js";
import getAllPost from "../src/PostController/getAllPost.js";
import getPostByFilter from "../src/PostController/getPostByFilter.js";

const router = express.Router();

router.post("/post", authenticateToken, upload.single("image"), createPost);
router.put("/post/:postId", authenticateToken, upload.single("image"), updatePost);
router.delete("/post/:postId", authenticateToken, deletePost);
router.get("/posts", authenticateToken, getAllPost);
router.get("/posts/filter", authenticateToken, getPostByFilter);

export default router;
