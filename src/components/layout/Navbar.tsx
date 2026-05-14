'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { checkWalletConnection, server } from '@/lib/stellar';
import { Button } from '@/components/ui/button';
import { Wallet, Bell, Menu, User } from 'lucide-react';

export default function Navbar() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  const connectWallet = async () => {
    const address = await checkWalletConnection();
    if (address) {
      setWalletAddress(address);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">D</span>
            </div>
            <span className="font-bold text-xl hidden sm:inline-block">DropLink</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
            <Link href="/routes" className="hover:text-foreground transition-colors">Routes</Link>
            <Link href="/referrals" className="hover:text-foreground transition-colors">Referrals</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {walletAddress ? (
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
              </Button>
              <div className="flex items-center gap-2 bg-secondary px-3 py-1.5 rounded-full border">
                <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center">
                  <Wallet className="w-3 h-3 text-primary" />
                </div>
                <span className="text-xs font-mono">
                  {walletAddress.slice(0, 4)}...{walletAddress.slice(-4)}
                </span>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full border overflow-hidden">
                <User className="w-5 h-5" />
              </Button>
            </div>
          ) : (
            <Button onClick={connectWallet} className="gap-2">
              <Wallet className="w-4 h-4" />
              Connect Wallet
            </Button>
          )}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
