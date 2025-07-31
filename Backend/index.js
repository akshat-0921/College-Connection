// FILE: server.js (Your existing file, now updated)

import express from 'express';
import cors from "cors";
import morgan from 'morgan';
import helmet from "helmet";
import dotenv from "dotenv";
import cookieParser from 'cookie-parser';
import http from 'http'; // <-- ADDED for Socket.IO
import { Server } from 'socket.io'; // <-- ADDED for Socket.IO

// Your existing routes
import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import updateRoute from "./routes/updateRoute.js"
import forgotRoute from "./routes/forgetPswdRoute.js"
import searchRoute from "./routes/searchRoute.js"
import profileRoute from "./routes/profileRoutes.js"

// Your existing middleware
import { authenticateToken } from './src/middlewares/authMiddleware.js';

// --- NEW IMPORTS FOR CLASSROOM FEATURES ---
import apiRoutes from './routes/index.js'; // Central hub for all new API routes
import { handleSocketEvents } from './src/sockets/socketHandler.js';

dotenv.config();



const app = express();
const server = http.createServer(app); // <-- CHANGED: Wrap app in http server
const io = new Server(server, { // <-- ADDED: Initialize Socket.IO
  cors: {
    origin: 'http://localhost:5173',
    credentials: true,
  },
});

// --- Existing Middleware Setup ---
app.use(helmet());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
// Increase body limit for whiteboard image data
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan("dev"));
app.use(cookieParser());


// --- Existing Routes ---
app.use("/users", searchRoute);
app.use("/", forgotRoute);
app.use('/auth', authRoutes);
// The line below makes all subsequent routes protected by default
app.use(authenticateToken);
app.use('/auth', postRoutes);
app.use("/update", updateRoute);
app.use("/api/profile", profileRoute);


// --- NEW ROUTES FOR CLASSROOM FEATURES ---
// All new classroom, upload, etc., routes will be under the /api prefix
// The 'protect' middleware inside these routes will handle auth for them
app.use('/api', apiRoutes);


// Your existing test route
app.get('/test', (req,res) => {
    if (req.user) return res.json({ message: "Authenticated", user: req.user });
    return res.status(401).json({ message: "Not Authenticated" });
});


// --- NEW: INITIALIZE SOCKET.IO HANDLER ---
handleSocketEvents(io);


const PORT = process.env.PORT || 3000;
// --- CHANGED: Use 'server.listen' instead of 'app.listen' ---
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// --- NEW: Export the io instance for use in controllers ---
export const getIoInstance = () => {
    if (!io) throw new Error("Socket.io not initialized!");
    return io;
};