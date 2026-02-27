"use client";

import { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import { AppShell } from "@/components/AppShell";
import { useRouter } from "next/navigation";
import { getEarnedBadges, computeStreak } from "@/utils/achievements";
import { Settings, Trash2, Shield, Activity, Save } from "lucide-react";
import { PageTransition, FadeIn } from "@/components/Transitions";

export default function ProfilePage() {
    const router = useRouter();
    const { user, painEntries, sessionCompletions, updateUser, clearData } = useAppContext();
    const [isEditing, setIsEditing] = useState(false);
    const [showConfirmClear, setShowConfirmClear] = useState(false);

    const [editData, setEditData] = useState({
        name: user?.name || "",
        occupationType: user?.occupationType || "",
        sittingHours: user?.sittingHours || 8,
    });

    const badges = getEarnedBadges(painEntries, sessionCompletions);
    const streak = computeStreak(painEntries);
    const earnedBadges = badges.filter(b => b.earned);

    const handleSave = () => {
        updateUser(editData);
        setIsEditing(false);
    };

    const handleClearData = () => {
        clearData();
        router.push("/");
    };

    if (!user) {
        return (
            <AppShell>
                <div className="min-h-screen flex items-center justify-center p-4">
                    <div className="clean-card p-12 text-center max-w-md border-[var(--color-border-glow)] shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                        <Activity size={48} className="text-[var(--color-brand-primary)] mb-6 mx-auto animate-pulse" />
                        <h2 className="text-2xl font-heading font-bold mb-4 text-white">System Uninitialized</h2>
                        <p className="text-[var(--color-text-muted)] mb-8">Execute the initialization sequence to generate your user profile matrix.</p>
                        <button onClick={() => router.push("/onboarding")} className="btn btn-primary shadow-[0_0_15px_rgba(16,185,129,0.4)]">Initialize Setup</button>
                    </div>
                </div>
            </AppShell>
        );
    }

    return (
        <AppShell>
            <PageTransition>
                <div className="max-w-4xl mx-auto space-y-6">

                    {/* Profile Header */}
                    <FadeIn>
                        <div className="clean-card p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group">
                            <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-gradient-to-br from-[var(--color-brand-secondary)] to-transparent rounded-full blur-[100px] opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity"></div>

                            <div className="relative">
                                <div className="absolute inset-0 bg-[var(--color-brand-primary)] rounded-full blur-md opacity-30"></div>
                                <div className="w-24 h-24 rounded-full bg-[var(--color-bg-base)] border-[3px] border-[var(--color-brand-primary)] text-white flex items-center justify-center font-bold text-4xl font-heading shadow-[0_0_30px_rgba(16,185,129,0.3)] relative z-10">
                                    {user.name?.charAt(0) || "U"}
                                </div>
                            </div>

                            <div className="flex-1 text-center md:text-left z-10">
                                <h1 className="text-3xl font-bold font-heading mb-1 text-white">{user.name}</h1>
                                <p className="text-[var(--color-brand-secondary)] font-mono text-sm tracking-widest uppercase">{user.occupationType || "Desk Worker"}</p>
                                <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
                                    <span className="px-3 py-1 bg-[var(--color-bg-base)] border border-[var(--color-brand-primary)] text-[var(--color-brand-primary)] text-xs font-bold rounded-lg shadow-[inset_0_0_10px_rgba(16,185,129,0.2)]">
                                        {user.planType || "Base"} Protocol
                                    </span>
                                    <span className="px-3 py-1 bg-orange-500/10 border border-orange-500/50 text-orange-400 text-xs font-bold rounded-lg flex items-center gap-1 shadow-[inset_0_0_10px_rgba(249,115,22,0.1)]">
                                        🔥 {streak} Day Streak
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="btn btn-secondary text-sm flex items-center gap-2 z-10 bg-[var(--color-bg-base)]"
                            >
                                <Settings size={14} className={isEditing ? "animate-spin" : ""} /> {isEditing ? "Abort Update" : "Configure Access"}
                            </button>
                        </div>
                    </FadeIn>

                    {/* Edit Form */}
                    {isEditing && (
                        <FadeIn delay={0.1}>
                            <div className="clean-card p-6 space-y-6 border-[var(--color-brand-secondary)] shadow-[0_0_20px_rgba(6,182,212,0.1)]">
                                <h3 className="font-bold font-heading text-white flex items-center gap-2">
                                    <Settings size={18} className="text-[var(--color-brand-secondary)]" /> System Configuration
                                </h3>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-mono uppercase tracking-wider text-[var(--color-text-dim)] mb-2">Identifier</label>
                                        <input
                                            type="text"
                                            value={editData.name}
                                            onChange={e => setEditData({ ...editData, name: e.target.value })}
                                            className="w-full p-3 bg-[var(--color-bg-base)] text-white border border-[var(--color-border-subtle)] rounded-lg focus:outline-none focus:border-[var(--color-brand-secondary)] focus:ring-1 focus:ring-[var(--color-brand-secondary)] transition-all font-medium"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-mono uppercase tracking-wider text-[var(--color-text-dim)] mb-2">Occupational Designation</label>
                                        <input
                                            type="text"
                                            value={editData.occupationType}
                                            onChange={e => setEditData({ ...editData, occupationType: e.target.value })}
                                            className="w-full p-3 bg-[var(--color-bg-base)] text-white border border-[var(--color-border-subtle)] rounded-lg focus:outline-none focus:border-[var(--color-brand-secondary)] focus:ring-1 focus:ring-[var(--color-brand-secondary)] transition-all font-medium"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="flex justify-between text-xs font-mono uppercase tracking-wider text-[var(--color-text-dim)] mb-4">
                                            <span>Active Duration Logs</span>
                                            <span className="text-[var(--color-brand-secondary)] font-bold">{editData.sittingHours}h/cycle</span>
                                        </label>
                                        <input
                                            type="range" min="1" max="16"
                                            value={editData.sittingHours}
                                            onChange={e => setEditData({ ...editData, sittingHours: parseInt(e.target.value) })}
                                            className="w-full h-1.5 rounded-lg appearance-none bg-[var(--color-bg-base)] outline-none border border-[var(--color-border-subtle)]"
                                            style={{
                                                background: `linear-gradient(to right, var(--color-brand-secondary) 0%, var(--color-brand-secondary) ${(editData.sittingHours / 16) * 100}%, var(--color-bg-base) ${(editData.sittingHours / 16) * 100}%)`
                                            }}
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-end pt-2">
                                    <button onClick={handleSave} className="btn bg-[var(--color-brand-secondary)] hover:bg-[#0891b2] text-white flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                                        <Save size={16} /> Sync Matrix
                                    </button>
                                </div>
                            </div>
                        </FadeIn>
                    )}

                    {/* Stats */}
                    <FadeIn delay={0.2}>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="clean-card p-6 flex flex-col items-center text-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-8 h-8 bg-[var(--color-bg-base)] rotate-45 translate-x-4 -translate-y-4 border-b border-l border-[var(--color-border-subtle)]"></div>
                                <div className="text-3xl font-bold font-heading text-[var(--color-brand-primary)] drop-shadow-[0_0_8px_var(--color-brand-primary)] mb-2">{painEntries.length}</div>
                                <div className="text-xs text-[var(--color-text-muted)] font-mono uppercase tracking-widest">Telemetry Logs</div>
                            </div>
                            <div className="clean-card p-6 flex flex-col items-center text-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-8 h-8 bg-[var(--color-bg-base)] rotate-45 translate-x-4 -translate-y-4 border-b border-l border-[var(--color-border-subtle)]"></div>
                                <div className="text-3xl font-bold font-heading text-[var(--color-brand-secondary)] drop-shadow-[0_0_8px_var(--color-brand-secondary)] mb-2">{sessionCompletions.length}</div>
                                <div className="text-xs text-[var(--color-text-muted)] font-mono uppercase tracking-widest">Sessions Executed</div>
                            </div>
                            <div className="clean-card p-6 flex flex-col items-center text-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-8 h-8 bg-[var(--color-bg-base)] rotate-45 translate-x-4 -translate-y-4 border-b border-l border-[var(--color-border-subtle)]"></div>
                                <div className="text-3xl font-bold font-heading text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.8)] mb-2">{streak}</div>
                                <div className="text-xs text-[var(--color-text-muted)] font-mono uppercase tracking-widest">Day Streak</div>
                            </div>
                            <div className="clean-card p-6 flex flex-col items-center text-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-8 h-8 bg-[var(--color-bg-base)] rotate-45 translate-x-4 -translate-y-4 border-b border-l border-[var(--color-border-subtle)]"></div>
                                <div className="text-3xl font-bold font-heading text-[var(--color-brand-primary)] drop-shadow-[0_0_8px_var(--color-brand-primary)] mb-2">{earnedBadges.length}</div>
                                <div className="text-xs text-[var(--color-text-muted)] font-mono uppercase tracking-widest">Badges Secured</div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Hardware Array */}
                    {user.equipmentOwned && user.equipmentOwned.length > 0 && (
                        <FadeIn delay={0.3}>
                            <div className="clean-card p-6 border-t-[3px] border-t-[var(--color-brand-secondary)]">
                                <h3 className="font-bold font-heading text-white mb-6 flex items-center gap-2">
                                    <Shield size={18} className="text-[var(--color-brand-secondary)]" /> Hardware Array Matrix
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {user.equipmentOwned.map(eq => (
                                        <span key={eq} className="px-4 py-2 bg-[var(--color-bg-base)] border border-[var(--color-border-subtle)] text-[var(--color-text-muted)] text-sm rounded-lg font-mono flex items-center gap-2 shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-secondary)]"></span> {eq}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    )}

                    {/* Badges Database */}
                    <FadeIn delay={0.4}>
                        <div className="clean-card p-6">
                            <h3 className="font-bold font-heading text-white mb-6 flex items-center gap-2">
                                Achievement Database
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {badges.map(badge => (
                                    <div key={badge.id} className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${badge.earned
                                            ? "bg-[unset] border-[var(--color-border-glow)] shadow-[inset_0_0_20px_rgba(16,185,129,0.05),0_0_10px_rgba(16,185,129,0.1)] relative overflow-hidden"
                                            : "bg-[var(--color-bg-base)] border-[var(--color-border-subtle)] opacity-60"
                                        }`}>
                                        {badge.earned && <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--color-brand-primary)] blur-[40px] opacity-20"></div>}
                                        <div className={`text-2xl mt-1 shrink-0 ${badge.earned ? "drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]" : "grayscale"}`}>{badge.icon}</div>
                                        <div>
                                            <div className={`text-sm font-bold font-heading mb-1 ${badge.earned ? "text-white" : "text-[var(--color-text-dim)]"}`}>{badge.name}</div>
                                            <div className="text-[10px] text-[var(--color-text-muted)] leading-relaxed">{badge.description}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </FadeIn>

                    {/* Danger Zone */}
                    <FadeIn delay={0.5}>
                        <div className="clean-card p-6 border border-[var(--color-accent-danger)]/50 bg-[#450a0a]/10 relative overflow-hidden">
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[var(--color-accent-danger)] to-transparent opacity-50"></div>
                            <h3 className="font-bold font-heading text-[var(--color-accent-danger)] mb-2 flex items-center gap-2">
                                <Trash2 size={18} /> Deep Clean Sequence
                            </h3>
                            <p className="text-sm text-[var(--color-text-muted)] mb-6 max-w-xl">
                                Executing this protocol will permanently wipe all telemetry logs, hardware array data, and session achievements from the local matrix.
                            </p>
                            {!showConfirmClear ? (
                                <button
                                    onClick={() => setShowConfirmClear(true)}
                                    className="px-6 py-2.5 rounded-lg text-sm font-bold text-[var(--color-accent-danger)] border border-[var(--color-accent-danger)] hover:bg-[var(--color-accent-danger)] hover:text-white transition-all shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                                >
                                    Initiate Complete Wipe
                                </button>
                            ) : (
                                <div className="flex gap-4 p-4 bg-[var(--color-bg-base)] border border-[var(--color-accent-danger)]/30 rounded-xl max-w-md">
                                    <button onClick={handleClearData} className="px-6 py-2 rounded-lg text-sm font-bold bg-[var(--color-accent-danger)] text-white hover:bg-red-600 shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                                        Confirm
                                    </button>
                                    <button onClick={() => setShowConfirmClear(false)} className="px-6 py-2 rounded-lg text-sm font-bold text-white bg-[var(--color-bg-surface-elevated)] border border-[var(--color-border-subtle)] hover:border-[var(--color-text-dim)]">
                                        Abort
                                    </button>
                                </div>
                            )}
                        </div>
                    </FadeIn>

                </div>
            </PageTransition>
        </AppShell>
    );
}
