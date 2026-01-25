'use client';

import { useAuth } from '@/lib/auth-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, DollarSign, Heart, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const { user, dbUser } = useAuth();
  const [stats, setStats] = useState({
    registrations: 0,
    donations: 0,
    totalDonated: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;

      try {
        const token = await user.getIdToken();
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

        // Fetch registrations
        const regResponse = await fetch(`${API_URL}/api/registrations/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const regData = await regResponse.json();
        
        // Fetch donations
        const donResponse = await fetch(`${API_URL}/api/donations/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const donData = await donResponse.json();

        setStats({
          registrations: regData.data?.length || 0,
          donations: donData.data?.filter((d: any) => d.status === 'SUCCESS').length || 0,
          totalDonated: donData.data?.reduce((sum: number, d: any) => 
            d.status === 'SUCCESS' ? sum + d.amount : sum, 0) || 0,
        });
      } catch (error) {
        console.error('[v0] Failed to fetch stats:', error);
      }
    };

    fetchStats();
  }, [user]);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 },
    }),
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 text-center"
      >
        <h1 className="text-4xl font-bold mb-2">
          Welcome back, {dbUser?.name || 'User'}!
        </h1>
        <p className="text-muted-foreground text-lg">
          Thank you for being part of our mission to make a difference
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
        >
          <Card className="glass-card p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/20 rounded-lg">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Registrations</p>
                <p className="text-3xl font-bold">{stats.registrations}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
        >
          <Card className="glass-card p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-accent/20 rounded-lg">
                <DollarSign className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Successful Donations</p>
                <p className="text-3xl font-bold">{stats.donations}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
        >
          <Card className="glass-card p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/20 rounded-lg">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Contributed</p>
                <p className="text-3xl font-bold">${stats.totalDonated.toFixed(2)}</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="glass-card p-6 hover:scale-105 transition-transform cursor-pointer">
            <Link href="/dashboard/registrations/new">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/20 rounded-lg">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Register for Event</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Sign up for upcoming NGO campaigns and events
                  </p>
                  <Button variant="outline" className="glass-panel bg-transparent">
                    Get Started
                  </Button>
                </div>
              </div>
            </Link>
          </Card>

          <Card className="glass-card p-6 hover:scale-105 transition-transform cursor-pointer">
            <Link href="/dashboard/donate">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/20 rounded-lg">
                  <DollarSign className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Make a Donation</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Support our causes through secure PayPal donations
                  </p>
                  <Button className="bg-accent hover:bg-accent/90">
                    Donate Now
                  </Button>
                </div>
              </div>
            </Link>
          </Card>
        </div>
      </motion.div>

      {/* Impact Message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-8 text-center bg-gradient-to-br from-primary/10 to-accent/10"
      >
        <TrendingUp className="w-12 h-12 mx-auto mb-4 text-primary" />
        <h2 className="text-2xl font-bold mb-2">Your Impact Matters</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Every registration and donation helps us reach more communities and create lasting change.
          Thank you for being part of our mission to build a better future together.
        </p>
      </motion.div>
    </div>
  );
}
