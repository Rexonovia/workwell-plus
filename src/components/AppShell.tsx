"use client";

import { useAppContext } from "@/context/AppContext";
import { Sidebar } from "./Sidebar";
import { usePathname } from "next/navigation";

export function AppShell({ children }: { children: React.ReactNode }) {
    const { user } = useAppContext();
    const pathname = usePathname();

    return (
        <div className="min-h-screen text-[var(--color-text-main)] overflow-x-hidden">
            <Sidebar />

            {/* Main content area */}
            <div className="lg:pl-[240px] pb-24 lg:pb-0 relative">

                {/* Top Header Bar */}
                <header className="sticky top-0 z-30 bg-gradient-to-b from-[var(--color-bg-base)] via-[var(--color-bg-base)] to-transparent pt-4 pb-6 px-6 lg:px-10">
                    <div className="flex justify-between items-center bg-[var(--color-bg-surface)] backdrop-blur-md border border-[var(--color-border-subtle)] rounded-2xl px-6 py-3 shadow-lg">

                        {/* Mobile Logo */}
                        <div className="lg:hidden font-bold font-heading text-lg text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-secondary)]">
                            WorkWell+
                        </div>

                        {/* Page Title - visible on desktop */}
                        <div className="hidden lg:flex items-center gap-3">
                            <h2 className="font-heading font-bold text-xl tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white to-[var(--color-text-muted)]">
                                {pathname === "/dashboard" ? "Command Center" :
                                    pathname === "/mobility" ? "Mobility Vault" :
                                        pathname === "/tracking" ? "Pain Telemetry" :
                                            pathname === "/insights" ? "Predictive Insights" :
                                                pathname === "/ergomatch" ? "ErgoMatch™ Engine" :
                                                    pathname === "/subscription" ? "Platform Access" :
                                                        pathname === "/profile" ? "User Profile" : ""}
                            </h2>
                        </div>

                        {/* User Info */}
                        {user && (
                            <div className="flex items-center gap-4">
                                <div className="hidden sm:flex flex-col items-end">
                                    <span className="text-sm font-bold text-white tracking-wide">Hi, {user.name}</span>
                                    <span className="text-[10px] text-[var(--color-brand-primary)] font-mono uppercase tracking-widest">{user.planType || "Free"} Access</span>
                                </div>
                                <div className="relative">
                                    <div className="absolute inset-0 bg-[var(--color-brand-primary)] rounded-full blur-md opacity-40"></div>
                                    <div className="w-10 h-10 rounded-full bg-[var(--color-bg-surface-elevated)] border border-[var(--color-brand-primary)] text-white flex items-center justify-center font-bold font-heading text-base relative z-10">
                                        {user.name?.charAt(0) || "U"}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </header>

                {/* Page Content */}
                <main className="px-6 lg:px-10 pb-8 mt-2 relative z-10">
                    {children}
                </main>
            </div>
        </div>
    );
}
