
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Server, CheckCircle, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';


const services = [
    { name: 'API Services', status: 'Operational', details: 'All systems normal.' },
    { name: 'Database', status: 'Operational', details: 'All systems normal.' },
    { name: 'Authentication', status: 'Operational', details: 'All systems normal.' },
    { name: 'AI Services', status: 'Degraded Performance', details: 'Increased latency on course generation.' },
    { name: 'Payment Gateway', status: 'Operational', details: 'All systems normal.' },
];

export default function SystemStatusPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">System Status</h2>
        <p className="mt-2 text-muted-foreground">
          Monitor the health and status of the platform services.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="h-6 w-6" />
            Platform Health
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {services.map(service => (
            <div key={service.name} className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <h3 className="font-semibold">{service.name}</h3>
                <p className="text-sm text-muted-foreground">{service.details}</p>
              </div>
              <Badge variant={service.status === 'Operational' ? 'default' : 'destructive'}>
                {service.status === 'Operational' ? <CheckCircle className="mr-2 h-4 w-4" /> : <AlertTriangle className="mr-2 h-4 w-4" />}
                {service.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
