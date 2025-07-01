import express from 'express'
import { updateUser } from '../src/updateController/userUpdates.js';
const router = express.Router();

router.put("/user",updateUser)

export default router;
