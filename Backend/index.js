import express from 'express'
import cors from "cors";
import morgan from 'morgan';
import helmet from "helmet";
import dotenv from "dotenv";
import cookieParser from 'cookie-parser';

import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import { authenticateToken } from './src/middlewares/authMiddleware.js';
import updateRoute from "./routes/updateRoute.js"
import forgotRoute from "./routes/forgetPswdRoute.js"
import searchRoute from "./routes/searchRoute.js"
import profileRoute from "./routes/profileRoutes.js"
dotenv.config();

const app = express();

app.use(helmet());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());

app.use("/users", searchRoute);
app.use("/",forgotRoute);
app.use('/auth',authRoutes);
app.use(authenticateToken);
app.use('/auth',postRoutes);
app.use("/update",updateRoute);
app.use("/api/profile", profileRoute);



app.get('/test',authenticateToken,(req,res) => {
    if (req.user) return res.json({ message: "Authenticated", user: req.user });
    return res.status(401).json({ message: "Not Authenticated" });
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});