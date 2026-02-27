"use client";

import { useAppContext } from "@/context/AppContext";
import { AppShell } from "@/components/AppShell";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Shield, Activity, Target, Trophy, Flame, Cpu } from "lucide-react";
import Link from "next/link";
import { computeStreak, computePainReduction, getEarnedBadges } from "@/utils/achievements";
import { FadeIn } from "@/components/Transitions";

export default function DashboardPage() {
    const { user, painEntries, sessionCompletions } = useAppContext();

    const computedStreak = computeStreak(painEntries);
    const painReduction = computePainReduction(painEntries);
    const completedSessionsCount = sessionCompletions.length;

    // Sort badges so earned ones are at the top
    const allBadges = getEarnedBadges(painEntries, sessionCompletions);
    const recentBadges = [...allBadges].sort((a, b) => (b.earned ? 1 : 0) - (a.earned ? 1 : 0)).slice(0, 4);

    // Chart Data (last 7 days)
    const chartData = painEntries.slice(-7).map((entry, idx) => ({
        day: new Date(entry.date).toLocaleDateString("en-US", { weekday: "short" }),
        pain: entry.painScore
    }));
    // If empty, show dummy flatline
    if (chartData.length === 0) {
        chartData.push({ day: "Mon", pain: 0 }, { day: "Tue", pain: 0 });
    }

    if (!user) {
        return (
            <AppShell>
                <div className="flex flex-col items-center justify-center p-12 clean-card text-center border-[var(--color-border-glow)] shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                    <Activity size={48} className="text-[var(--color-brand-primary)] mb-4 animate-pulse" />
                    <h2 className="text-2xl font-bold font-heading mb-2 text-white">System Uninitialized</h2>
                    <p className="text-[var(--color-text-muted)] mb-6 max-w-md">No user profile detected. Please complete the initialization sequence to access telemetry and mobility protocols.</p>
                    <Link href="/onboarding" className="btn btn-primary shadow-[0_0_15px_rgba(16,185,129,0.4)]">Initialize Profile</Link>
                </div>
            </AppShell>
        );
    }

    return (
        <AppShell>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column (Main Content) */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Welcome Banner */}
                    <FadeIn>
                        <div className="clean-card p-6 md:p-8 relative overflow-hidden group">
                            <div className="absolute right-0 top-0 opacity-10 text-[var(--color-brand-primary)] translate-x-1/4 -translate-y-1/4 rotate-12 group-hover:rotate-0 transition-transform duration-700">
                                <Shield size={160} />
                            </div>
                            <div className="relative z-10">
                                <h1 className="text-2xl md:text-3xl font-bold font-heading mb-2 text-white">
                                    Status Nominal, {user.name}.
                                </h1>
                                <p className="text-[var(--color-text-muted)] flex items-center gap-2">
                                    Current Streak: <strong className="text-orange-400 flex items-center"><Flame size={14} className="mr-1" />{computedStreak} Days</strong>. Maintain momentum.
                                </p>
                                <div className="mt-6">
                                    <Link href="/tracking" className="btn btn-primary text-sm shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                                        Log Today's Telemetry
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Today's Mission Action Card */}
                    <FadeIn delay={0.1}>
                        <div className="clean-card p-6 border-l-4 border-l-[var(--color-brand-secondary)]">
                            <h3 className="font-bold font-heading mb-1 text-white flex items-center gap-2">
                                <Target size={16} className="text-[var(--color-brand-secondary)]" /> Priority Protocol
                            </h3>
                            <p className="text-[var(--color-text-muted)] text-sm mb-4">Based on your recent logs, execute this reset flow.</p>

                            <div className="bg-[var(--color-bg-surface-elevated)] p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border border-[var(--color-border-subtle)]">
                                <div>
                                    <span className="inline-block px-2 py-1 bg-[var(--color-brand-secondary-light)] text-[var(--color-brand-secondary)] text-[10px] font-bold rounded uppercase tracking-wider mb-2">
                                        10 Mins • Recovery
                                    </span>
                                    <h4 className="font-bold text-white text-lg">Lumbar Decompression Flow</h4>
                                    <p className="text-xs text-[var(--color-text-muted)] mt-1">Targeted relief for extensive sitting.</p>
                                </div>
                                <Link href="/mobility" className="btn btn-secondary text-sm shrink-0 whitespace-nowrap">
                                    Access Vault
                                </Link>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Telemetry Trend Chart */}
                    <FadeIn delay={0.2}>
                        <div className="clean-card p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold font-heading text-white">Pain Telemetry (7 Days)</h3>
                                <Link href="/insights" className="text-sm font-medium text-[var(--color-brand-secondary)] hover:text-white transition-colors">Full Report &rarr;</Link>
                            </div>
                            <div className="h-48 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={chartData}>
                                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--color-text-dim)" }} dy={10} />
                                        <YAxis domain={[0, 10]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--color-text-dim)" }} dx={-10} width={30} />
                                        <Tooltip
                                            contentStyle={{
                                                borderRadius: '8px',
                                                border: '1px solid var(--color-border-glow)',
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                                                backgroundColor: 'var(--color-bg-surface-elevated)',
                                                color: 'white'
                                            }}
                                            itemStyle={{ color: 'var(--color-brand-primary)' }}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="pain"
                                            stroke="var(--color-brand-primary)"
                                            strokeWidth={3}
                                            dot={{ fill: 'var(--color-bg-base)', stroke: 'var(--color-brand-primary)', strokeWidth: 2, r: 4 }}
                                            activeDot={{ r: 6, fill: "var(--color-brand-primary)", stroke: "white", strokeWidth: 2 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </FadeIn>
                </div>

                {/* Right Column (Sidebar metrics) */}
                <div className="space-y-6">

                    {/* Top Stats */}
                    <FadeIn delay={0.3}>
                        <div className="clean-card p-0 overflow-hidden">
                            <div className="grid grid-cols-3 divide-x divide-[var(--color-border-subtle)]">
                                <div className="p-4 text-center flex flex-col items-center group hover:bg-[var(--color-bg-surface-elevated)] transition-colors">
                                    <Activity size={16} className="text-[var(--color-brand-secondary)] mb-2 group-hover:scale-110 transition-transform" />
                                    <div className="text-xl font-bold font-heading text-white">{completedSessionsCount}</div>
                                    <div className="text-[9px] uppercase tracking-widest text-[var(--color-text-muted)] mt-1">Sessions</div>
                                </div>
                                <div className="p-4 text-center flex flex-col items-center group hover:bg-[var(--color-bg-surface-elevated)] transition-colors">
                                    <Flame size={16} className="text-orange-500 mb-2 group-hover:scale-110 transition-transform" />
                                    <div className="text-xl font-bold font-heading text-white">{computedStreak}</div>
                                    <div className="text-[9px] uppercase tracking-widest text-[var(--color-text-muted)] mt-1">Day Streak</div>
                                </div>
                                <div className="p-4 text-center flex flex-col items-center group hover:bg-[var(--color-bg-surface-elevated)] transition-colors">
                                    <Target size={16} className="text-[var(--color-brand-primary)] mb-2 group-hover:scale-110 transition-transform" />
                                    <div className="text-xl font-bold font-heading text-white">{painReduction}%</div>
                                    <div className="text-[9px] uppercase tracking-widest text-[var(--color-text-muted)] mt-1">Pain Δ</div>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* AI Hardware Suggestion */}
                    <FadeIn delay={0.4}>
                        <div className="clean-card border-[var(--color-border-glow)] shadow-[0_0_20px_rgba(16,185,129,0.05)] p-5">
                            <div className="flex items-center gap-2 mb-3">
                                <Cpu size={16} className="text-[var(--color-brand-primary)]" />
                                <h3 className="font-bold font-heading text-sm text-white">ErgoMatch™ Engine</h3>
                            </div>
                            <p className="text-xs text-[var(--color-text-muted)] mb-4 leading-relaxed">
                                Telemetry shows you sit for <strong>{user.sittingHours}h/day</strong>. A hardware upgrade could optimize your posture.
                            </p>
                            <div className="bg-[var(--color-bg-surface-elevated)] border border-[var(--color-border-subtle)] p-3 rounded-lg flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded bg-[var(--color-brand-primary-light)] text-[var(--color-brand-primary)] flex items-center justify-center border border-[var(--color-border-glow)]">
                                    🪑
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-white">Lumbar Support</div>
                                    <div className="text-[10px] text-[var(--color-brand-primary)] uppercase tracking-wide">High Match Priority</div>
                                </div>
                            </div>
                            <Link href="/ergomatch" className="btn btn-secondary w-full text-xs">Analyze Upgrades</Link>
                        </div>
                    </FadeIn>

                    {/* Badges Widget */}
                    <FadeIn delay={0.5}>
                        <div className="clean-card p-5">
                            <div className="flex items-center gap-2 mb-4">
                                <Trophy size={16} className="text-[var(--color-accent-warning)]" />
                                <h3 className="font-bold font-heading text-sm text-white">Achievement Core</h3>
                            </div>
                            <div className="space-y-3">
                                {recentBadges.map((badge) => (
                                    <div key={badge.id} className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm border ${badge.earned ? 'bg-[var(--color-brand-primary-light)] border-[var(--color-border-glow)]' : 'bg-[var(--color-bg-surface-elevated)] border-[var(--color-border-subtle)] grayscale opacity-50'}`}>
                                            {badge.icon}
                                        </div>
                                        <div className="flex-1">
                                            <div className={`text-xs font-bold ${badge.earned ? 'text-white' : 'text-[var(--color-text-dim)]'}`}>{badge.name}</div>
                                            {badge.earned && <div className="text-[9px] text-[var(--color-brand-primary)] uppercase">Acquired</div>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Link href="/profile" className="block text-center text-xs text-[var(--color-text-muted)] hover:text-white mt-4 transition-colors">View All Trophies</Link>
                        </div>
                    </FadeIn>

                </div>
            </div>
        </AppShell>
    );
}
