"use client";

import { useState } from "react";
import { PlayCircle, CheckCircle, Clock, Check, X, Play } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useAppContext, mockSessions } from "@/context/AppContext";
import { Session } from "@/types";
import { FadeIn, PageTransition } from "@/components/Transitions";

const categories = ["All", "Relief", "Mobility", "Strength", "Reset"];

export default function MobilityPage() {
    const { sessionCompletions, addSessionCompletion } = useAppContext();
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [activeVideo, setActiveVideo] = useState<Session | null>(null);

    const filteredSessions = selectedCategory === "All"
        ? mockSessions
        : mockSessions.filter((s: Session) => s.category === selectedCategory);

    const isCompletedLayout = (sessionId: string) => {
        return sessionCompletions.some(
            c => c.sessionId === sessionId && new Date(c.date).toDateString() === new Date().toDateString()
        );
    };

    const handleVideoClick = (session: Session) => {
        setActiveVideo(session);
    };

    const handleComplete = () => {
        if (activeVideo) {
            addSessionCompletion(activeVideo.id);
            setActiveVideo(null); // Close modal
        }
    };

    return (
        <AppShell>
            <PageTransition>
                <div className="max-w-6xl mx-auto py-4">

                    {/* Filter Navigation */}
                    <div className="flex overflow-x-auto pb-6 mb-4 hide-scrollbar">
                        <div className="flex gap-3 px-1 border-b border-[var(--color-border-subtle)] w-full">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-5 py-3 text-sm font-heading tracking-wide transition-all relative whitespace-nowrap ${selectedCategory === cat
                                        ? "text-white font-bold"
                                        : "text-[var(--color-text-muted)] hover:text-white"
                                        }`}
                                >
                                    {cat}
                                    {selectedCategory === cat && (
                                        <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-[var(--color-brand-primary)] shadow-[0_0_10px_var(--color-brand-primary)]"></div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Grid Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredSessions.map((session: Session, idx: number) => {
                            const completed = isCompletedLayout(session.id);

                            return (
                                <FadeIn key={session.id} delay={idx * 0.05} className="h-full flex">
                                    <div
                                        onClick={() => handleVideoClick(session)}
                                        className={`clean-card flex-col w-full group cursor-pointer border hover:-translate-y-1 transition-all duration-300 relative overflow-hidden ${completed
                                            ? "border-[var(--color-border-glow)] opacity-80"
                                            : "border-[var(--color-border-subtle)] hover:border-[var(--color-brand-secondary)] hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]"
                                            }`}
                                    >
                                        {/* Thumbnail Area */}
                                        <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-[#0f172a] to-[#020617]">
                                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors z-10">
                                                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                                                    <PlayCircle size={24} className="text-white drop-shadow-md" />
                                                </div>
                                            </div>

                                            {/* Top Overlay Badges */}
                                            <div className="absolute top-3 left-3 right-3 flex justify-between z-20">
                                                <span className="px-2 py-1 bg-black/60 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-widest rounded border border-white/10 flex items-center gap-1.5">
                                                    <Clock size={10} /> {session.durationMins}m
                                                </span>
                                                {completed && (
                                                    <span className="px-2 py-1 bg-[var(--color-brand-primary)] text-white text-[10px] uppercase font-bold tracking-widest rounded shadow-[0_0_10px_var(--color-brand-primary)] flex items-center gap-1">
                                                        <Check size={12} /> Synced
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Card Content Area */}
                                        <div className="p-5 flex flex-col flex-1 bg-[var(--color-bg-surface)]">
                                            <div className="text-[10px] uppercase tracking-wide text-[var(--color-brand-secondary)] font-mono mb-2">
                                                {session.category} Protocol
                                            </div>
                                            <h3 className="font-bold font-heading text-lg mb-2 text-white line-clamp-1">{session.title}</h3>
                                            <p className="text-[13px] text-[var(--color-text-muted)] line-clamp-2 leading-relaxed mb-4">
                                                Target Area: {session.targetArea} | Difficulty: {session.difficulty}
                                            </p>
                                        </div>
                                    </div>
                                </FadeIn>
                            );
                        })}
                    </div>
                </div>
            </PageTransition>

            {/* Immersive Video Modal Override */}
            {activeVideo && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center">
                    {/* Backdrop Blur */}
                    <div
                        className="absolute inset-0 bg-black/95 backdrop-blur-xl transition-all"
                        onClick={() => setActiveVideo(null)}
                    ></div>

                    {/* Modal Content container */}
                    <div className="relative w-full max-w-6xl h-full max-h-[90vh] flex flex-col items-center justify-center px-4 animate-in fade-in zoom-in-95 duration-300">

                        {/* The "Video" Layer */}
                        <div className="w-full aspect-video bg-[#050505] rounded-xl sm:rounded-2xl border border-white/10 overflow-hidden relative shadow-[0_0_50px_rgba(0,0,0,0.8)]">
                            {/* Simulated Video Feed background */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-brand-primary)]/5 via-transparent to-[var(--color-brand-secondary)]/10 animate-pulse"></div>

                            {/* Fake Player Gradients */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>

                            {/* Fake Center Play Button */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="w-20 h-20 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                                    <Play size={32} className="text-white/80 translate-x-1" />
                                </div>
                            </div>

                            {/* Top HUD */}
                            <div className="absolute top-0 inset-x-0 p-6 flex justify-between items-start">
                                <div>
                                    <h2 className="text-2xl md:text-3xl font-bold font-heading text-white drop-shadow-md tracking-wide">{activeVideo.title}</h2>
                                    <div className="text-[var(--color-text-muted)] mt-1 font-mono text-sm tracking-widest">{activeVideo.category} • {activeVideo.durationMins} Minutes</div>
                                </div>
                                <button
                                    onClick={() => setActiveVideo(null)}
                                    className="p-3 bg-black/40 hover:bg-white/10 backdrop-blur-md rounded-full text-white transition-colors border border-white/10"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Bottom Controls HUD */}
                            <div className="absolute bottom-0 inset-x-0 p-6 md:p-10 flex flex-col justify-end">
                                {/* Progress Bar */}
                                <div className="w-full h-1 bg-white/20 rounded-full mb-6 overflow-hidden">
                                    <div className="h-full bg-[var(--color-brand-primary)] w-1/3 shadow-[0_0_10px_var(--color-brand-primary)] rounded-full"></div>
                                </div>

                                <div className="flex justify-between items-center sm:items-end flex-wrap gap-6">
                                    <p className="text-sm md:text-base text-[var(--color-text-dim)] max-w-2xl leading-relaxed drop-shadow-md">
                                        Target: {activeVideo.targetArea}. Focus on steady breathing and precise form.
                                    </p>
                                    <button
                                        onClick={handleComplete}
                                        className="btn bg-[var(--color-brand-primary)] hover:bg-[#047857] text-white flex items-center gap-2 px-8 py-4 rounded-full font-bold shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:shadow-[0_0_40px_rgba(16,185,129,0.6)]"
                                    >
                                        <CheckCircle size={20} /> Mark as Synced
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AppShell>
    );
}
