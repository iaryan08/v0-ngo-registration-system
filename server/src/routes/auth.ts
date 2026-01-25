import { Router, Response } from 'express';
import { User } from '../models/User';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { userSchema } from '../../../lib/validations';

const router = Router();

// Sync user from Firebase to MongoDB
router.post('/sync-user', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const validated = userSchema.parse(req.body);
    
    // Check if user exists
    let user = await User.findOne({ firebaseUid: validated.firebaseUid });
    
    if (user) {
      // Update existing user
      user.name = validated.name;
      user.email = validated.email;
      await user.save();
    } else {
      // Create new user
      user = await User.create(validated);
    }
    
    res.json({
      success: true,
      data: user,
      message: 'User synced successfully',
    });
  } catch (error) {
    console.error('[v0] Sync user error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to sync user',
    });
  }
});

export default router;
