'use client';

import { Card } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function FirebaseSetupGuide() {
  const currentDomain = typeof window !== 'undefined' ? window.location.hostname : '';

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="glass-card p-8 max-w-2xl w-full">
        <div className="flex items-start gap-3 mb-6">
          <AlertCircle className="w-6 h-6 text-accent mt-1" />
          <div>
            <h1 className="text-2xl font-bold mb-2">Firebase Setup Required</h1>
            <p className="text-muted-foreground">
              To use authentication, you need to authorize this domain in Firebase Console.
            </p>
          </div>
        </div>

        <Alert className="mb-6 border-accent/50">
          <AlertTitle>Current Domain</AlertTitle>
          <AlertDescription className="font-mono text-sm mt-2">
            {currentDomain}
          </AlertDescription>
        </Alert>

        <div className="space-y-4 mb-6">
          <h2 className="font-semibold text-lg">Setup Steps:</h2>
          <ol className="list-decimal list-inside space-y-3 text-sm text-muted-foreground">
            <li>
              Go to{' '}
              <a
                href="https://console.firebase.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline inline-flex items-center gap-1"
              >
                Firebase Console
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
            <li>Select your project</li>
            <li>Navigate to <strong>Authentication</strong> → <strong>Settings</strong> → <strong>Authorized domains</strong></li>
            <li>Click <strong>Add domain</strong></li>
            <li>
              Add this domain: <code className="bg-muted px-2 py-1 rounded text-xs font-mono">{currentDomain}</code>
            </li>
            <li>Click <strong>Add</strong> to save</li>
            <li>Refresh this page</li>
          </ol>
        </div>

        <Button
          onClick={() => window.location.reload()}
          className="w-full"
        >
          I've Added the Domain - Refresh Page
        </Button>
      </Card>
    </div>
  );
}
