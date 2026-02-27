"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { useAppContext } from "@/context/AppContext";
import { Activity, Thermometer, Target, AlertCircle } from "lucide-react";
import { FadeIn, PageTransition } from "@/components/Transitions";

const bodyAreas = [
    { id: "neck", label: "Neck", x: 50, y: 15 },
    { id: "shoulders", label: "Shoulders", x: 50, y: 25 },
    { id: "upperBack", label: "Upper Back", x: 50, y: 35 },
    { id: "lowerBack", label: "Lower Back", x: 50, y: 55 },
    { id: "wrists", label: "Wrists", x: 20, y: 45 },
    { id: "hips", label: "Hips", x: 50, y: 65 },
];

const triggers = [
    "Long Sitting", "Typing Intense", "Stress", "Poor Posture", "Heavy Lifting", "Unknown"
];

export default function TrackingPage() {
    const { user, addPainEntry } = useAppContext();
    const [selectedArea, setSelectedArea] = useState<string | null>(null);
    const [painLevel, setPainLevel] = useState(5);
    const [selectedTrigger, setSelectedTrigger] = useState<string>("Long Sitting");
    const [isSaved, setIsSaved] = useState(false);

    if (!user) {
        return (
            <AppShell>
                <div className="flex flex-col items-center justify-center p-12 clean-card text-center border-[var(--color-border-glow)] shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                    <Activity size={48} className="text-[var(--color-brand-primary)] mb-4 animate-pulse" />
                    <h2 className="text-2xl font-bold font-heading text-white">System Uninitialized</h2>
                    <p className="text-[var(--color-text-muted)] mt-2">Please complete profile initialization to access telemetry.</p>
                </div>
            </AppShell>
        );
    }

    const handleSave = () => {
        if (!selectedArea) return;

        addPainEntry({
            bodyArea: selectedArea as any,
            painScore: painLevel,
            trigger: selectedTrigger,
        });

        setIsSaved(true);
        setTimeout(() => {
            setIsSaved(false);
            setSelectedArea(null);
            setPainLevel(5);
        }, 2000);
    };

    return (
        <AppShell>
            <PageTransition>
                <div className="max-w-4xl mx-auto space-y-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-lg bg-[var(--color-brand-primary-light)] flex items-center justify-center text-[var(--color-brand-primary)] border border-[var(--color-border-glow)]">
                            <Target size={20} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold font-heading text-white">Pain Telemetry</h1>
                            <p className="text-sm text-[var(--color-text-muted)] font-mono uppercase tracking-widest">Log musculoskeletal status</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 items-start">

                        {/* Interactive Body Area Selector */}
                        <FadeIn delay={0.1}>
                            <div className="clean-card p-6 flex flex-col items-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-secondary)] rounded-full blur-[80px] opacity-10"></div>
                                <h3 className="font-bold font-heading mb-6 w-full text-center text-white">Select Focus Area</h3>

                                <div className="relative w-64 h-96 bg-[var(--color-bg-surface-elevated)] rounded-xl border border-[var(--color-border-subtle)] overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
                                    {/* Simplified SVG Body Outline adapted for dark theme */}
                                    <svg viewBox="0 0 100 100" className="w-full h-full opacity-30 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                                        <path d="M50 10 A5 5 0 1 1 50 20 A5 5 0 1 1 50 10 Z" fill="none" stroke="var(--color-text-dim)" strokeWidth="1" />
                                        <path d="M40 25 Q50 20 60 25 L75 40 L70 50 L60 35 L60 65 L40 65 L40 35 L30 50 L25 40 Z" fill="none" stroke="var(--color-text-dim)" strokeWidth="1" />
                                        <path d="M40 65 L40 90 M60 65 L60 90" fill="none" stroke="var(--color-text-dim)" strokeWidth="1" />
                                    </svg>

                                    {/* Actionable areas */}
                                    {bodyAreas.map(area => (
                                        <button
                                            key={area.id}
                                            onClick={() => setSelectedArea(area.label)}
                                            className={`absolute translate-x-[-50%] translate-y-[-50%] transition-all ${selectedArea === area.label
                                                ? 'w-6 h-6 bg-[var(--color-brand-primary)] border-2 border-white rounded-full shadow-[0_0_15px_var(--color-brand-primary)] scale-125 z-10 animate-pulse'
                                                : 'w-4 h-4 bg-[var(--color-bg-surface-elevated)] border border-[var(--color-text-dim)] hover:border-[var(--color-brand-secondary)] rounded-full hover:scale-110 shadow-[0_0_10px_rgba(0,0,0,0.5)]'
                                                }`}
                                            style={{ left: `${area.x}%`, top: `${area.y}%` }}
                                            aria-label={`Select ${area.label}`}
                                            title={area.label}
                                        />
                                    ))}
                                </div>
                                <p className="mt-4 text-xs font-mono text-[var(--color-text-dim)] uppercase tracking-wider">
                                    Selected: <span className={selectedArea ? "text-[var(--color-brand-primary)] font-bold" : "text-[var(--color-text-muted)]"}>
                                        {selectedArea || "None"}
                                    </span>
                                </p>
                            </div>
                        </FadeIn>

                        {/* Input Form */}
                        <FadeIn delay={0.2}>
                            <div className="clean-card p-6 h-full flex flex-col justify-center relative overflow-hidden">
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[var(--color-accent-danger)] rounded-full blur-[80px] opacity-5"></div>
                                <h3 className="font-bold font-heading mb-6 text-white flex items-center gap-2">
                                    <Thermometer size={18} className="text-[var(--color-accent-danger)]" /> Log Parameters
                                </h3>

                                {/* Pain Slider */}
                                <div className="mb-8">
                                    <label className="flex justify-between text-sm font-medium mb-4 text-white">
                                        <span>Intensity Scale</span>
                                        <span className={`font-bold ${painLevel > 7 ? 'text-[var(--color-accent-danger)]' : painLevel > 4 ? 'text-[var(--color-accent-warning)]' : 'text-[var(--color-brand-primary)]'}`}>
                                            {painLevel}/10
                                        </span>
                                    </label>
                                    <input
                                        type="range"
                                        min="1" max="10"
                                        value={painLevel}
                                        onChange={(e) => setPainLevel(parseInt(e.target.value))}
                                        className="w-full h-2 rounded-lg appearance-none bg-[var(--color-bg-surface-elevated)] outline-none"
                                        style={{
                                            background: `linear-gradient(to right, var(--color-brand-primary), var(--color-accent-warning), var(--color-accent-danger))`
                                        }}
                                    />
                                    <div className="flex justify-between text-xs text-[var(--color-text-dim)] mt-2 font-mono">
                                        <span>Minimal</span><span>Severe</span>
                                    </div>
                                </div>

                                {/* Triggers */}
                                <div className="mb-8">
                                    <label className="block text-sm font-medium mb-3 text-white">Primary Trigger</label>
                                    <div className="flex flex-wrap gap-2">
                                        {triggers.map(trigger => (
                                            <button
                                                key={trigger}
                                                onClick={() => setSelectedTrigger(trigger)}
                                                className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${selectedTrigger === trigger
                                                    ? 'bg-[var(--color-brand-secondary-light)] border-[var(--color-brand-secondary)] text-[var(--color-brand-secondary)] shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                                                    : 'bg-[var(--color-bg-surface-elevated)] border-[var(--color-border-subtle)] text-[var(--color-text-muted)] hover:border-[var(--color-text-dim)]'
                                                    }`}
                                            >
                                                {trigger}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Save Button */}
                                <div>
                                    <button
                                        onClick={handleSave}
                                        disabled={!selectedArea}
                                        className={`btn w-full ${!selectedArea ? 'bg-[var(--color-bg-surface-elevated)] text-[var(--color-text-dim)] cursor-not-allowed border outline-none' : 'btn-primary'}`}
                                    >
                                        {isSaved ? "Telemetry Synced ✓" : "Transmit Data"}
                                    </button>
                                    {!selectedArea && (
                                        <p className="text-xs text-[var(--color-text-dim)] text-center mt-3 flex items-center justify-center gap-1">
                                            <AlertCircle size={12} /> Please select a body area first.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </PageTransition>
        </AppShell>
    );
}
