"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { PageTransition, FadeIn } from "@/components/Transitions";
import { User, Activity, MonitorSmartphone, CheckCircle2 } from "lucide-react";

const painAreasConfig = [
    { id: "neck", label: "Neck", x: 50, y: 15 },
    { id: "shoulders", label: "Shoulders", x: 50, y: 25 },
    { id: "upperBack", label: "Upper Back", x: 50, y: 35 },
    { id: "lowerBack", label: "Lower Back", x: 50, y: 55 },
    { id: "wrists", label: "Wrists", x: 20, y: 45 },
    { id: "hips", label: "Hips", x: 50, y: 65 },
];

const equipmentConfig = [
    "Basic Office Chair", "Ergonomic Chair", "Fixed Desk", "Standing Desk",
    "Laptop Only", "External Monitor", "Monitor Riser", "Footrest"
];

export default function Onboarding() {
    const router = useRouter();
    const { updateUser, addPainEntry } = useAppContext();
    const [step, setStep] = useState(1);

    // Step 1: Basic Info
    const [name, setName] = useState("");
    const [ageRange, setAgeRange] = useState("25-34");
    const [occupationType, setOccupationType] = useState("");

    // Step 2: Pain Baseline
    const [sittingHours, setSittingHours] = useState(8);
    const [selectedPainAreas, setSelectedPainAreas] = useState<string[]>([]);
    const [painIntensity, setPainIntensity] = useState(5);

    // Step 3: Equipment
    const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);

    const togglePainArea = (area: string) => {
        if (selectedPainAreas.includes(area)) {
            setSelectedPainAreas(selectedPainAreas.filter(a => a !== area));
        } else {
            setSelectedPainAreas([...selectedPainAreas, area]);
        }
    };

    const toggleEquipment = (eq: string) => {
        if (selectedEquipment.includes(eq)) {
            setSelectedEquipment(selectedEquipment.filter(e => e !== eq));
        } else {
            setSelectedEquipment([...selectedEquipment, eq]);
        }
    };

    const handleComplete = () => {
        // 1. Save User Profile
        updateUser({
            name,
            ageRange,
            occupationType,
            sittingHours,
            equipmentOwned: selectedEquipment,
        });

        // 2. Create initial pain baseline logs
        selectedPainAreas.forEach(area => {
            addPainEntry({
                bodyArea: area as any,
                painScore: painIntensity,
                trigger: "Initial Baseline",
            });
        });

        // 3. Redirect to dashboard
        router.push("/dashboard");
    };

    return (
        <div className="min-h-screen bg-[var(--color-bg-base)] flex items-center justify-center p-4 relative overflow-hidden">
            {/* Dark background ambient glow */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--color-brand-primary)] opacity-5 blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--color-brand-secondary)] opacity-5 blur-[120px] pointer-events-none"></div>

            <PageTransition className="w-full max-w-xl relative z-10">
                <div className="clean-card p-8 md:p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-elevated)] backdrop-blur-2xl relative overflow-hidden">

                    {/* Header line glow */}
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-secondary)] shadow-[0_0_15px_var(--color-brand-primary)]"></div>

                    {/* Progress Bar */}
                    <div className="flex gap-2 mb-10 h-1.5 w-full">
                        <div className={`flex-1 rounded-full transition-all duration-300 ${step >= 1 ? "bg-[var(--color-brand-primary)] shadow-[0_0_8px_var(--color-brand-primary)]" : "bg-[var(--color-bg-base)]"}`}></div>
                        <div className={`flex-1 rounded-full transition-all duration-300 ${step >= 2 ? "bg-[var(--color-brand-primary)] shadow-[0_0_8px_var(--color-brand-primary)]" : "bg-[var(--color-bg-base)]"}`}></div>
                        <div className={`flex-1 rounded-full transition-all duration-300 ${step >= 3 ? "bg-[var(--color-brand-primary)] shadow-[0_0_8px_var(--color-brand-primary)]" : "bg-[var(--color-bg-base)]"}`}></div>
                    </div>

                    {/* Step 1: Identifier Profile */}
                    {step === 1 && (
                        <FadeIn>
                            <div className="flex items-center gap-3 mb-6">
                                <User className="text-[var(--color-brand-primary)]" size={24} />
                                <h1 className="text-2xl font-bold font-heading text-white">Initialize Identifier</h1>
                            </div>
                            <p className="text-[var(--color-text-muted)] mb-8 text-sm leading-relaxed">Let's configure your profile matrix for optimal telemetry tracking.</p>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs font-mono uppercase tracking-widest text-[var(--color-text-dim)] mb-2">Primary Identifier (Name)</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                        className="w-full p-4 bg-[var(--color-bg-base)] border border-[var(--color-border-subtle)] rounded-xl focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] text-white transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
                                        placeholder="e.g. Alex"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-mono uppercase tracking-widest text-[var(--color-text-dim)] mb-2">Age Range</label>
                                        <select
                                            value={ageRange}
                                            onChange={e => setAgeRange(e.target.value)}
                                            className="w-full p-4 bg-[var(--color-bg-base)] border border-[var(--color-border-subtle)] rounded-xl focus:outline-none focus:border-[var(--color-brand-primary)] text-white transition-all appearance-none cursor-pointer"
                                        >
                                            <option>18-24</option>
                                            <option>25-34</option>
                                            <option>35-44</option>
                                            <option>45-54</option>
                                            <option>55+</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-mono uppercase tracking-widest text-[var(--color-text-dim)] mb-2">Occupation Array</label>
                                        <input
                                            type="text"
                                            value={occupationType}
                                            onChange={e => setOccupationType(e.target.value)}
                                            className="w-full p-4 bg-[var(--color-bg-base)] border border-[var(--color-border-subtle)] rounded-xl focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] text-white transition-all"
                                            placeholder="e.g. Engineer"
                                        />
                                    </div>
                                </div>
                                <button
                                    onClick={() => setStep(2)}
                                    disabled={!name || !occupationType}
                                    className="btn btn-primary w-full mt-4 disabled:opacity-50 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                                >
                                    Proceed to Baseline
                                </button>
                            </div>
                        </FadeIn>
                    )}

                    {/* Step 2: Baseline Telemetry */}
                    {step === 2 && (
                        <FadeIn>
                            <div className="flex items-center gap-3 mb-6">
                                <Activity className="text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.5)]" size={24} />
                                <h1 className="text-2xl font-bold font-heading text-white">Baseline Telemetry</h1>
                            </div>
                            <p className="text-[var(--color-text-muted)] mb-8 text-sm leading-relaxed">Define your current musculoskeletal status.</p>

                            <div className="space-y-6">
                                <div>
                                    <label className="flex justify-between text-xs font-mono uppercase tracking-widest text-[var(--color-text-dim)] mb-4">
                                        <span>Daily Active Duration</span>
                                        <span className="text-[var(--color-brand-primary)] font-bold drop-shadow-[0_0_5px_var(--color-brand-primary)]">{sittingHours}h/cycle</span>
                                    </label>
                                    <input
                                        type="range" min="1" max="16"
                                        value={sittingHours}
                                        onChange={e => setSittingHours(parseInt(e.target.value))}
                                        className="w-full h-1.5 rounded-lg appearance-none bg-[var(--color-bg-base)] outline-none cursor-pointer"
                                        style={{
                                            background: `linear-gradient(to right, var(--color-brand-primary) 0%, var(--color-brand-primary) ${(sittingHours / 16) * 100}%, var(--color-bg-base) ${(sittingHours / 16) * 100}%)`
                                        }}
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-mono uppercase tracking-widest text-[var(--color-text-dim)] mb-4">Select Pain Vectors</label>
                                    <div className="flex flex-wrap gap-2">
                                        {painAreasConfig.map(area => (
                                            <button
                                                key={area.id}
                                                onClick={() => togglePainArea(area.label)}
                                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedPainAreas.includes(area.label)
                                                    ? "bg-[unset] border-orange-500/50 text-orange-400 shadow-[inset_0_0_15px_rgba(249,115,22,0.1),0_0_10px_rgba(249,115,22,0.2)] border"
                                                    : "bg-[var(--color-bg-base)] border border-[var(--color-border-subtle)] text-[var(--color-text-muted)] hover:border-[var(--color-text-dim)]"
                                                    }`}
                                            >
                                                {area.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {selectedPainAreas.length > 0 && (
                                    <FadeIn>
                                        <label className="flex justify-between text-xs font-mono uppercase tracking-widest text-[var(--color-text-dim)] mb-4 mt-8">
                                            <span>Base Intensity Scale</span>
                                            <span className="text-orange-400 font-bold drop-shadow-[0_0_5px_rgba(251,146,60,0.5)]">{painIntensity}/10</span>
                                        </label>
                                        <input
                                            type="range" min="1" max="10"
                                            value={painIntensity}
                                            onChange={e => setPainIntensity(parseInt(e.target.value))}
                                            className="w-full h-1.5 rounded-lg appearance-none bg-[var(--color-bg-base)] outline-none"
                                            style={{
                                                background: `linear-gradient(to right, var(--color-brand-primary), var(--color-accent-warning), var(--color-accent-danger))`
                                            }}
                                        />
                                    </FadeIn>
                                )}

                                <div className="flex gap-4 mt-8">
                                    <button onClick={() => setStep(1)} className="btn btn-secondary w-1/3 bg-[var(--color-bg-base)]">Back</button>
                                    <button
                                        onClick={() => setStep(3)}
                                        className="btn btn-primary w-2/3 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                                    >
                                        Next Phase
                                    </button>
                                </div>
                            </div>
                        </FadeIn>
                    )}

                    {/* Step 3: Equipment */}
                    {step === 3 && (
                        <FadeIn>
                            <div className="flex items-center gap-3 mb-6">
                                <MonitorSmartphone className="text-[var(--color-brand-secondary)] drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" size={24} />
                                <h1 className="text-2xl font-bold font-heading text-white">Hardware Array Matrix</h1>
                            </div>
                            <p className="text-[var(--color-text-muted)] mb-8 text-sm leading-relaxed">Select your current environmental configuration.</p>

                            <div className="grid grid-cols-2 gap-3 mb-8">
                                {equipmentConfig.map(eq => (
                                    <button
                                        key={eq}
                                        onClick={() => toggleEquipment(eq)}
                                        className={`p-3 text-sm rounded-xl border text-left flex items-center justify-between transition-all ${selectedEquipment.includes(eq)
                                            ? "bg-[unset] border-[var(--color-border-glow)] shadow-[inset_0_0_15px_rgba(16,185,129,0.1),0_0_10px_rgba(16,185,129,0.2)] text-white"
                                            : "bg-[var(--color-bg-base)] border-[var(--color-border-subtle)] text-[var(--color-text-muted)] hover:border-[var(--color-text-dim)]"
                                            }`}
                                    >
                                        {eq}
                                        {selectedEquipment.includes(eq) && <CheckCircle2 size={16} className="text-[var(--color-brand-primary)] drop-shadow-[0_0_5px_var(--color-brand-primary)]" />}
                                    </button>
                                ))}
                            </div>

                            <div className="flex gap-4">
                                <button onClick={() => setStep(2)} className="btn btn-secondary w-1/3 bg-[var(--color-bg-base)]">Back</button>
                                <button
                                    onClick={handleComplete}
                                    className="btn btn-primary w-2/3 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                                >
                                    Complete Initialization
                                </button>
                            </div>
                        </FadeIn>
                    )}

                </div>
            </PageTransition>
        </div>
    );
}
