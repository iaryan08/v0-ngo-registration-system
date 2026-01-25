import { Router, Response } from 'express';
import { Donation } from '../models/Donation';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { initDonationSchema } from '../../../lib/validations';

const router = Router();

// Initialize donation (create PENDING record)
router.post('/init', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const validated = initDonationSchema.parse(req.body);
    
    const donation = await Donation.create({
      userId: req.user?.dbUser._id,
      amount: validated.amount,
      currency: validated.currency,
      registrationId: validated.registrationId,
      status: 'PENDING',
      paymentProvider: 'PAYPAL',
    });
    
    res.status(201).json({
      success: true,
      data: donation,
      message: 'Donation initialized',
    });
  } catch (error) {
    console.error('[v0] Init donation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to initialize donation',
    });
  }
});

// Get user's donations
router.get('/me', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const donations = await Donation.find({
      userId: req.user?.dbUser._id,
    })
      .populate('registrationId')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: donations,
    });
  } catch (error) {
    console.error('[v0] Get donations error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get donations',
    });
  }
});

// Update donation status (internal use)
router.patch('/:id/status', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, paypalOrderId, failureReason } = req.body;
    
    const donation = await Donation.findOne({
      _id: id,
      userId: req.user?.dbUser._id,
    });
    
    if (!donation) {
      return res.status(404).json({
        success: false,
        error: 'Donation not found',
      });
    }
    
    donation.status = status;
    if (paypalOrderId) donation.paypalOrderId = paypalOrderId;
    if (failureReason) donation.failureReason = failureReason;
    
    await donation.save();
    
    res.json({
      success: true,
      data: donation,
      message: 'Donation status updated',
    });
  } catch (error) {
    console.error('[v0] Update donation status error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update donation status',
    });
  }
});

export default router;
