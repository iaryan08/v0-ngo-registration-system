'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Donation } from '@/lib/types';

export default function DonationsPage() {
  const { user } = useAuth();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonations = async () => {
      if (!user) return;

      try {
        const token = await user.getIdToken();
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
        
        const response = await fetch(`${API_URL}/api/donations/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await response.json();
        setDonations(data.data || []);
      } catch (error) {
        console.error('[v0] Failed to fetch donations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, [user]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'SUCCESS':
        return {
          icon: CheckCircle,
          className: 'bg-green-500/20 text-green-400 border-green-500/50',
          label: 'Success',
        };
      case 'FAILED':
        return {
          icon: XCircle,
          className: 'bg-red-500/20 text-red-400 border-red-500/50',
          label: 'Failed',
        };
      default:
        return {
          icon: Clock,
          className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
          label: 'Pending',
        };
    }
  };

  const totalDonated = donations
    .filter(d => d.status === 'SUCCESS')
    .reduce((sum, d) => sum + d.amount, 0);

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="glass-card p-6 animate-pulse">
            <div className="h-6 bg-muted rounded w-1/3 mb-4" />
            <div className="h-4 bg-muted rounded w-1/2" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Donations</h1>
            <p className="text-muted-foreground">Track your donation history and impact</p>
          </div>
          <Link href="/dashboard/donate">
            <Button className="bg-accent hover:bg-accent/90">
              <DollarSign className="w-4 h-4 mr-2" />
              Make a Donation
            </Button>
          </Link>
        </div>

        <Card className="glass-card p-6 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Contributed</p>
              <p className="text-4xl font-bold">${totalDonated.toFixed(2)}</p>
            </div>
            <div className="p-4 bg-accent/20 rounded-full">
              <DollarSign className="w-8 h-8 text-accent" />
            </div>
          </div>
        </Card>
      </motion.div>

      {donations.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="glass-card p-12 text-center">
            <div className="w-16 h-16 bg-accent/20 rounded-full mx-auto mb-4 flex items-center justify-center">
              <DollarSign className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No donations yet</h2>
            <p className="text-muted-foreground mb-6">
              Start making a difference by contributing to our causes
            </p>
            <Link href="/dashboard/donate">
              <Button className="bg-accent hover:bg-accent/90">
                <DollarSign className="w-4 h-4 mr-2" />
                Make Your First Donation
              </Button>
            </Link>
          </Card>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {donations.map((donation, index) => {
            const statusBadge = getStatusBadge(donation.status);
            const StatusIcon = statusBadge.icon;

            return (
              <motion.div
                key={donation._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-card p-6 hover:scale-[1.01] transition-transform">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <p className="text-2xl font-bold">
                          {donation.currency} ${donation.amount.toFixed(2)}
                        </p>
                        <Badge className={statusBadge.className}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusBadge.label}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        via {donation.paymentProvider}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {new Date(donation.createdAt).toLocaleString()}
                    </div>
                    {donation.paypalOrderId && (
                      <div className="flex items-center gap-2">
                        <span className="font-medium">Order ID:</span>
                        <code className="text-xs bg-muted/50 px-2 py-1 rounded">
                          {donation.paypalOrderId.slice(0, 20)}...
                        </code>
                      </div>
                    )}
                  </div>

                  {donation.failureReason && (
                    <div className="mt-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg">
                      <p className="text-sm text-red-400">
                        <span className="font-medium">Failure reason: </span>
                        {donation.failureReason}
                      </p>
                    </div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
