"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { User, PainEntry, Session, SessionCompletion } from "@/types";

interface AppContextType {
    user: User | null;
    painEntries: PainEntry[];
    sessionCompletions: SessionCompletion[];

    updateUser: (data: Partial<User>) => void;
    addPainEntry: (entry: Omit<PainEntry, "id" | "userId" | "date">) => void;
    addSessionCompletion: (sessionId: string) => void;
    clearData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const mockSessions: Session[] = [
    { id: "s-1", title: "Neck Reset", category: "Relief", durationMins: 5, difficulty: "Beginner", targetArea: "Neck", videoUrl: "https://www.youtube.com/embed/5UjE3Gla4x0" },
    { id: "s-2", title: "Lower Back Restoration", category: "Mobility", durationMins: 12, difficulty: "Intermediate", targetArea: "Lower Back", videoUrl: "https://www.youtube.com/embed/XE_BOSjoN00" },
    { id: "s-3", title: "Sciatica Support Flow", category: "Relief", durationMins: 15, difficulty: "Advanced", targetArea: "Legs", videoUrl: "https://www.youtube.com/embed/2qZ517Rw7ME" },
    { id: "s-4", title: "Wrist & Forearm Release", category: "Mobility", durationMins: 7, difficulty: "Beginner", targetArea: "Wrists", videoUrl: "https://www.youtube.com/embed/5UjE3Gla4x0" },
    { id: "s-5", title: "Shoulder Blade Opener", category: "Strength", durationMins: 10, difficulty: "Intermediate", targetArea: "Shoulders", videoUrl: "https://www.youtube.com/embed/XE_BOSjoN00" },
    { id: "s-6", title: "Full Spine Reset", category: "Reset", durationMins: 15, difficulty: "Intermediate", targetArea: "Upper Back", videoUrl: "https://www.youtube.com/embed/2qZ517Rw7ME" },
    { id: "s-7", title: "Morning Desk Warm-Up", category: "Mobility", durationMins: 5, difficulty: "Beginner", targetArea: "Neck", videoUrl: "https://www.youtube.com/embed/5UjE3Gla4x0" },
    { id: "s-8", title: "Hip Flexor Rescue", category: "Relief", durationMins: 10, difficulty: "Intermediate", targetArea: "Legs", videoUrl: "https://www.youtube.com/embed/XE_BOSjoN00" },
    { id: "s-9", title: "Upper Back Strength Circuit", category: "Strength", durationMins: 12, difficulty: "Advanced", targetArea: "Upper Back", videoUrl: "https://www.youtube.com/embed/2qZ517Rw7ME" },
    { id: "s-10", title: "End-of-Day Wind Down", category: "Reset", durationMins: 8, difficulty: "Beginner", targetArea: "Lower Back", videoUrl: "https://www.youtube.com/embed/5UjE3Gla4x0" },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [painEntries, setPainEntries] = useState<PainEntry[]>([]);
    const [sessionCompletions, setSessionCompletions] = useState<SessionCompletion[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Restore state from localStorage
    useEffect(() => {
        try {
            const storedUser = localStorage.getItem("workwell_user");
            const storedPain = localStorage.getItem("workwell_pain");
            const storedSessions = localStorage.getItem("workwell_sessions");

            if (storedUser) setUser(JSON.parse(storedUser));
            if (storedPain) setPainEntries(JSON.parse(storedPain));
            if (storedSessions) setSessionCompletions(JSON.parse(storedSessions));
        } catch (e) {
            console.warn("Could not parse local storage data:", e);
        }
        setIsLoaded(true);
    }, []);

    // Save to LocalStorage whenever state changes
    useEffect(() => {
        if (isLoaded) {
            if (user) localStorage.setItem("workwell_user", JSON.stringify(user));
            localStorage.setItem("workwell_pain", JSON.stringify(painEntries));
            localStorage.setItem("workwell_sessions", JSON.stringify(sessionCompletions));
        }
    }, [user, painEntries, sessionCompletions, isLoaded]);

    const updateUser = (data: Partial<User>) => {
        setUser(prev => {
            const newUser = prev ? { ...prev, ...data } : { id: `u-${Date.now()}`, signupDate: new Date().toISOString(), ...data } as User;
            return newUser;
        });
    };

    const addPainEntry = (entry: Omit<PainEntry, "id" | "userId" | "date">) => {
        const newEntry: PainEntry = {
            ...entry,
            id: `p-${Date.now()}`,
            userId: user?.id || "unknown",
            date: new Date().toISOString()
        };
        setPainEntries(prev => [...prev, newEntry]);
    };

    const addSessionCompletion = (sessionId: string) => {
        const newComp: SessionCompletion = {
            id: `c-${Date.now()}`,
            userId: user?.id || "unknown",
            sessionId,
            date: new Date().toISOString()
        };
        setSessionCompletions(prev => [...prev, newComp]);
    };

    const clearData = () => {
        setUser(null);
        setPainEntries([]);
        setSessionCompletions([]);
        localStorage.removeItem("workwell_user");
        localStorage.removeItem("workwell_pain");
        localStorage.removeItem("workwell_sessions");
    };

    // Prevent hydration mismatch
    if (!isLoaded) return null;

    return (
        <AppContext.Provider value={{ user, painEntries, sessionCompletions, updateUser, addPainEntry, addSessionCompletion, clearData }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error("useAppContext must be used within an AppProvider");
    }
    return context;
};

export { mockSessions };
