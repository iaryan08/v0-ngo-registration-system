'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart, Users, TrendingUp, Shield, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  const features = [
    {
      icon: Heart,
      title: 'Make an Impact',
      description: 'Every donation directly supports communities in need',
    },
    {
      icon: Users,
      title: 'Join Events',
      description: 'Register for campaigns and volunteer opportunities',
    },
    {
      icon: Shield,
      title: 'Secure & Transparent',
      description: 'Track your donations with complete transparency',
    },
    {
      icon: TrendingUp,
      title: 'See Your Impact',
      description: 'View detailed analytics of your contributions',
    },
  ];

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      {/* Background blobs */}
      <div className="gradient-blob w-[600px] h-[600px] bg-primary/20 -top-48 -right-48 animate-pulse" />
      <div className="gradient-blob w-[500px] h-[500px] bg-accent/15 -bottom-48 -left-48 animate-pulse delay-1000" />
      
      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="container mx-auto px-4 py-6"
        >
          <nav className="flex items-center justify-between glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">NGO Portal</span>
            </div>
            
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" className="glass-panel">Sign In</Button>
              </Link>
              <Link href="/register">
                <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
              </Link>
            </div>
          </nav>
        </motion.header>

        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Together We Build
              </span>
              <br />
              <span>A Better Tomorrow</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Join our mission to create lasting change. Register for events, make secure donations,
              and track your impact in real-time.
            </p>
            
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/register">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8">
                  Start Making Impact
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="glass-panel text-lg px-8 bg-transparent">
                  Sign In
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <Card className="glass-card p-6 hover:scale-105 transition-transform h-full">
                  <div className="p-3 bg-primary/20 rounded-lg w-fit mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Stats Section */}
        <section className="container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-8">Our Impact So Far</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="text-5xl font-bold text-primary mb-2">1,000+</p>
                <p className="text-muted-foreground">Active Members</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-accent mb-2">$50K+</p>
                <p className="text-muted-foreground">Donations Raised</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-primary mb-2">25+</p>
                <p className="text-muted-foreground">Active Campaigns</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="glass-card p-12 text-center bg-gradient-to-br from-primary/10 to-accent/10"
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of changemakers supporting communities worldwide
            </p>
            <Link href="/register">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                Create Your Account
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>© 2026 NGO Portal. Secure platform for transparent donations and event registrations.</p>
        </footer>
      </div>
    </div>
  );
}
