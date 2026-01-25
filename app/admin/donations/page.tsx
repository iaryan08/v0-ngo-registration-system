'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle, XCircle, Clock, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import type { Donation } from '@/lib/types';

export default function AdminDonationsPage() {
  const { user } = useAuth();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [filteredDonations, setFilteredDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    fetchDonations();
  }, [user]);

  useEffect(() => {
    filterDonations();
  }, [donations, statusFilter]);

  const fetchDonations = async () => {
    if (!user) return;

    try {
      const token = await user.getIdToken();
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

      const response = await fetch(`${API_URL}/api/admin/donations`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      setDonations(data.data || []);
    } catch (error) {
      console.error('[v0] Failed to fetch donations:', error);
      toast.error('Failed to load donations');
    } finally {
      setLoading(false);
    }
  };

  const filterDonations = () => {
    if (statusFilter === 'ALL') {
      setFilteredDonations(donations);
    } else {
      setFilteredDonations(donations.filter(d => d.status === statusFilter));
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'SUCCESS':
        return {
          icon: CheckCircle,
          className: 'bg-green-500/20 text-green-400 border-green-500/50',
        };
      case 'FAILED':
        return {
          icon: XCircle,
          className: 'bg-red-500/20 text-red-400 border-red-500/50',
        };
      default:
        return {
          icon: Clock,
          className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
        };
    }
  };

  const totalAmount = filteredDonations
    .filter(d => d.status === 'SUCCESS')
    .reduce((sum, d) => sum + d.amount, 0);

  if (loading) {
    return (
      <Card className="glass-card p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="h-64 bg-muted rounded" />
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-2">Donation Management</h1>
        <p className="text-muted-foreground">
          View and track all donation transactions
        </p>
      </motion.div>

      <Card className="glass-card p-6 bg-gradient-to-br from-accent/10 to-primary/10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Successful Donations</p>
            <p className="text-4xl font-bold">${totalAmount.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground mb-1">Transaction Count</p>
            <p className="text-2xl font-bold">{filteredDonations.length}</p>
          </div>
        </div>
      </Card>

      <Card className="glass-card p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">All Donations</h2>
          <div className="w-48">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="glass-panel">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Status</SelectItem>
                <SelectItem value="SUCCESS">Success</SelectItem>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="FAILED">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="rounded-lg border border-border/50 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="glass-panel">
                <TableHead>User</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Currency</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>PayPal Order ID</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDonations.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No donations found
                  </TableCell>
                </TableRow>
              ) : (
                filteredDonations.map((donation) => {
                  const statusBadge = getStatusBadge(donation.status);
                  const StatusIcon = statusBadge.icon;

                  return (
                    <TableRow key={donation._id} className="glass-panel">
                      <TableCell className="font-medium">
                        {(donation as any).userId?.name || 'Unknown'}
                      </TableCell>
                      <TableCell className="font-semibold">
                        ${donation.amount.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {donation.currency}
                      </TableCell>
                      <TableCell>
                        <Badge className={statusBadge.className}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {donation.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm font-mono text-muted-foreground">
                        {donation.paypalOrderId ? (
                          <code className="text-xs">{donation.paypalOrderId.slice(0, 20)}...</code>
                        ) : (
                          '-'
                        )}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(donation.createdAt).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 text-sm text-muted-foreground">
          Showing {filteredDonations.length} of {donations.length} donations
        </div>
      </Card>
    </div>
  );
}
