"use client";

import { useState } from "react";
import { Shield, Sparkles, Check, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useAppContext } from "@/context/AppContext";
import { PageTransition, FadeIn } from "@/components/Transitions";

const plans = [
    {
        id: "base",
        name: "Base Protocol",
        monthlyPrice: 12,
        annualPrice: 9,
        features: [
            "Kinetic Mobility Vault Access",
            "Advanced Pain Telemetry",
            "ErgoMatch AI Diagnostics",
            "Predictive Insights Engine",
            "Achievement Matrix Logging",
        ],
        isPopular: false,
    },
    {
        id: "pro",
        name: "Pro Protocol",
        monthlyPrice: 39,
        annualPrice: 29,
        features: [
            "Everything in Base",
            "Async Physio Consults",
            "Personalized Recovery Vectors",
            "GDPR-Compliant Clinical Export",
            "Priority Hardware Access",
        ],
        isPopular: true,
    },
];

export default function SubscriptionPage() {
    const { user, updateUser } = useAppContext();
    const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
    const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
    const [showSuccess, setShowSuccess] = useState(false);

    if (!user) return (
        <AppShell>
            <div className="flex flex-col items-center justify-center p-12 clean-card text-center border-[var(--color-border-glow)] shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                <Shield size={48} className="text-[var(--color-brand-primary)] mb-4 animate-pulse" />
                <h2 className="text-2xl font-bold font-heading text-white">System Uninitialized</h2>
            </div>
        </AppShell>
    );

    const handleSelectPlan = (planId: string) => {
        setSelectedPlan(planId);
        updateUser({ planType: planId === "pro" ? "Pro" : "Base" });
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    return (
        <AppShell>
            <PageTransition>
                <div className="max-w-4xl mx-auto py-8">

                    {/* Header */}
                    <FadeIn className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-brand-primary-light)] border border-[var(--color-border-glow)] text-[10px] uppercase tracking-widest text-[var(--color-brand-primary)] mb-6 font-mono shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                            <Sparkles size={12} /> Secure Connection Established
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-[var(--color-text-muted)]">
                            Access Tier Allocation
                        </h1>
                        <p className="text-[var(--color-text-muted)] max-w-xl mx-auto">
                            Select a service tier. Prevent chronic issues with continuous digital therapy.
                        </p>
                    </FadeIn>

                    {/* Billing Toggle */}
                    <FadeIn delay={0.1} className="flex justify-center mb-12 relative z-10">
                        <div className="bg-[var(--color-bg-surface-elevated)] p-1 rounded-full inline-flex border border-[var(--color-border-subtle)] shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
                            <button
                                onClick={() => setBillingCycle("monthly")}
                                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${billingCycle === "monthly"
                                        ? "bg-[var(--color-bg-base)] text-white shadow-sm border border-[var(--color-border-subtle)]"
                                        : "text-[var(--color-text-muted)] hover:text-white"
                                    }`}
                            >
                                Monthly
                            </button>
                            <button
                                onClick={() => setBillingCycle("annual")}
                                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${billingCycle === "annual"
                                        ? "bg-[var(--color-brand-primary-light)] text-[var(--color-brand-primary)] shadow-[0_0_15px_rgba(16,185,129,0.2)] border border-[var(--color-border-glow)]"
                                        : "text-[var(--color-text-muted)] hover:text-white"
                                    }`}
                            >
                                Annual <span className="bg-[var(--color-brand-primary)] text-white text-[10px] px-2 py-0.5 rounded-full font-bold shadow-[0_0_10px_var(--color-brand-primary)] tracking-wide">SAVE 25%</span>
                            </button>
                        </div>
                    </FadeIn>

                    {/* Plans Grid */}
                    <div className="grid md:grid-cols-2 gap-8 relative items-center">
                        {plans.map((plan, idx) => {
                            const isSelected = selectedPlan === plan.id;
                            const isCurrentlyActive = user.planType?.toLowerCase() === plan.id;
                            const price = billingCycle === "annual" ? plan.annualPrice : plan.monthlyPrice;

                            return (
                                <FadeIn key={plan.id} delay={0.2 + (idx * 0.1)} className="relative h-full flex pt-4">
                                    <div className={`clean-card flex flex-col justify-between w-full relative transition-all duration-300 group overflow-hidden ${plan.isPopular
                                            ? "border-[var(--color-brand-primary)] shadow-[0_0_30px_rgba(16,185,129,0.15)] md:-mt-4 md:mb-[-1rem] bg-[var(--color-bg-surface-elevated)]"
                                            : "border-[var(--color-border-subtle)]"
                                        } ${isSelected || isCurrentlyActive ? "ring-2 ring-[var(--color-brand-secondary)] ring-offset-4 ring-offset-[var(--color-bg-base)] shadow-[0_0_30px_rgba(6,182,212,0.3)]" : "hover:border-[var(--color-text-dim)]"
                                        }`}>

                                        {plan.isPopular && (
                                            <>
                                                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-secondary)] shadow-[0_0_15px_var(--color-brand-primary)]"></div>
                                                <div className="absolute top-0 right-0 p-6 opacity-5 rotate-12 group-hover:rotate-0 transition-transform duration-700">
                                                    <Sparkles size={120} />
                                                </div>
                                            </>
                                        )}

                                        <div className="p-8 relative z-10">
                                            {plan.isPopular && (
                                                <div className="inline-block px-3 py-1 bg-[var(--color-brand-primary)] text-white text-[10px] font-bold rounded-full mb-6 uppercase tracking-widest shadow-[0_0_10px_var(--color-brand-primary)] font-mono">
                                                    Optimal Protocol
                                                </div>
                                            )}

                                            <h3 className="text-2xl font-bold font-heading mb-2 text-white">{plan.name}</h3>
                                            <div className="flex items-baseline gap-1 mb-8">
                                                <span className={`text-5xl font-bold font-heading ${plan.isPopular ? "text-[var(--color-brand-primary)] drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]" : "text-white"}`}>€{price}</span>
                                                <span className="text-[var(--color-text-muted)] font-mono uppercase text-xs tracking-widest">/mo</span>
                                            </div>

                                            <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--color-border-subtle)] to-transparent mb-8"></div>

                                            <ul className="space-y-4 mb-8 text-sm">
                                                {plan.features.map((feature, i) => (
                                                    <li key={i} className="flex items-start gap-3">
                                                        <Check size={18} className={`shrink-0 mt-0.5 ${plan.isPopular ? "text-[var(--color-brand-primary)] drop-shadow-[0_0_5px_var(--color-brand-primary)]" : "text-[var(--color-brand-secondary)]"}`} />
                                                        <span className="text-[var(--color-text-muted)]">{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="p-8 pt-0 mt-auto relative z-10">
                                            <button
                                                onClick={() => handleSelectPlan(plan.id)}
                                                className={`w-full py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 group-hover:gap-3 ${isCurrentlyActive
                                                        ? "bg-transparent border border-[var(--color-brand-secondary)] text-[var(--color-brand-secondary)] cursor-default shadow-[inset_0_0_15px_rgba(6,182,212,0.2)]"
                                                        : plan.isPopular
                                                            ? "bg-[var(--color-brand-primary)] hover:bg-[#047857] text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)]"
                                                            : "bg-[var(--color-bg-surface-elevated)] hover:bg-[var(--color-border-subtle)] text-white border border-[var(--color-border-subtle)]"
                                                    }`}
                                                disabled={isCurrentlyActive}
                                            >
                                                {isCurrentlyActive ? "Active Protocol" : "Initialize Protocol"}
                                                {!isCurrentlyActive && <ChevronRight size={16} className="transition-all" />}
                                            </button>
                                        </div>

                                    </div>
                                </FadeIn>
                            );
                        })}
                    </div>

                    {/* Success Toast */}
                    {showSuccess && (
                        <FadeIn className="fixed bottom-6 right-6 z-50">
                            <div className="bg-[var(--color-bg-surface-elevated)] border border-[var(--color-border-glow)] shadow-[0_0_20px_rgba(16,185,129,0.2)] text-white px-6 py-4 rounded-xl flex items-center gap-3 backdrop-blur-xl">
                                <div className="w-8 h-8 rounded-full bg-[var(--color-brand-primary-light)] flex items-center justify-center shrink-0">
                                    <Check size={16} className="text-[var(--color-brand-primary)] drop-shadow-[0_0_5px_var(--color-brand-primary)]" />
                                </div>
                                <div>
                                    <div className="font-bold font-heading text-sm">Protocol Initiated</div>
                                    <div className="text-xs text-[var(--color-text-muted)] font-mono uppercase mt-0.5">Authorization successful.</div>
                                </div>
                            </div>
                        </FadeIn>
                    )}
                </div>
            </PageTransition>
        </AppShell>
    );
}
