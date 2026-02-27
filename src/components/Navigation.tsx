"use client";

export function Navigation() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-[100] py-4 border-b border-[var(--color-border-glass)] bg-[rgba(10,10,12,0.7)] backdrop-blur-[20px]">
            <div className="container flex justify-between items-center">

                {/* Logo */}
                <div className="text-2xl font-extrabold font-heading flex items-center gap-2">
                    <span>🌿</span>
                    WorkWell<span className="gradient-text">+</span>
                </div>

                {/* Links */}
                <ul className="hidden md:flex gap-8">
                    <li>
                        <a href="#dashboard" className="text-sm font-medium text-[var(--color-text-muted)] hover:text-white transition-colors">
                            Intelligence
                        </a>
                    </li>
                    <li>
                        <a href="#mobility" className="text-sm font-medium text-[var(--color-text-muted)] hover:text-white transition-colors">
                            Mobility
                        </a>
                    </li>
                    <li>
                        <a href="#ergomatch" className="text-sm font-medium text-[var(--color-text-muted)] hover:text-white transition-colors">
                            ErgoMatch
                        </a>
                    </li>
                    <li>
                        <a href="#pricing" className="text-sm font-medium text-[var(--color-text-muted)] hover:text-white transition-colors">
                            Pricing
                        </a>
                    </li>
                </ul>

                {/* CTA */}
                <a href="#pricing" className="btn btn-primary text-sm px-6 py-2">
                    Start Trial
                </a>

            </div>
        </nav>
    );
}
