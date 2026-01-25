'use client';

import React from "react"

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { LogOut, Home, FileText, DollarSign, User } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, dbUser, loading, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
    
    // Redirect admin to admin dashboard
    if (!loading && dbUser?.role === 'admin') {
      router.push('/admin');
    }
  }, [user, dbUser, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-bg">
        <div className="animate-pulse text-center">
          <div className="w-16 h-16 bg-primary/20 rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user || dbUser?.role === 'admin') {
    return null;
  }

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  return (
    <div className="min-h-screen gradient-bg">
      {/* Background blobs */}
      <div className="gradient-blob w-96 h-96 bg-primary/20 top-0 right-0 animate-pulse" />
      <div className="gradient-blob w-80 h-80 bg-accent/10 bottom-0 left-0 animate-pulse delay-1000" />
      
      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass-card border-b border-border/50"
        >
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">NGO Portal</h1>
                <p className="text-xs text-muted-foreground">{dbUser?.email}</p>
              </div>
            </div>
            
            <Button variant="outline" onClick={handleSignOut} className="glass-panel bg-transparent">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </motion.header>

        {/* Navigation */}
        <motion.nav
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="container mx-auto px-4 py-4"
        >
          <div className="flex gap-2 overflow-x-auto">
            <Link href="/dashboard">
              <Button variant="ghost" className="glass-panel">
                <Home className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <Link href="/dashboard/registrations">
              <Button variant="ghost" className="glass-panel">
                <FileText className="w-4 h-4 mr-2" />
                My Registrations
              </Button>
            </Link>
            <Link href="/dashboard/donations">
              <Button variant="ghost" className="glass-panel">
                <DollarSign className="w-4 h-4 mr-2" />
                My Donations
              </Button>
            </Link>
            <Link href="/dashboard/donate">
              <Button className="bg-accent hover:bg-accent/90">
                <DollarSign className="w-4 h-4 mr-2" />
                Donate Now
              </Button>
            </Link>
          </div>
        </motion.nav>

        {/* Main content */}
        <main className="container mx-auto px-4 py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
