'use client';

import React from "react"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewRegistrationPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    fullName: '',
    email: user?.email || '',
    phone: '',
    college: '',
    department: '',
    campaignName: '',
    eventName: '',
    message: '',
  });

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
        const response = await fetch(`${API_URL}/api/registrations/campaigns`);
        const data = await response.json();
        setCampaigns(data.data || []);
      } catch (error) {
        console.error('[v0] Failed to fetch campaigns:', error);
      }
    };

    fetchCampaigns();
    if (user?.email) {
      setFormData(prev => ({ ...prev, email: user.email || '' }));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = await user?.getIdToken();
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      
      const response = await fetch(`${API_URL}/api/registrations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Registration submitted successfully!');
        router.push('/dashboard/registrations');
      } else {
        toast.error(data.error || 'Failed to submit registration');
      }
    } catch (error) {
      console.error('[v0] Registration error:', error);
      toast.error('Failed to submit registration');
    } finally {
      setLoading(false);
    }
  };

  const selectedCampaign = campaigns.find(c => c.name === formData.campaignName);

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link href="/dashboard/registrations">
          <Button variant="ghost" className="mb-4 glass-panel">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Registrations
          </Button>
        </Link>

        <Card className="glass-card p-8">
          <h1 className="text-3xl font-bold mb-2">Event Registration</h1>
          <p className="text-muted-foreground mb-8">Sign up for upcoming NGO campaigns and events</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="John Doe"
                  required
                  className="glass-panel"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  required
                  readOnly
                  className="glass-panel bg-muted/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 123-4567"
                  required
                  className="glass-panel"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="college">College/Institution *</Label>
                <Input
                  id="college"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  placeholder="University Name"
                  required
                  className="glass-panel"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Department *</Label>
                <Input
                  id="department"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  placeholder="Computer Science"
                  required
                  className="glass-panel"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="campaign">Campaign *</Label>
                <Select
                  value={formData.campaignName}
                  onValueChange={(value) => {
                    const campaign = campaigns.find(c => c.name === value);
                    setFormData({
                      ...formData,
                      campaignName: value,
                      eventName: campaign?.eventName || '',
                    });
                  }}
                >
                  <SelectTrigger className="glass-panel">
                    <SelectValue placeholder="Select a campaign" />
                  </SelectTrigger>
                  <SelectContent>
                    {campaigns.map((campaign) => (
                      <SelectItem key={campaign._id} value={campaign.name}>
                        {campaign.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {selectedCampaign && (
              <div className="glass-panel p-4 rounded-lg">
                <p className="text-sm font-medium mb-1">Event: {selectedCampaign.eventName}</p>
                <p className="text-sm text-muted-foreground">{selectedCampaign.description}</p>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="message">Additional Message (Optional)</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Any questions or special requirements..."
                rows={4}
                className="glass-panel"
              />
            </div>

            <div className="flex gap-4">
              <Button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary/90"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Submit Registration'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="glass-panel"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
