'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Wallet, Users, MapPin, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 pt-24">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 blur-[120px] -z-10 rounded-full" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              Now Live on Stellar Testnet
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">
              Safe School Transport <br /> Powered by Stellar
            </h1>
            
            <p className="max-w-[700px] mx-auto text-xl text-muted-foreground mb-10 leading-relaxed">
              DropLink connects parents with trusted drivers for secure, subscription-based school transportation in emerging markets.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="h-14 px-8 text-lg rounded-2xl gap-2 shadow-xl shadow-primary/20">
                  Launch Dashboard
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-2xl">
                How it Works
              </Button>
            </div>
            
            <div className="mt-16 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
              <span className="font-bold text-2xl tracking-tighter italic">STELLAR</span>
              <span className="font-bold text-2xl tracking-tighter italic">SOROBAN</span>
              <span className="font-bold text-2xl tracking-tighter italic">FREIGHTER</span>
              <span className="font-bold text-2xl tracking-tighter italic">NEXTJS</span>
            </div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section className="bg-secondary/30 py-24 border-y">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Why Trust DropLink?</h2>
              <p className="text-muted-foreground">Built for safety, transparency, and reliability.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Escrowed Payments',
                  description: 'Subscription funds are held in Soroban smart contracts and only released upon trip confirmation.',
                  icon: Wallet,
                },
                {
                  title: 'Reputation Scoring',
                  description: 'Drivers earn reputation badges and scores based on punctuality, safety, and parent reviews.',
                  icon: Shield,
                },
                {
                  title: 'Real-time Tracking',
                  description: 'Always know where your child is with integrated route tracking and trip status updates.',
                  icon: MapPin,
                }
              ].map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-background p-8 rounded-3xl border shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Roles Section */}
        <section className="py-24 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-8 leading-tight">
                  One platform for the entire <br className="hidden md:block" /> school ecosystem.
                </h2>
                
                <div className="space-y-6">
                  {[
                    { role: 'For Parents', desc: 'Manage subscriptions, track trips, and refer friends for rewards.', list: ['Monthly Subscriptions', 'Trip History', 'Referral Rewards'] },
                    { role: 'For Drivers', desc: 'Accept routes, manage student attendance, and build reputation.', list: ['Automated Payouts', 'Reputation Badges', 'Route Optimization'] },
                  ].map((item) => (
                    <div key={item.role} className="p-6 rounded-3xl border bg-secondary/10 hover:bg-secondary/20 transition-colors">
                      <h3 className="font-bold text-lg mb-2">{item.role}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{item.desc}</p>
                      <div className="flex flex-wrap gap-3">
                        {item.list.map(tag => (
                          <span key={tag} className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-background px-3 py-1 rounded-full border">
                            <CheckCircle2 className="w-3 h-3 text-green-500" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/5 blur-2xl rounded-full" />
                <div className="relative bg-background border rounded-[40px] p-4 shadow-2xl shadow-primary/10">
                   {/* This would be an illustration or screenshot */}
                   <div className="aspect-[4/5] bg-secondary/50 rounded-[32px] flex items-center justify-center border-2 border-dashed overflow-hidden">
                      <div className="text-center p-8">
                        <Users className="w-20 h-20 text-muted-foreground mx-auto mb-4 opacity-20" />
                        <p className="text-muted-foreground font-medium italic">Mobile Dashboard Preview</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-secondary/20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xs">D</span>
            </div>
            <span className="font-bold">DropLink Mobility</span>
          </div>
          
          <div className="flex items-center gap-8 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground">Terms</Link>
            <Link href="#" className="hover:text-foreground">Privacy</Link>
            <Link href="#" className="hover:text-foreground">Stellar Network</Link>
          </div>
          
          <p className="text-xs text-muted-foreground">
            © 2026 DropLink Mobility. Build for the future of transportation.
          </p>
        </div>
      </footer>
    </div>
  );
}
