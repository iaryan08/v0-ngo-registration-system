import mongoose from 'mongoose';
import { User } from '../models/User';
import { Campaign } from '../models/Campaign';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ngo-management';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('[v0] Connected to MongoDB');

    // Create admin user
    // NOTE: Replace this firebaseUid with your actual Firebase user UID
    const adminUser = await User.findOneAndUpdate(
      { email: 'admin@ngo.com' },
      {
        firebaseUid: 'REPLACE_WITH_YOUR_FIREBASE_UID',
        name: 'Admin User',
        email: 'admin@ngo.com',
        role: 'admin',
      },
      { upsert: true, new: true }
    );
    console.log('[v0] Admin user created/updated:', adminUser.email);

    // Create sample campaigns
    const campaigns = [
      {
        name: 'Clean Water Initiative',
        description: 'Providing clean water access to rural communities',
        eventName: 'Water Drive 2026',
        active: true,
      },
      {
        name: 'Education for All',
        description: 'Building schools and providing educational resources',
        eventName: 'School Building Campaign',
        active: true,
      },
      {
        name: 'Healthcare Outreach',
        description: 'Mobile medical camps in underserved areas',
        eventName: 'Health Camp 2026',
        active: true,
      },
      {
        name: 'Environmental Conservation',
        description: 'Tree plantation and wildlife protection',
        eventName: 'Green Earth Initiative',
        active: true,
      },
    ];

    for (const campaign of campaigns) {
      await Campaign.findOneAndUpdate(
        { name: campaign.name },
        campaign,
        { upsert: true, new: true }
      );
      console.log('[v0] Campaign created/updated:', campaign.name);
    }

    console.log('[v0] Seeding completed successfully!');
    await mongoose.disconnect();
  } catch (error) {
    console.error('[v0] Seeding error:', error);
    process.exit(1);
  }
}

seed();
