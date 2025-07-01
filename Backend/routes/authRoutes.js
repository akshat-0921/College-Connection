import express from 'express'
import { Signup } from '../src/authController/signUp.js'
import { Login } from '../src/authController/login.js'
import { Logout } from '../src/authController/logout.js'
import { authenticateToken } from '../src/middlewares/authMiddleware.js'
import { validateNitEmail } from '../src/middlewares/validateNitEmail.js'


const router = express.Router();

// Signup route with email validation
router.post("/signup", validateNitEmail, Signup);

// Login route with email validation
router.post("/login", validateNitEmail, Login);

// Logout route (protected)
router.post("/logout", authenticateToken, Logout);

export default router;
