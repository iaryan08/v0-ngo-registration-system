import { Router, Response } from 'express';
import { Registration } from '../models/Registration';
import { Donation } from '../models/Donation';
import { requireAuth, requireAdmin, AuthRequest } from '../middleware/auth';
import { updateRegistrationStatusSchema } from '../../../lib/validations';

const router = Router();

// Get all registrations (admin only)
router.get('/registrations', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { status, campaign } = req.query;
    const filter: any = {};
    
    if (status) filter.status = status;
    if (campaign) filter.campaignName = campaign;
    
    const registrations = await Registration.find(filter)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: registrations,
    });
  } catch (error) {
    console.error('[v0] Get all registrations error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get registrations',
    });
  }
});

// Update registration status
router.patch('/registrations/:id', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const validated = updateRegistrationStatusSchema.parse(req.body);
    
    const registration = await Registration.findByIdAndUpdate(
      id,
      { status: validated.status },
      { new: true }
    );
    
    if (!registration) {
      return res.status(404).json({
        success: false,
        error: 'Registration not found',
      });
    }
    
    res.json({
      success: true,
      data: registration,
      message: 'Registration status updated',
    });
  } catch (error) {
    console.error('[v0] Update registration status error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update registration status',
    });
  }
});

// Get all donations (admin only)
router.get('/donations', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.query;
    const filter: any = {};
    
    if (status) filter.status = status;
    
    const donations = await Donation.find(filter)
      .populate('userId', 'name email')
      .populate('registrationId')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: donations,
    });
  } catch (error) {
    console.error('[v0] Get all donations error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get donations',
    });
  }
});

// Get analytics
router.get('/analytics', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    // Donation analytics
    const donations = await Donation.find();
    const totalDonations = donations.reduce((sum, d) => d.status === 'SUCCESS' ? sum + d.amount : sum, 0);
    const successCount = donations.filter(d => d.status === 'SUCCESS').length;
    const pendingCount = donations.filter(d => d.status === 'PENDING').length;
    const failedCount = donations.filter(d => d.status === 'FAILED').length;

    // Registration analytics
    const registrations = await Registration.find();
    const totalRegistrations = registrations.length;
    const pendingRegistrations = registrations.filter(r => r.status === 'PENDING').length;
    const approvedRegistrations = registrations.filter(r => r.status === 'APPROVED').length;
    const rejectedRegistrations = registrations.filter(r => r.status === 'REJECTED').length;

    // By campaign
    const donationsByCampaign: any = {};
    const registrationsByCampaign: any = {};

    for (const reg of registrations) {
      if (!registrationsByCampaign[reg.campaignName]) {
        registrationsByCampaign[reg.campaignName] = 0;
      }
      registrationsByCampaign[reg.campaignName]++;
    }

    res.json({
      success: true,
      data: {
        donations: {
          total: totalDonations,
          count: donations.length,
          success: successCount,
          pending: pendingCount,
          failed: failedCount,
        },
        registrations: {
          total: totalRegistrations,
          pending: pendingRegistrations,
          approved: approvedRegistrations,
          rejected: rejectedRegistrations,
        },
        byCampaign: registrationsByCampaign,
      },
    });
  } catch (error) {
    console.error('[v0] Get analytics error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get analytics',
    });
  }
});

export default router;
