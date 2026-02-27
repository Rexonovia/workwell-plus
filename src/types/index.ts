export type PainAreaType = "Neck" | "Upper Back" | "Lower Back" | "Shoulders" | "Legs" | "Wrists";

export interface User {
    id: string;
    name: string;
    email: string;
    planType: "Base" | "Pro" | "Free";
    ageRange: string;
    occupationType: string;
    sittingHours: number;
    equipmentOwned: string[];
    signupDate: string;
}

export interface PainEntry {
    id: string;
    userId: string;
    date: string; // ISO string 
    bodyArea: PainAreaType;
    painScore: number; // 0-10
    trigger: string;
}

export interface Session {
    id: string;
    title: string;
    category: "Mobility" | "Strength" | "Reset" | "Relief";
    targetArea: string;
    durationMins: number; // e.g. 5, 10, 15
    difficulty: "Beginner" | "Intermediate" | "Advanced";
    videoUrl: string;
}

export interface SessionCompletion {
    id: string;
    userId: string;
    sessionId: string;
    date: string; // ISO string
}

export interface EquipmentRecommendation {
    ruleId: string;
    conditionPainArea: PainAreaType;
    conditionMinSittingHours: number;
    recommendedProduct: string;
    reasoning: string;
    productUrl: string;
}
