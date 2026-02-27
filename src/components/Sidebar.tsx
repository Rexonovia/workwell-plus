"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Activity,
    Target,
    BarChart3,
    Cpu,
    CreditCard,
    User,
    Menu,
    X
} from "lucide-react";
import { useState } from "react";

const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/mobility", label: "Mobility", icon: Activity },
    { href: "/tracking", label: "Tracking", icon: Target },
    { href: "/insights", label: "Insights", icon: BarChart3 },
    { href: "/ergomatch", label: "ErgoMatch", icon: Cpu },
    { href: "/subscription", label: "Plans", icon: CreditCard },
    { href: "/profile", label: "Profile", icon: User },
];

export function Sidebar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex flex-col fixed left-0 top-0 bottom-0 w-[240px] bg-[var(--color-bg-surface)] backdrop-blur-xl border-r border-[var(--color-border-subtle)] z-40">
                {/* Logo */}
                <div className="p-6 border-b border-[var(--color-border-subtle)]">
                    <Link href="/" className="text-2xl font-bold font-heading text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-secondary)]">
                        WorkWell+
                    </Link>
                    <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-widest mt-1">Preventive Wellness</p>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 relative overflow-hidden ${isActive
                                        ? "text-white bg-gradient-to-r from-[var(--color-brand-primary-light)] to-transparent border border-[var(--color-border-glow)]"
                                        : "text-[var(--color-text-muted)] hover:bg-[var(--color-bg-surface-elevated)] hover:text-[var(--color-text-main)]"
                                    }`}
                            >
                                {isActive && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--color-brand-primary)] rounded-r-full shadow-[0_0_10px_var(--color-brand-primary)]"></div>
                                )}
                                <item.icon size={18} strokeWidth={isActive ? 2.5 : 2} className={isActive ? "text-[var(--color-brand-primary)] drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" : ""} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer */}
                <div className="p-4 border-t border-[var(--color-border-subtle)]">
                    <div className="text-xs font-mono text-[var(--color-text-dim)] flex items-center justify-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[var(--color-brand-primary)] shadow-[0_0_8px_var(--color-brand-primary)]"></span>
                        System Online
                    </div>
                </div>
            </aside>

            {/* Mobile Bottom Tab Bar */}
            <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-[var(--color-bg-surface)] backdrop-blur-xl border-t border-[var(--color-border-subtle)] z-40 safe-area-pb">
                <div className="flex justify-around items-center py-2 px-2">
                    {navItems.slice(0, 5).map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex flex-col items-center gap-1 px-3 py-2 text-[10px] font-medium transition-all rounded-lg ${isActive
                                        ? "text-[var(--color-brand-primary)] bg-[var(--color-brand-primary-light)] shadow-[inset_0_0_10px_rgba(16,185,129,0.1)] border border-[var(--color-border-glow)]"
                                        : "text-[var(--color-text-muted)]"
                                    }`}
                            >
                                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} className={isActive ? "drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" : ""} />
                                {item.label}
                            </Link>
                        );
                    })}
                    {/* More menu for mobile */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-[10px] font-medium text-[var(--color-text-muted)]"
                    >
                        <Menu size={20} strokeWidth={2} />
                        More
                    </button>
                </div>
            </nav>

            {/* Mobile More Drawer */}
            {mobileOpen && (
                <div className="lg:hidden fixed inset-0 z-50 flex items-end">
                    <div className="absolute inset-0 bg-[#020617]/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
                    <div className="relative w-full bg-[var(--color-bg-surface)] border-t border-[var(--color-border-subtle)] backdrop-blur-2xl rounded-t-3xl p-6 pb-safe-10">
                        <div className="w-12 h-1.5 bg-[var(--color-text-dim)] rounded-full mx-auto mb-6"></div>
                        <div className="flex justify-between items-center mb-6">
                            <span className="font-bold font-heading text-xl text-transparent bg-clip-text bg-gradient-to-r from-white to-[var(--color-text-muted)]">Menu</span>
                            <button onClick={() => setMobileOpen(false)} className="p-2 rounded-full bg-[var(--color-bg-surface-elevated)] text-[var(--color-text-muted)]">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {navItems.slice(5).map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className={`flex items-center gap-4 px-5 py-4 rounded-xl text-base font-medium transition-all ${isActive
                                                ? "bg-[var(--color-brand-primary-light)] text-[var(--color-brand-primary)] border border-[var(--color-border-glow)]"
                                                : "text-[var(--color-text-muted)] bg-[var(--color-bg-surface-elevated)]"
                                            }`}
                                    >
                                        <item.icon size={20} className={isActive ? "drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" : ""} />
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
