import express from "express";
import { forgotPassword } from "../src/forgetPassword/forgetPassword.js";
import { resetPassword } from "../src/forgetPassword/resetPassword.js";

const router = express.Router();

router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

export default router;
