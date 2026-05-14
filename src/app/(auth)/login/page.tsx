'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Wallet, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { checkWalletConnection } from '@/lib/stellar';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);

  const handleWalletLogin = async () => {
    setIsLoading(true);
    try {
      const address = await checkWalletConnection();
      if (address) {
        setWalletConnected(true);
        // In a real app, you would verify this on the backend
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 1500);
      }
    } catch (error) {
      console.error('Login failed', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] relative overflow-hidden px-4">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[100px] rounded-full" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-primary-foreground font-bold text-2xl">D</span>
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">DropLink</span>
          </Link>
          <h1 className="text-3xl font-bold text-white tracking-tight">Welcome back</h1>
          <p className="text-muted-foreground mt-2">Securely access your mobility dashboard</p>
        </div>

        <Card className="border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <CardHeader>
            <CardTitle className="text-white">Sign In</CardTitle>
            <CardDescription className="text-white/60">
              Choose your preferred login method
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              onClick={handleWalletLogin}
              disabled={isLoading}
              className="w-full h-12 bg-white text-black hover:bg-white/90 transition-all rounded-xl font-bold gap-3"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              ) : (
                <Wallet className="w-5 h-5" />
              )}
              {walletConnected ? 'Connected!' : 'Connect Freighter Wallet'}
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#0f0f0f] px-2 text-white/40">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 rounded-xl gap-2 h-11">
                <Mail className="w-4 h-4" />
                Email
              </Button>
              <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 rounded-xl gap-2 h-11">
                <GithubIcon className="w-4 h-4" />
                Github
              </Button>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-[10px] text-white/40 font-medium uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-3 h-3 text-primary" />
              Secured by Stellar Network
            </div>
            <p className="text-xs text-center text-white/40">
              Don't have an account? {' '}
              <Link href="/onboarding" className="text-primary hover:underline font-medium">
                Create one now
              </Link>
            </p>
          </CardFooter>
        </Card>

        {/* Security Note */}
        <div className="mt-8 text-center space-y-2">
          <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] font-bold">
            Identity & Payouts handled by Soroban Smart Contracts
          </p>
        </div>
      </motion.div>
    </div>
  );
}
