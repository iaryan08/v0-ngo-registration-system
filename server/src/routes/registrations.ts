import { Router, Response } from 'express';
import { Registration } from '../models/Registration';
import { Campaign } from '../models/Campaign';
import { requireAuth, requireAdmin, AuthRequest } from '../middleware/auth';
import { registrationSchema, updateRegistrationStatusSchema } from '../../../lib/validations';

const router = Router();

// Create registration
router.post('/', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const validated = registrationSchema.parse(req.body);
    
    const registration = await Registration.create({
      ...validated,
      userId: req.user?.dbUser._id,
      status: 'PENDING',
    });
    
    res.status(201).json({
      success: true,
      data: registration,
      message: 'Registration created successfully',
    });
  } catch (error) {
    console.error('[v0] Create registration error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create registration',
    });
  }
});

// Get user's registrations
router.get('/me', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const registrations = await Registration.find({
      userId: req.user?.dbUser._id,
    }).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: registrations,
    });
  } catch (error) {
    console.error('[v0] Get registrations error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get registrations',
    });
  }
});

// Get all campaigns
router.get('/campaigns', async (req, res: Response) => {
  try {
    const campaigns = await Campaign.find({ active: true }).sort({ name: 1 });
    
    res.json({
      success: true,
      data: campaigns,
    });
  } catch (error) {
    console.error('[v0] Get campaigns error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get campaigns',
    });
  }
});

export default router;
