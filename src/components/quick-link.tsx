
'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import type { LucideIcon } from 'lucide-react';

interface QuickLinkProps {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export function QuickLink({
  href,
  title,
  description,
  icon: Icon,
}: QuickLinkProps) {
  return (
    <Link href={href} className="group">
      <div className="flex items-start gap-4 rounded-lg border p-4 transition-colors hover:bg-accent hover:text-accent-foreground">
        <div className="rounded-lg bg-primary/10 p-3 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </Link>
  );
}
