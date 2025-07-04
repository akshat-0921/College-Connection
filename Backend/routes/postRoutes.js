import express from "express";
import { upload } from "../src/middlewares/multerSetup.js";
import { authenticateToken } from "../src/middlewares/authMiddleware.js";

import createPost from "../src/PostController/createPost.js";
import updatePost from "../src/PostController/updatePost.js";
import deletePost from "../src/PostController/deletePost.js";
import getPostByFilter from "../src/PostController/getPostByFilter.js";
import getMyPost from "../src/PostController/getMyPost.js";
import likeUnlikePost from "../src/PostController/likeUnlikePost.js";
import savePost from "../src/PostController/savePost.js";
import unsavePost from "../src/PostController/unsavePost.js";
import addComment from "../src/PostController/addComment.js";
import updateComment from "../src/PostController/updateComment.js";
import deleteComment from "../src/PostController/deleteComment.js";
import likeUnlikeComment from "../src/PostController/likeUnlikeComment.js";
import viewAllComments from "../src/PostController/getAllCommentsOnPost.js";
import addToFavorite from "../src/PostController/addToFavorite.js";
import removeFromFavorite from "../src/PostController/removeFromFavorite.js";
import getFavoritePosts from "../src/PostController/getFavoritePost.js";
import getSavedPosts from "../src/PostController/getSavedPost.js";
import getLikedPosts from "../src/PostController/getLikedPost.js";
import report from "../src/PostController/report.js";

const router = express.Router();

router.post("/post", authenticateToken, upload.single("image"), createPost);
router.put("/post/:postId", authenticateToken, upload.single("image"), updatePost);
router.delete("/post/:postId", authenticateToken, deletePost);
router.get("/posts/filter", authenticateToken, getPostByFilter);
router.get("/posts/mine", authenticateToken, getMyPost);
router.post('/posts/:postId/like-toggle', authenticateToken, likeUnlikePost);
router.post("/posts/:postId/save", authenticateToken, savePost);
router.delete("/posts/:postId/unsave", authenticateToken, unsavePost);
router.post("/posts/:postId/comments", authenticateToken, addComment);
router.put("/comments/:commentId", authenticateToken, updateComment);
router.delete("/comments/:commentId", authenticateToken, deleteComment);
router.post("/comments/:commentId/like-toggle", authenticateToken, likeUnlikeComment);
router.get("/posts/:postId/comments", authenticateToken, viewAllComments);
router.post("/add-favorite", authenticateToken, addToFavorite);
router.delete("/remove-favorite", authenticateToken, removeFromFavorite);
router.get("/saved-posts", authenticateToken, getSavedPosts);
router.get("/favorite-posts", authenticateToken, getFavoritePosts);
router.get("/liked-posts", authenticateToken, getLikedPosts);
router.post('/report', authenticateToken, report);

export default router;
