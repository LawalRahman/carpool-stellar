'use client';

import { useState } from 'react';
import { 
  Users, 
  MapPin, 
  TrendingUp, 
  Star, 
  Clock, 
  ArrowRight,
  Shield,
  Gift
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const [role, setRole] = useState<'PARENT' | 'DRIVER' | 'ADMIN'>('PARENT');

  const stats = [
    { label: 'Total Trips', value: '42', icon: Clock, color: 'text-blue-500' },
    { label: 'Reputation', value: '98/100', icon: Shield, color: 'text-green-500' },
    { label: 'Earnings', value: '1,240 XLM', icon: TrendingUp, color: 'text-purple-500' },
    { label: 'Referrals', value: '12', icon: Gift, color: 'text-orange-500' },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Sarah!</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your DropLink today.</p>
        </div>
        <div className="flex items-center gap-3 bg-secondary/50 p-1 rounded-xl border">
          <button 
            onClick={() => setRole('PARENT')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${role === 'PARENT' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground'}`}
          >
            Parent
          </button>
          <button 
            onClick={() => setRole('DRIVER')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${role === 'DRIVER' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground'}`}
          >
            Driver
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                  </div>
                  <div className={`p-3 rounded-xl bg-secondary ${stat.color}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Active Subscriptions</CardTitle>
                <CardDescription>Routes and drivers assigned to your children.</CardDescription>
              </div>
              <Button variant="outline" size="sm">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2].map((id) => (
                  <div key={id} className="flex items-center justify-between p-4 rounded-xl border bg-secondary/20 hover:bg-secondary/40 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                        <Users className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Morning School Run - Route A</h4>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                          <MapPin className="w-3 h-3" />
                          <span>Victoria Island → Ikoyi</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-green-600">Active</p>
                      <p className="text-[10px] text-muted-foreground">Renewal in 12 days</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Trips</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-0 border rounded-xl overflow-hidden">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 border-b last:border-0 hover:bg-secondary/10 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      <div>
                        <p className="text-sm font-medium">Trip Completed</p>
                        <p className="text-[10px] text-muted-foreground">Today at 8:45 AM</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium">+15 Reputation</span>
                      <ArrowRight className="w-3 h-3 text-muted-foreground" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Area */}
        <div className="space-y-8">
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="text-lg">DropLink Sharing</CardTitle>
              <CardDescription className="text-primary-foreground/70">Invite friends and earn XLM rewards.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white/10 p-3 rounded-lg border border-white/20">
                <p className="text-[10px] uppercase tracking-wider font-bold opacity-70 mb-1">Your Referral Link</p>
                <p className="text-sm font-mono break-all">droplink.app/join/G...7X2K</p>
              </div>
              <Button variant="secondary" className="w-full gap-2">
                <Share2 className="w-4 h-4" />
                Copy Link
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                Driver Reputation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground">Overall Rating</span>
                  <span className="text-xs font-bold">4.9/5.0</span>
                </div>
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[98%]" />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mt-4">
                  Maintaining a high reputation score ensures consistent payouts and higher priority for premium routes.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Share2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}
