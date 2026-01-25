'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { type LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    icon?: LucideIcon;
    onClick: () => void;
  };
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  const ActionIcon = action?.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
    >
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight text-balance">{title}</h1>
        {description && (
          <p className="text-muted-foreground text-pretty">{description}</p>
        )}
      </div>
      {action && (
        <Button onClick={action.onClick} className="gap-2">
          {ActionIcon && <ActionIcon className="h-4 w-4" />}
          {action.label}
        </Button>
      )}
    </motion.div>
  );
}
