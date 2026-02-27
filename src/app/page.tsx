"use client";

import Link from "next/link";
import { ArrowRight, Activity, Shield, Cpu, Zap, Heart } from "lucide-react";
import { FadeIn } from "@/components/Transitions";

const features = [
  {
    icon: Activity,
    title: "Pain Telemetry",
    desc: "Pinpoint mapping of discomfort zones. Our engine tracks your daily musculoskeletal health.",
  },
  {
    icon: Zap,
    title: "Kinetic Reset",
    desc: "10+ certified stretching and mobility algorithms designed specifically to counter ergonomic stress.",
  },
  {
    icon: Cpu,
    title: "ErgoMatch™ AI",
    desc: "Intelligent hardware recommendations based on your unique biometric data and sitting patterns.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-main)] overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--color-brand-primary)] opacity-5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--color-brand-secondary)] opacity-5 blur-[120px] pointer-events-none"></div>

      {/* Navigation */}
      <nav className="container relative z-10 py-6 pr-6 flex justify-between items-center border-b border-[var(--color-border-subtle)]">
        <div className="text-2xl font-bold font-heading text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-secondary)]">
          WorkWell+
        </div>
        <div className="flex gap-4 items-center">
          <Link href="#features" className="text-sm font-medium text-[var(--color-text-muted)] hover:text-white transition-colors hidden sm:block">Features</Link>
          <Link href="#pricing" className="text-sm font-medium text-[var(--color-text-muted)] hover:text-white transition-colors hidden sm:block">Pricing</Link>
          <Link href="/onboarding" className="btn btn-primary text-sm px-4 py-2 relative overflow-hidden group">
            <span className="relative z-10 flex items-center gap-2">Initialize <ArrowRight size={14} /></span>
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-brand-secondary)] to-[var(--color-brand-primary)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="container relative z-10 py-24 md:py-32 flex flex-col items-center text-center">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-bg-surface-elevated)] border border-[var(--color-border-subtle)] text-[10px] uppercase tracking-widest text-[var(--color-brand-primary)] mb-8 font-mono shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)] animate-pulse"></span>
            System v3.0 Online
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tight leading-tight">
            Override <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent-danger)] to-orange-500">Chronic Pain</span>.<br />
            Initialize <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-secondary)]">Movement</span>.
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-lg md:text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto mb-10 leading-relaxed">
            WorkWell+ is the preventive digital therapy layer that makes ergonomic hardware truly effective. Track pain parameters, execute mobility protocols, and upgrade your hardware.
          </p>
        </FadeIn>

        <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Link href="/onboarding" className="btn btn-primary text-lg px-8 py-4 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            Start Free Trial
          </Link>
          <Link href="#features" className="btn btn-secondary text-lg px-8 py-4">
            View Schematics
          </Link>
        </FadeIn>

        {/* Global Stats */}
        <FadeIn delay={0.5} className="mt-20 w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="clean-card p-6 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[var(--color-accent-danger)] to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-4xl font-bold font-heading text-white mb-1">55%</div>
              <div className="text-xs text-[var(--color-text-muted)] text-center uppercase tracking-wide">Workers Report Back Pain</div>
            </div>
            <div className="clean-card p-6 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-x-0 top-0 h-1 bg-[var(--color-brand-secondary)] opacity-50 shadow-[0_0_10px_var(--color-brand-secondary)]"></div>
              <div className="text-4xl font-bold font-heading text-white mb-1">8½h</div>
              <div className="text-xs text-[var(--color-text-muted)] text-center uppercase tracking-wide">Average Sitting Time</div>
            </div>
            <div className="clean-card p-6 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-[var(--color-brand-primary)] opacity-[0.03]"></div>
              <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-transparent via-[var(--color-brand-primary)] to-transparent opacity-50 group-hover:opacity-100 transition-opacity drop-shadow-[0_0_5px_var(--color-brand-primary)]"></div>
              <div className="text-4xl font-bold font-heading text-[var(--color-brand-primary)] mb-1">-39%</div>
              <div className="text-xs text-[var(--color-text-muted)] text-center uppercase tracking-wide">Pain Reduction (4 Weeks)</div>
            </div>
          </div>
        </FadeIn>
      </header>

      {/* Features Grid */}
      <section id="features" className="container relative z-10 py-24 border-t border-[var(--color-border-subtle)]">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold font-heading mb-4 text-white">Platform Capabilities</h2>
          <p className="text-[var(--color-text-muted)] max-w-xl mx-auto">A complete toolkit designed to keep you functional and pain-free through intelligent tracking and targeted physical responses.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="clean-card p-8 h-full hover:border-[var(--color-border-glow)] transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-surface-elevated)] flex items-center justify-center text-[var(--color-brand-secondary)] mb-6 group-hover:scale-110 transition-transform group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold font-heading mb-3 text-white">{feature.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{feature.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Pricing Teaser */}
      <section id="pricing" className="container relative z-10 py-24 border-t border-[var(--color-border-subtle)] text-center">
        <h2 className="text-3xl font-bold font-heading mb-4 text-white">Access Tier Allocation</h2>
        <p className="text-[var(--color-text-muted)] mb-10 max-w-xl mx-auto">Select a service tier. Prevent chronic issues with continuous digital therapy.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <div className="clean-card p-8 w-full max-w-sm text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10"><Shield size={80} /></div>
            <h3 className="text-xl font-bold font-heading mb-2 text-white">Base Protocol</h3>
            <div className="text-3xl font-bold font-heading text-[var(--color-brand-primary)] mb-6">€9<span className="text-sm font-sans text-[var(--color-text-muted)] font-normal">/mo</span></div>
            <ul className="space-y-3 mb-8 text-sm text-[var(--color-text-muted)]">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)]"></div> Mobility Vault Access</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)]"></div> Pain Telemetry</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)]"></div> ErgoMatch AI</li>
            </ul>
            <Link href="/onboarding" className="btn btn-secondary w-full text-sm">Select Base</Link>
          </div>

          <div className="clean-card border-[var(--color-brand-primary)] p-8 w-full max-w-sm text-left relative overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.15)]">
            <div className="absolute top-0 inset-x-0 h-1 bg-[var(--color-brand-primary)] shadow-[0_0_15px_var(--color-brand-primary)]"></div>
            <div className="inline-block px-2 py-1 bg-[var(--color-brand-primary)] text-white text-[10px] font-bold rounded-full mb-4 uppercase tracking-wider">Optimal Choice</div>
            <h3 className="text-xl font-bold font-heading mb-2 text-white">Pro Protocol</h3>
            <div className="text-3xl font-bold font-heading text-[var(--color-brand-primary)] mb-6">€29<span className="text-sm font-sans text-[var(--color-text-muted)] font-normal">/mo</span></div>
            <ul className="space-y-3 mb-8 text-sm text-[var(--color-text-muted)]">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)]"></div> Everything in Base</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)]"></div> Async Physio Consults</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)]"></div> Priority Hardware Access</li>
            </ul>
            <Link href="/onboarding" className="btn btn-primary w-full text-sm">Select Pro</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container py-8 border-t border-[var(--color-border-subtle)] flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--color-text-dim)]">
        <div className="flex items-center gap-2">
          <Heart size={14} className="text-[var(--color-brand-primary)]" />
          <span>© 2026 WorkWell+ System</span>
        </div>
        <div className="flex gap-4 mt-4 sm:mt-0 font-mono uppercase tracking-widest">
          <span>Status: Operational</span>
          <span className="text-[var(--color-brand-primary)]">Ping: 12ms</span>
        </div>
      </footer>
    </div>
  );
}
