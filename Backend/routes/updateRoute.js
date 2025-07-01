import express from 'express'
import { updateUser } from '../src/updateController/userUpdates.js';
import { deleteAccount } from '../src/authController/delete.js';
const router = express.Router();

router.put("/user",updateUser);
router.delete("/delete",deleteAccount);

export default router;
