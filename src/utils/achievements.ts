import { PainEntry, SessionCompletion } from "@/types";

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string;
    earned: boolean;
}

export function computeStreak(painEntries: PainEntry[]): number {
    if (painEntries.length === 0) return 0;

    // Get unique dates (YYYY-MM-DD) sorted descending
    const uniqueDates = Array.from(
        new Set(painEntries.map(e => e.date.split("T")[0]))
    ).sort((a, b) => b.localeCompare(a));

    const today = new Date().toISOString().split("T")[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

    // Streak must include today or yesterday
    if (uniqueDates[0] !== today && uniqueDates[0] !== yesterday) return 0;

    let streak = 1;
    for (let i = 1; i < uniqueDates.length; i++) {
        const curr = new Date(uniqueDates[i - 1]);
        const prev = new Date(uniqueDates[i]);
        const diffDays = (curr.getTime() - prev.getTime()) / 86400000;

        if (diffDays === 1) {
            streak++;
        } else {
            break;
        }
    }

    return streak;
}

export function computePainReduction(painEntries: PainEntry[]): number {
    if (painEntries.length < 2) return 0;

    // Compare average of first 3 entries vs. last 3
    const sorted = [...painEntries].sort((a, b) => a.date.localeCompare(b.date));
    const firstN = sorted.slice(0, Math.min(3, sorted.length));
    const lastN = sorted.slice(-Math.min(3, sorted.length));

    const firstAvg = firstN.reduce((sum, e) => sum + e.painScore, 0) / firstN.length;
    const lastAvg = lastN.reduce((sum, e) => sum + e.painScore, 0) / lastN.length;

    if (firstAvg === 0) return 0;
    return Math.round(((firstAvg - lastAvg) / firstAvg) * 100);
}

export function getEarnedBadges(
    painEntries: PainEntry[],
    sessionCompletions: SessionCompletion[]
): Badge[] {
    const streak = computeStreak(painEntries);

    const badges: Badge[] = [
        {
            id: "first-log",
            name: "First Step",
            description: "Logged your first pain entry",
            icon: "🎯",
            earned: painEntries.length >= 1,
        },
        {
            id: "streak-3",
            name: "3-Day Warrior",
            description: "Maintained a 3-day logging streak",
            icon: "🔥",
            earned: streak >= 3,
        },
        {
            id: "streak-7",
            name: "Week Champion",
            description: "Maintained a 7-day logging streak",
            icon: "⚡",
            earned: streak >= 7,
        },
        {
            id: "sessions-5",
            name: "Motion Master",
            description: "Completed 5 mobility sessions",
            icon: "🏆",
            earned: sessionCompletions.length >= 5,
        },
        {
            id: "sessions-10",
            name: "Wellness Pro",
            description: "Completed 10 mobility sessions",
            icon: "💎",
            earned: sessionCompletions.length >= 10,
        },
        {
            id: "low-pain",
            name: "Pain Crusher",
            description: "Logged a pain score under 3",
            icon: "💪",
            earned: painEntries.some(e => e.painScore > 0 && e.painScore < 3),
        },
        {
            id: "first-session",
            name: "Active Start",
            description: "Completed your first session",
            icon: "✅",
            earned: sessionCompletions.length >= 1,
        },
    ];

    return badges;
}
