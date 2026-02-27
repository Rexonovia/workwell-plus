"use client";

import { AppShell } from "@/components/AppShell";
import { useAppContext } from "@/context/AppContext";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { BrainCircuit, Activity, HeartPulse } from "lucide-react";
import { FadeIn, PageTransition } from "@/components/Transitions";

export default function InsightsPage() {
    const { user, painEntries } = useAppContext();

    if (!user) return (
        <AppShell>
            <div className="flex flex-col items-center justify-center p-12 clean-card text-center border-[var(--color-border-glow)] shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                <Activity size={48} className="text-[var(--color-brand-primary)] mb-4 animate-pulse" />
                <h2 className="text-2xl font-bold font-heading text-white">System Uninitialized</h2>
            </div>
        </AppShell>
    );

    // Compute average pain per day
    const entriesByDay: Record<string, number[]> = {};
    painEntries.forEach(entry => {
        const date = new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" });
        if (!entriesByDay[date]) entriesByDay[date] = [];
        entriesByDay[date].push(entry.painScore);
    });

    const trendData = Object.keys(entriesByDay).map(date => ({
        date,
        avgPain: Number((entriesByDay[date].reduce((a, b) => a + b, 0) / entriesByDay[date].length).toFixed(1))
    }));

    if (trendData.length === 0) {
        trendData.push({ date: "Day 1", avgPain: 0 }, { date: "Day 2", avgPain: 0 });
    }

    // Compute most affected areas
    const areaCounts: Record<string, number> = {};
    painEntries.forEach(entry => {
        areaCounts[entry.bodyArea] = (areaCounts[entry.bodyArea] || 0) + 1;
    });
    const topAreas = Object.keys(areaCounts).map(area => ({
        area,
        count: areaCounts[area]
    })).sort((a, b) => b.count - a.count);

    // AI Suggestions
    let aiSuggestion = "More data required for analysis. Log consecutive telemetry arrays.";
    if (topAreas.length > 0 && topAreas[0].area === "Lower Back" && user.sittingHours > 6) {
        aiSuggestion = "System detects chronic lumbar pressure correlated with extended seating. Initiating Lumbar Support hardware recommendation protocol.";
    } else if (topAreas.length > 0 && topAreas[0].area === "Neck") {
        aiSuggestion = "Cervical strain peak detected. Initiate Monitor Riser protocol and run Neck Reset routines every 2 hours.";
    }

    // Chart styles for Dark Mode
    const axisStyle = { fontSize: 12, fill: "var(--color-text-dim)" };
    const tooltipStyle = {
        borderRadius: '8px',
        border: '1px solid var(--color-border-glow)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        backgroundColor: 'var(--color-bg-surface-elevated)',
        color: 'white'
    };

    return (
        <AppShell>
            <PageTransition>
                <div className="max-w-5xl mx-auto space-y-6">

                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-lg bg-[var(--color-brand-primary-light)] flex items-center justify-center text-[var(--color-brand-primary)] border border-[var(--color-border-glow)]">
                            <BrainCircuit size={20} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold font-heading text-white">Predictive Insights</h1>
                            <p className="text-sm text-[var(--color-text-muted)] font-mono uppercase tracking-widest">Algorithmic health diagnostics</p>
                        </div>
                    </div>

                    {/* Top Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="clean-card p-4 flex flex-col items-center justify-center text-center">
                            <div className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-dim)] mb-1">Total Logs</div>
                            <div className="text-2xl font-bold text-white">{painEntries.length}</div>
                        </div>
                        <div className="clean-card p-4 flex flex-col items-center justify-center text-center relative overflow-hidden">
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-[var(--color-brand-primary)] shadow-[0_0_10px_var(--color-brand-primary)]"></div>
                            <div className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-dim)] mb-1">Avg Pain</div>
                            <div className="text-2xl font-bold text-[var(--color-brand-primary)]">
                                {trendData.length > 0 && painEntries.length > 0
                                    ? (painEntries.reduce((a, b) => a + b.painScore, 0) / painEntries.length).toFixed(1)
                                    : "0"}/10
                            </div>
                        </div>
                        <div className="clean-card p-4 flex flex-col items-center justify-center text-center relative overflow-hidden">
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-[var(--color-brand-secondary)] shadow-[0_0_10px_var(--color-brand-secondary)]"></div>
                            <div className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-dim)] mb-1">Primary Area</div>
                            <div className="text-lg font-bold text-[var(--color-brand-secondary)] truncate w-full">
                                {topAreas.length > 0 ? topAreas[0].area : "None"}
                            </div>
                        </div>
                        <div className="clean-card p-4 flex flex-col items-center justify-center text-center">
                            <div className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-dim)] mb-1">Active Hours</div>
                            <div className="text-2xl font-bold text-white">{user.sittingHours}h</div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {/* 4-Week Trend */}
                        <FadeIn delay={0.1}>
                            <div className="clean-card p-6 h-full flex flex-col">
                                <h3 className="font-bold font-heading mb-4 text-white">4-Week Telemetry Trend</h3>
                                <div className="h-64 mt-auto">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={trendData}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={axisStyle} dy={10} />
                                            <YAxis domain={[0, 10]} axisLine={false} tickLine={false} tick={axisStyle} dx={-10} width={30} />
                                            <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: 'var(--color-brand-primary)' }} />
                                            <Line
                                                type="monotone"
                                                dataKey="avgPain"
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

                        {/* Top Affected Areas */}
                        <FadeIn delay={0.2}>
                            <div className="clean-card p-6 h-full flex flex-col">
                                <h3 className="font-bold font-heading mb-4 text-white">Zone Frequency Map</h3>
                                <div className="h-64 mt-auto">
                                    {topAreas.length > 0 ? (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={topAreas} layout="vertical" margin={{ left: 20 }}>
                                                <XAxis type="number" hide />
                                                <YAxis dataKey="area" type="category" axisLine={false} tickLine={false} tick={axisStyle} width={80} />
                                                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={tooltipStyle} itemStyle={{ color: 'var(--color-brand-secondary)' }} />
                                                <Bar dataKey="count" fill="var(--color-brand-secondary)" radius={[0, 4, 4, 0]} barSize={24} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    ) : (
                                        <div className="h-full flex items-center justify-center text-[var(--color-text-dim)] border border-dashed border-[var(--color-border-subtle)] rounded-lg">
                                            Awaiting telemetry node data
                                        </div>
                                    )}
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* AI Suggestions */}
                    <FadeIn delay={0.3}>
                        <div className="clean-card p-6 border-l-4 border-[var(--color-brand-primary)] bg-gradient-to-r from-[var(--color-brand-primary-light)] to-transparent relative overflow-hidden">
                            <div className="absolute right-0 top-0 w-32 h-32 bg-[var(--color-brand-primary)] blur-[60px] opacity-20 pointer-events-none"></div>
                            <div className="flex gap-4 items-start relative z-10">
                                <div className="w-10 h-10 rounded-full bg-[var(--color-brand-primary)]/20 flex items-center justify-center shrink-0 border border-[var(--color-brand-primary)]/50">
                                    <HeartPulse size={20} className="text-[var(--color-brand-primary)]" />
                                </div>
                                <div>
                                    <h3 className="font-bold font-heading text-lg mb-2 text-white">System AI Recommendation</h3>
                                    <p className="text-[var(--color-text-muted)] text-sm mb-4 leading-relaxed bg-[var(--color-bg-base)] p-3 rounded-lg border border-[var(--color-border-subtle)] font-mono">
                                        &gt; {aiSuggestion}
                                    </p>
                                    <div className="flex gap-3">
                                        <button className="btn btn-primary text-xs shrink-0 py-2 shadow-[0_0_15px_rgba(16,185,129,0.3)]">Activate Mobility Plan</button>
                                        <button className="btn btn-outline-primary py-2 text-xs shrink-0">Analyze Posture</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                </div>
            </PageTransition>
        </AppShell>
    );
}
