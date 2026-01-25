'use client';

import { useAuth } from '@/lib/auth-context';
import { Card } from '@/components/ui/card';
import { FileText, DollarSign, CheckCircle, Clock, XCircle, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      if (!user) return;

      try {
        const token = await user.getIdToken();
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

        const response = await fetch(`${API_URL}/api/admin/analytics`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await response.json();
        setAnalytics(data.data);
      } catch (error) {
        console.error('[v0] Failed to fetch analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [user]);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 },
    }),
  };

  if (loading || !analytics) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="glass-card p-6 animate-pulse">
            <div className="h-6 bg-muted rounded w-1/2 mb-4" />
            <div className="h-8 bg-muted rounded w-1/3" />
          </Card>
        ))}
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Registrations',
      value: analytics.registrations.total,
      icon: FileText,
      color: 'primary',
    },
    {
      title: 'Total Donations',
      value: `$${analytics.donations.total.toFixed(2)}`,
      icon: DollarSign,
      color: 'accent',
    },
    {
      title: 'Successful Donations',
      value: analytics.donations.success,
      icon: CheckCircle,
      color: 'green',
    },
    {
      title: 'Pending Registrations',
      value: analytics.registrations.pending,
      icon: Clock,
      color: 'yellow',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 text-center"
      >
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground text-lg">
          Manage registrations, donations, and monitor platform analytics
        </p>
      </motion.div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
            >
              <Card className="glass-card p-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 bg-${stat.color === 'primary' ? 'primary' : stat.color === 'accent' ? 'accent' : stat.color}-500/20 rounded-lg`}>
                    <Icon className={`w-6 h-6 text-${stat.color === 'primary' ? 'primary' : stat.color === 'accent' ? 'accent' : stat.color}-400`} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Registration Breakdown */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="glass-card p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Registration Status
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 glass-panel rounded-lg">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm">Pending</span>
                </div>
                <span className="text-lg font-bold">{analytics.registrations.pending}</span>
              </div>
              <div className="flex items-center justify-between p-3 glass-panel rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-sm">Approved</span>
                </div>
                <span className="text-lg font-bold">{analytics.registrations.approved}</span>
              </div>
              <div className="flex items-center justify-between p-3 glass-panel rounded-lg">
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-red-400" />
                  <span className="text-sm">Rejected</span>
                </div>
                <span className="text-lg font-bold">{analytics.registrations.rejected}</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Donation Breakdown */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="glass-card p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-accent" />
              Donation Status
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 glass-panel rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-sm">Success</span>
                </div>
                <span className="text-lg font-bold">{analytics.donations.success}</span>
              </div>
              <div className="flex items-center justify-between p-3 glass-panel rounded-lg">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm">Pending</span>
                </div>
                <span className="text-lg font-bold">{analytics.donations.pending}</span>
              </div>
              <div className="flex items-center justify-between p-3 glass-panel rounded-lg">
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-red-400" />
                  <span className="text-sm">Failed</span>
                </div>
                <span className="text-lg font-bold">{analytics.donations.failed}</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Campaign Stats */}
      {Object.keys(analytics.byCampaign).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="glass-card p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Registrations by Campaign
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(analytics.byCampaign).map(([campaign, count]: any) => (
                <div key={campaign} className="glass-panel p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">{campaign}</p>
                  <p className="text-2xl font-bold">{count}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
