"use client";

import { AppShell } from "@/components/AppShell";
import { useAppContext } from "@/context/AppContext";
import { runErgoMatch } from "@/utils/rulesEngine";
import { ExternalLink, Cpu, AlertTriangle } from "lucide-react";
import { FadeIn, PageTransition } from "@/components/Transitions";

export default function ErgoMatchPage() {
    const { user, painEntries } = useAppContext();

    if (!user) {
        return (
            <AppShell>
                <div className="flex flex-col items-center justify-center p-12 clean-card text-center border-[var(--color-border-glow)] shadow-[0_0_30px_rgba(6,182,212,0.1)]">
                    <Cpu size={48} className="text-[var(--color-brand-secondary)] mb-4 animate-pulse" />
                    <h2 className="text-2xl font-bold font-heading text-white">Engine Offline</h2>
                    <p className="text-[var(--color-text-muted)] mt-2">Initialize profile to run hardware matching diagnostics.</p>
                </div>
            </AppShell>
        );
    }

    // Pass user and their pain logs to the rules engine
    const recommendations = runErgoMatch(user, painEntries);

    return (
        <AppShell>
            <PageTransition>
                <div className="max-w-4xl mx-auto space-y-6">

                    <div className="clean-card p-8 bg-gradient-to-br from-[var(--color-bg-base)] to-[var(--color-bg-surface)] overflow-hidden relative border-b border-t-0 border-x-0 !border-b-[var(--color-brand-secondary)]">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-brand-secondary)] rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
                        <div className="relative z-10">
                            <h1 className="text-3xl font-bold font-heading mb-3 text-white flex items-center gap-3">
                                ErgoMatch <span className="text-[10px] bg-[var(--color-brand-secondary)] text-white px-2 py-1 rounded-sm uppercase tracking-widest font-mono shadow-[0_0_10px_var(--color-brand-secondary)]">Engine v3</span>
                            </h1>
                            <p className="text-[var(--color-text-muted)] max-w-2xl leading-relaxed">
                                Our AI engine correlates your {user.sittingHours}h/day sitting pattern against your active telemetry logs to compute optimal hardware upgrades.
                            </p>
                        </div>
                    </div>

                    {recommendations.length === 0 ? (
                        <div className="clean-card p-12 text-center rounded-2xl border-dashed border-2 border-[var(--color-border-subtle)] bg-transparent mt-8">
                            <div className="w-16 h-16 rounded-full bg-[var(--color-bg-surface-elevated)] flex items-center justify-center mx-auto mb-4 border border-[var(--color-border-subtle)]">
                                <AlertTriangle size={24} className="text-[var(--color-accent-warning)] opacity-80" />
                            </div>
                            <h3 className="font-bold font-heading text-lg mb-2 text-white">Metrics Stable: No Upgrades Required</h3>
                            <p className="text-[var(--color-text-muted)]">Your current setup perfectly matches your biomechanical needs. Maintain current configuration.</p>
                        </div>
                    ) : (
                        <div className="mt-8 space-y-6">
                            <div className="flex items-center gap-2 mb-2 px-2">
                                <div className="w-2 h-2 rounded-full bg-[var(--color-accent-warning)] animate-pulse shadow-[0_0_8px_var(--color-accent-warning)]"></div>
                                <span className="text-xs font-mono uppercase tracking-widest text-[var(--color-text-dim)]">{recommendations.length} Active Vectors Detected</span>
                            </div>

                            <div className="space-y-4">
                                {recommendations.map((rec, idx) => (
                                    <FadeIn key={rec.id} delay={idx * 0.1}>
                                        <div className="clean-card p-6 flex flex-col md:flex-row gap-6 items-start md:items-center relative group hover:border-[var(--color-brand-secondary)] transition-all overflow-hidden bg-gradient-to-r from-transparent hover:via-[var(--color-bg-surface-elevated)] to-transparent">

                                            {rec.matchScore > 85 && (
                                                <div className="absolute top-0 right-0 p-6 opacity-5 rotate-12 group-hover:rotate-0 transition-transform duration-700">
                                                    <Cpu size={80} className="text-[var(--color-brand-secondary)]" />
                                                </div>
                                            )}

                                            <div className="w-16 h-16 shrink-0 rounded-xl bg-[var(--color-bg-base)] text-3xl flex items-center justify-center border border-[var(--color-border-subtle)] group-hover:border-[var(--color-brand-secondary)] group-hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all z-10">
                                                {rec.icon}
                                            </div>

                                            <div className="flex-1 z-10">
                                                <div className="flex flex-wrap items-center gap-3 mb-2">
                                                    <h3 className="font-bold font-heading text-lg text-white">{rec.productName}</h3>
                                                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-wider ${rec.matchScore > 85
                                                        ? "bg-[var(--color-brand-primary-light)] text-[var(--color-brand-primary)] border border-[var(--color-border-glow)]"
                                                        : "bg-[var(--color-bg-surface-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border-subtle)]"
                                                        }`}>
                                                        {rec.matchScore}% Match
                                                    </span>
                                                </div>
                                                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed max-w-2xl">{rec.reason}</p>
                                            </div>

                                            <div className="flex flex-col items-start md:items-end shrink-0 w-full md:w-auto mt-4 md:mt-0 z-10 border-t border-[var(--color-border-subtle)] md:border-t-0 md:border-l pt-4 md:pt-0 pl-0 md:pl-6">
                                                <div className="text-xl font-bold font-heading mb-3 text-white">{rec.priceRange}</div>
                                                <a
                                                    href={rec.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn btn-secondary w-full text-xs hover:border-[var(--color-brand-secondary)] hover:text-[var(--color-brand-secondary)] bg-[var(--color-bg-base)]"
                                                >
                                                    Acquire Hardware <ExternalLink size={12} className="ml-2" />
                                                </a>
                                            </div>
                                        </div>
                                    </FadeIn>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </PageTransition>
        </AppShell>
    );
}
