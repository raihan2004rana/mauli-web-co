'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Shield, Lock, Mail, AlertCircle, ArrowRight } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@mauliweb.co');
  const [password, setPassword] = useState('AdminMauli2026!');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      router.push('/admin');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative gradient backdrops */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-royal/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full space-y-8 bg-white rounded-2xl p-8 sm:p-10 shadow-2xl relative z-10 border border-slate-100">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center text-white mx-auto shadow-md">
            <Shield className="w-6 h-6 text-sky" />
          </div>
          <h2 className="font-heading font-black text-2xl text-navy">
            Admin Portal
          </h2>
          <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
            MAULI WEB CO. &bull; Content Management
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@mauliweb.co"
                className="w-full h-11 pl-10 pr-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal text-navy"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full h-11 pl-10 pr-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal text-navy"
              />
            </div>
          </div>

          {/* Quick Demo Credentials Tip */}
          <div className="p-3 rounded-lg bg-lightBg border border-slate-200 text-xs text-slate-600 space-y-1">
            <span className="font-bold text-navy block">Pre-filled Admin Credentials:</span>
            <div className="font-mono text-[11px] text-slate-500">
              <p>Email: admin@mauliweb.co</p>
              <p>Password: AdminMauli2026!</p>
            </div>
          </div>

          <Button
            type="submit"
            variant="navy"
            size="md"
            isLoading={loading}
            className="w-full h-11"
          >
            <span>Sign In to Dashboard</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </form>

        <div className="text-center pt-2">
          <a
            href="/"
            className="text-xs text-slate-400 hover:text-navy transition-colors"
          >
            &larr; Return to Public Website
          </a>
        </div>

      </div>
    </div>
  );
}
