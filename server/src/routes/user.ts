import { Router, Response } from 'express';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

// Get current user
router.get('/me', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    res.json({
      success: true,
      data: req.user?.dbUser,
    });
  } catch (error) {
    console.error('[v0] Get user error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get user',
    });
  }
});

export default router;
