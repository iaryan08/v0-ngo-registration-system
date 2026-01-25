'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, DollarSign, Heart, Loader2 } from 'lucide-react';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';
import { PAYPAL_CLIENT_ID } from '@/lib/paypal';
import Link from 'next/link';

const SUGGESTED_AMOUNTS = [10, 25, 50, 100, 250];

export default function NewDonationPage() {
  const router = useRouter();
  const [amount, setAmount] = useState('25');
  const [customAmount, setCustomAmount] = useState('');
  const [message, setMessage] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);

  const finalAmount = amount === 'custom' ? customAmount : amount;

  const createOrder = async () => {
    if (!finalAmount || Number(finalAmount) < 1) {
      toast.error('Please enter a valid donation amount');
      return;
    }

    try {
      const response = await fetch('/api/donations/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalAmount,
          message,
          isAnonymous,
        }),
      });

      const data = await response.json();
      return data.orderId;
    } catch (error) {
      console.error('[v0] Error creating PayPal order:', error);
      toast.error('Failed to create donation order');
    }
  };

  const onApprove = async (data: any) => {
    try {
      setLoading(true);
      const response = await fetch('/api/donations/capture-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: data.orderID,
          message,
          isAnonymous,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('Thank you for your generous donation!');
        router.push('/dashboard/donations');
      } else {
        toast.error(result.error || 'Failed to process donation');
      }
    } catch (error) {
      console.error('[v0] Error capturing order:', error);
      toast.error('Failed to process donation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard/donations">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-balance">Make a Donation</h1>
            <p className="text-muted-foreground">Support our mission and make a difference</p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-accent" />
                Donation Details
              </CardTitle>
              <CardDescription>Choose your donation amount and add a message</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Select Amount</Label>
                <RadioGroup value={amount} onValueChange={setAmount}>
                  <div className="grid grid-cols-3 gap-3">
                    {SUGGESTED_AMOUNTS.map((amt) => (
                      <div key={amt} className="relative">
                        <RadioGroupItem value={String(amt)} id={`amt-${amt}`} className="peer sr-only" />
                        <Label
                          htmlFor={`amt-${amt}`}
                          className="flex items-center justify-center p-4 glass-panel rounded-lg cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10"
                        >
                          <DollarSign className="h-4 w-4 mr-1" />
                          {amt}
                        </Label>
                      </div>
                    ))}
                    <div className="relative">
                      <RadioGroupItem value="custom" id="amt-custom" className="peer sr-only" />
                      <Label
                        htmlFor="amt-custom"
                        className="flex items-center justify-center p-4 glass-panel rounded-lg cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10"
                      >
                        Custom
                      </Label>
                    </div>
                  </div>
                </RadioGroup>

                {amount === 'custom' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-2"
                  >
                    <Label htmlFor="custom-amount">Custom Amount ($)</Label>
                    <Input
                      id="custom-amount"
                      type="number"
                      placeholder="Enter amount"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      min="1"
                      step="0.01"
                    />
                  </motion.div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message (Optional)</Label>
                <Textarea
                  id="message"
                  placeholder="Share why you're supporting us..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="anonymous"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="h-4 w-4 rounded border-border"
                />
                <Label htmlFor="anonymous" className="text-sm font-normal cursor-pointer">
                  Make this donation anonymous
                </Label>
              </div>

              <div className="pt-4 border-t border-border/50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-semibold">Total Amount:</span>
                  <span className="text-2xl font-bold text-primary">
                    ${finalAmount || '0.00'}
                  </span>
                </div>

                {PAYPAL_CLIENT_ID ? (
                  <PayPalScriptProvider options={{ clientId: PAYPAL_CLIENT_ID, currency: 'USD' }}>
                    <PayPalButtons
                      createOrder={createOrder}
                      onApprove={onApprove}
                      disabled={!finalAmount || Number(finalAmount) < 1 || loading}
                      style={{ layout: 'vertical', shape: 'rect' }}
                    />
                  </PayPalScriptProvider>
                ) : (
                  <div className="p-4 glass-panel rounded-lg text-center">
                    <p className="text-sm text-muted-foreground">
                      PayPal is not configured. Please add NEXT_PUBLIC_PAYPAL_CLIENT_ID to environment variables.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
