'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Truck, CheckCircle2, ArrowRight, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default function OnboardingPage() {
  const [role, setRole] = useState<'PARENT' | 'DRIVER' | null>(null);

  const roles = [
    {
      id: 'PARENT',
      title: 'I am a Parent',
      description: 'Looking for safe, reliable transport for my children.',
      icon: User,
      features: ['Monthly Subscriptions', 'Real-time Tracking', 'Reputation Checks'],
      color: 'border-blue-500/50 bg-blue-500/5',
    },
    {
      id: 'DRIVER',
      title: 'I am a Driver',
      description: 'Providing trusted rides and looking for consistent earnings.',
      icon: Truck,
      features: ['Automated Payouts', 'Reputation Scoring', 'Route Management'],
      color: 'border-green-500/50 bg-green-500/5',
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50" />

      <div className="max-w-4xl w-full z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6"
          >
            <Shield className="w-3 h-3" />
            Step 1: Role Selection
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            How will you use DropLink?
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Select your primary role to customize your experience and secure your wallet identity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {roles.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card 
                className={`group relative h-full cursor-pointer transition-all border-white/10 bg-white/5 hover:bg-white/10 ${role === r.id ? 'ring-2 ring-primary border-primary' : ''}`}
                onClick={() => setRole(r.id as any)}
              >
                <CardContent className="p-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${role === r.id ? 'bg-primary text-primary-foreground' : 'bg-white/10 text-white'}`}>
                    <r.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{r.title}</h3>
                  <p className="text-white/60 mb-6 leading-relaxed">
                    {r.description}
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {r.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-white/40">
                        <CheckCircle2 className="w-4 h-4 text-primary/50" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className={`absolute top-4 right-4 w-6 h-6 rounded-full border-2 border-white/10 flex items-center justify-center transition-all ${role === r.id ? 'bg-primary border-primary' : ''}`}>
                    {role === r.id && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-6">
          <Button 
            size="lg" 
            disabled={!role}
            className="h-14 px-12 text-lg rounded-2xl font-bold gap-2 min-w-[240px] shadow-xl shadow-primary/20"
          >
            Continue to Identity
            <ArrowRight className="w-5 h-5" />
          </Button>
          
          <Link href="/login" className="text-sm text-white/40 hover:text-white transition-colors">
            Already have an account? Sign in here.
          </Link>
        </div>
      </div>
    </div>
  );
}
