"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AI_INSIGHTS = {
    Neck: {
        insight: "AI Insight: Cervical Strain",
        desc: "You've logged neck pain frequently. This correlates with looking down at a laptop screen.",
        rec: "Monitor Arm & Laptop Stand",
    },
    "Upper Back": {
        insight: "AI Insight: Thoracic Tension",
        desc: "Rounded shoulders detected in your sitting patterns.",
        rec: "Posture Correcting chair add-on",
    },
    "Lower Back": {
        insight: "AI Insight: Lumbar Compression",
        desc: "Prolonged sitting (>8 hrs) without adequate support is triggering lower back pain.",
        rec: "Premium Lumbar Mesh Chair",
    },
    Shoulders: {
        insight: "AI Insight: Shoulder Fatigue",
        desc: "Armrests might be too low or non-existent, causing shoulder shrug.",
        rec: "Ergonomic 4D Armrests",
    },
    Legs: {
        insight: "AI Insight: Sciatic Nerve Pressure",
        desc: "Continuous sitting restricts blood flow and presses on the sciatic nerve.",
        rec: "Adjustable Standing Desk",
    },
};

export function Dashboard() {
    const [activeZone, setActiveZone] = useState<keyof typeof AI_INSIGHTS | null>(null);
    const [painScore, setPainScore] = useState(0);

    const handleZoneClick = (zone: keyof typeof AI_INSIGHTS) => {
        setActiveZone(zone);
        setPainScore(0);
    };

    const getScoreColor = () => {
        if (painScore <= 3) return "text-[var(--color-brand-primary)]";
        if (painScore <= 6) return "text-[var(--color-highlight)]";
        return "text-[#ff3366]";
    };

    return (
        <section id="dashboard" className="section bg-[var(--color-bg-darker)]">
            <div className="container">

                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
                        Pain Intelligence <span className="gradient-text">Dashboard</span>
                    </h2>
                    <p className="text-lg text-[var(--color-text-muted)]">
                        Turn subjective pain into measurable, trackable data to prevent chronic escalation.
                    </p>
                </div>

                <div className="grid lg:grid-cols-[2fr_1fr] gap-8">

                    {/* Left Panel: Body Map */}
                    <div className="glass-panel p-8 flex flex-col min-h-[500px]">
                        <h3 className="text-2xl font-bold font-heading mb-2">Interactive Body Map</h3>
                        <p className="text-sm text-[var(--color-text-muted)] mb-8">
                            Select an area to log your daily discomfort score.
                        </p>

                        <div className="flex-grow flex justify-center items-center relative py-12">
                            <svg className="w-full max-w-[200px] h-auto drop-shadow-[0_0_10px_rgba(255,255,255,0.1)] overflow-visible" viewBox="0 0 200 400" preserveAspectRatio="xMidYMid meet">

                                {/* Head / Neck */}
                                <circle
                                    cx="100" cy="50" r="30"
                                    onClick={() => handleZoneClick("Neck")}
                                    className={`cursor-pointer transition-all duration-300 stroke-2 ${activeZone === "Neck"
                                            ? "fill-[rgba(157,0,255,0.5)] stroke-[var(--color-brand-secondary)] drop-shadow-[0_0_8px_var(--color-brand-secondary-glow)]"
                                            : "fill-[rgba(255,255,255,0.1)] stroke-[var(--color-border-glass)] hover:fill-[rgba(0,240,255,0.3)] hover:stroke-[var(--color-brand-primary)]"
                                        }`}
                                />

                                {/* Torso */}
                                <rect
                                    x="70" y="90" width="60" height="120" rx="30"
                                    onClick={() => handleZoneClick("Upper Back")}
                                    className={`cursor-pointer transition-all duration-300 stroke-2 ${activeZone === "Upper Back"
                                            ? "fill-[rgba(157,0,255,0.5)] stroke-[var(--color-brand-secondary)] drop-shadow-[0_0_8px_var(--color-brand-secondary-glow)]"
                                            : "fill-[rgba(255,255,255,0.1)] stroke-[var(--color-border-glass)] hover:fill-[rgba(0,240,255,0.3)] hover:stroke-[var(--color-brand-primary)]"
                                        }`}
                                />

                                <rect
                                    x="75" y="160" width="50" height="70" rx="20"
                                    onClick={() => handleZoneClick("Lower Back")}
                                    className={`cursor-pointer transition-all duration-300 stroke-2 ${activeZone === "Lower Back"
                                            ? "fill-[rgba(157,0,255,0.5)] stroke-[var(--color-brand-secondary)] drop-shadow-[0_0_8px_var(--color-brand-secondary-glow)]"
                                            : "fill-[rgba(255,255,255,0.1)] stroke-[var(--color-border-glass)] hover:fill-[rgba(0,240,255,0.3)] hover:stroke-[var(--color-brand-primary)]"
                                        }`}
                                />

                                {/* Shoulders/Arms */}
                                <path
                                    d="M 60 100 Q 30 120 40 180"
                                    onClick={() => handleZoneClick("Shoulders")}
                                    className={`cursor-pointer transition-all duration-300 fill-none stroke-[16px] stroke-linecap-round ${activeZone === "Shoulders"
                                            ? "stroke-[rgba(157,0,255,0.7)] drop-shadow-[0_0_8px_var(--color-brand-secondary-glow)]"
                                            : "stroke-[rgba(255,255,255,0.2)] hover:stroke-[rgba(0,240,255,0.5)]"
                                        }`}
                                />

                                <path
                                    d="M 140 100 Q 170 120 160 180"
                                    onClick={() => handleZoneClick("Shoulders")}
                                    className={`cursor-pointer transition-all duration-300 fill-none stroke-[16px] stroke-linecap-round ${activeZone === "Shoulders"
                                            ? "stroke-[rgba(157,0,255,0.7)] drop-shadow-[0_0_8px_var(--color-brand-secondary-glow)]"
                                            : "stroke-[rgba(255,255,255,0.2)] hover:stroke-[rgba(0,240,255,0.5)]"
                                        }`}
                                />

                                {/* Legs */}
                                <rect
                                    x="70" y="240" width="25" height="120" rx="10"
                                    onClick={() => handleZoneClick("Legs")}
                                    className={`cursor-pointer transition-all duration-300 stroke-2 ${activeZone === "Legs"
                                            ? "fill-[rgba(157,0,255,0.5)] stroke-[var(--color-brand-secondary)] drop-shadow-[0_0_8px_var(--color-brand-secondary-glow)]"
                                            : "fill-[rgba(255,255,255,0.1)] stroke-[var(--color-border-glass)] hover:fill-[rgba(0,240,255,0.3)] hover:stroke-[var(--color-brand-primary)]"
                                        }`}
                                />

                                <rect
                                    x="105" y="240" width="25" height="120" rx="10"
                                    onClick={() => handleZoneClick("Legs")}
                                    className={`cursor-pointer transition-all duration-300 stroke-2 ${activeZone === "Legs"
                                            ? "fill-[rgba(157,0,255,0.5)] stroke-[var(--color-brand-secondary)] drop-shadow-[0_0_8px_var(--color-brand-secondary-glow)]"
                                            : "fill-[rgba(255,255,255,0.1)] stroke-[var(--color-border-glass)] hover:fill-[rgba(0,240,255,0.3)] hover:stroke-[var(--color-brand-primary)]"
                                        }`}
                                />
                            </svg>
                        </div>
                    </div>

                    {/* Right Panel: Data & Insights */}
                    <div className="flex flex-col gap-6">

                        {/* Active Pain Log */}
                        <div className="glass-panel p-6">
                            <h3 className="text-xl font-bold font-heading mb-6">
                                Current Focus: <span className={activeZone ? "gradient-text" : "text-gray-500"}>{activeZone || "None"}</span>
                            </h3>

                            <div className="mb-6 opacity-design">
                                <div className="flex justify-between mb-4">
                                    <span className="text-sm">Log Pain Score (0-10):</span>
                                    <span className="text-sm text-[var(--color-text-muted)]">Select an area first</span>
                                </div>

                                <input
                                    type="range"
                                    min="0"
                                    max="10"
                                    value={painScore}
                                    onChange={(e) => setPainScore(parseInt(e.target.value))}
                                    disabled={!activeZone}
                                    className={`w-full h-2 rounded-full outline-none transition-all appearance-none cursor-pointer
                    ${activeZone ? 'bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-secondary)] shadow-[0_0_15px_var(--color-brand-secondary)] scale-y-110' : 'bg-[var(--color-border-glass)] pointer-events-none'}
                  `}
                                />

                                <div className="text-right mt-4 text-4xl font-extrabold font-heading">
                                    <span className={getScoreColor()}>{painScore}</span>
                                    <span className="text-xl text-[var(--color-text-muted)]">/10</span>
                                </div>
                            </div>

                            {/* Weekly Posture */}
                            <div className="pt-6 border-t border-[var(--color-border-glass)]">
                                <h4 className="font-semibold mb-3">Weekly Posture Score</h4>
                                <div className="w-full h-3 bg-[var(--color-border-glass)] rounded-full overflow-hidden mb-2">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: "78%" }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="h-full bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-secondary)] rounded-full"
                                    />
                                </div>
                                <p className="text-right text-sm text-[var(--color-text-muted)]">78% - Improving</p>
                            </div>
                        </div>

                        {/* AI Insights Card (Conditional) */}
                        <AnimatePresence>
                            {activeZone && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="glass-panel p-6 border-l-4 border-l-[var(--color-brand-secondary)] bg-[rgba(157,0,255,0.02)]"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-full bg-[rgba(157,0,255,0.1)] flex items-center justify-center text-2xl shrink-0">
                                            💡
                                        </div>
                                        <div>
                                            <h4 className="font-bold font-heading mb-2 text-lg">
                                                {AI_INSIGHTS[activeZone].insight}
                                            </h4>
                                            <p className="text-sm text-[var(--color-text-muted)] mb-3">
                                                {AI_INSIGHTS[activeZone].desc}
                                            </p>
                                            <p className="text-sm font-medium">
                                                Recommended: <span className="text-[var(--color-highlight)]">{AI_INSIGHTS[activeZone].rec}</span>
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                    </div>

                </div>
            </div>
        </section>
    );
}
