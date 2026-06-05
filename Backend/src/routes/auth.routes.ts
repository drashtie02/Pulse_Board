import { Router } from 'express';
import { registerUser,loginUser, refreshAccessToken, logoutUser } from '../controllers/auth.controller';

const router = Router();

// Register Route
router.post('/register', registerUser);     

// Login Route
router.post('/login', loginUser);       

// Refresh Token Route              
router.post('/refresh-token', refreshAccessToken);

// Logout Route
router.post('/logout', logoutUser);

export default router;