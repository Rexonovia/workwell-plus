"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <header className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            <div className="container grid md:grid-cols-2 gap-16 items-center z-10">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-xl"
                >
                    <span className="inline-block px-4 py-2 bg-[rgba(0,240,255,0.1)] text-[#00f0ff] rounded-full text-sm font-semibold mb-6 uppercase tracking-wider">
                        The Future of Desk Wellness
                    </span>

                    <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight font-heading">
                        Make Your Ergonomic Hardware <span className="gradient-text">Truly Effective.</span>
                    </h1>

                    <p className="text-xl text-[var(--color-text-muted)] mb-10 leading-relaxed">
                        WorkWell+ is a preventive digital platform designed to eliminate chronic pain, build movement habits, and optimize your desk life.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mb-12">
                        <a href="#pricing" className="btn btn-primary px-8 py-4 text-lg">Join the Waitlist</a>
                        <a href="#dashboard" className="btn btn-secondary px-8 py-4 text-lg">See How It Works</a>
                    </div>

                    <div className="flex gap-12">
                        <div>
                            <span className="block text-4xl font-extrabold font-heading text-white">55%</span>
                            <span className="text-sm text-[var(--color-text-muted)]">Report Back Pain</span>
                        </div>
                        <div>
                            <span className="block text-4xl font-extrabold font-heading text-white">10h</span>
                            <span className="text-sm text-[var(--color-text-muted)]">Avg. Daily Sitting</span>
                        </div>
                    </div>
                </motion.div>

                {/* Right Visuals */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative w-full aspect-[4/3] flex justify-center items-center"
                >
                    {/* Glow Orbs */}
                    <div className="absolute w-[300px] h-[300px] bg-[var(--color-brand-primary)] rounded-full blur-[80px] opacity-60 -top-12 -right-12 -z-10" />
                    <div className="absolute w-[250px] h-[250px] bg-[var(--color-brand-secondary)] rounded-full blur-[80px] opacity-60 -bottom-12 -left-12 -z-10" />

                    {/* Hero Image */}
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                        className="w-full h-full relative z-20"
                    >
                        <Image
                            src="/hero_image.png"
                            alt="WorkWell+ App Interface visualization"
                            fill
                            className="object-cover rounded-[var(--radius-lg)] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-[var(--color-border-glass)]"
                            priority
                        />
                    </motion.div>
                </motion.div>

            </div>
        </header>
    );
}
