'use client';

import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/page-header';
import { AnimatedCard } from '@/components/ui/animated-card';
import { CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DollarSign, Heart, Users, Zap } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const campaigns = [
  {
    id: 1,
    title: 'Education for All',
    description: 'Help us provide quality education to underprivileged children in rural communities.',
    goal: 50000,
    raised: 32000,
    icon: Users,
  },
  {
    id: 2,
    title: 'Clean Water Initiative',
    description: 'Support our mission to bring clean drinking water to villages in need.',
    goal: 75000,
    raised: 58000,
    icon: Heart,
  },
  {
    id: 3,
    title: 'Emergency Relief Fund',
    description: 'Contribute to immediate disaster relief and emergency response efforts.',
    goal: 100000,
    raised: 45000,
    icon: Zap,
  },
];

export default function DonatePage() {
  const router = useRouter();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Support Our Causes"
        description="Your contribution helps us make a real difference in communities worldwide"
      />

      {/* Featured Campaign */}
      <AnimatedCard className="bg-gradient-to-br from-primary/20 to-accent/20">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 space-y-4">
              <h2 className="text-3xl font-bold text-balance">
                Make an Impact Today
              </h2>
              <p className="text-lg text-muted-foreground text-pretty">
                Every dollar you donate goes directly to those who need it most. 
                Join thousands of donors who are changing lives around the world.
              </p>
              <div className="flex gap-4">
                <Link href="/dashboard/donations/new">
                  <Button size="lg" className="gap-2">
                    <DollarSign className="h-5 w-5" />
                    Donate Now
                  </Button>
                </Link>
                <Link href="/dashboard/donations">
                  <Button size="lg" variant="outline" className="glass-panel bg-transparent">
                    View History
                  </Button>
                </Link>
              </div>
            </div>
            <div className="rounded-full bg-primary/20 p-12">
              <Heart className="h-24 w-24 text-primary" />
            </div>
          </div>
        </CardContent>
      </AnimatedCard>

      {/* Active Campaigns */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Active Campaigns</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {campaigns.map((campaign, index) => {
            const progress = (campaign.raised / campaign.goal) * 100;
            const Icon = campaign.icon;

            return (
              <AnimatedCard key={campaign.id} delay={index * 0.1}>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/20">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{campaign.title}</CardTitle>
                  </div>
                  <CardDescription>{campaign.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-semibold">{progress.toFixed(0)}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                          className="h-full bg-gradient-to-r from-primary to-accent"
                        />
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold">
                          ${campaign.raised.toLocaleString()}
                        </span>
                        <span className="text-muted-foreground">
                          of ${campaign.goal.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <Link href={`/dashboard/donations/new?campaign=${campaign.id}`}>
                      <Button className="w-full">Support This Campaign</Button>
                    </Link>
                  </div>
                </CardContent>
              </AnimatedCard>
            );
          })}
        </div>
      </div>

      {/* Why Donate Section */}
      <AnimatedCard delay={0.4}>
        <CardHeader>
          <CardTitle>Why Your Donation Matters</CardTitle>
          <CardDescription>
            We ensure transparency and accountability in every dollar donated
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">100%</div>
              <p className="text-sm font-semibold">Transparent</p>
              <p className="text-sm text-muted-foreground">
                Track every donation and see exactly where your money goes
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-accent">95%</div>
              <p className="text-sm font-semibold">Direct Impact</p>
              <p className="text-sm text-muted-foreground">
                95% of donations go directly to programs and beneficiaries
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">24/7</div>
              <p className="text-sm font-semibold">Secure Payments</p>
              <p className="text-sm text-muted-foreground">
                Encrypted PayPal integration ensures safe transactions
              </p>
            </div>
          </div>
        </CardContent>
      </AnimatedCard>
    </div>
  );
}
