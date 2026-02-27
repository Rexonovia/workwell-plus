import { PainAreaType } from "../types";



export interface EquipmentRecommendation {
    id: string;
    productName: string;
    icon: string;
    reason: string;
    matchScore: number;
    priceRange: string;
    link: string;
}

export function runErgoMatch(user: any, painEntries: any[]): EquipmentRecommendation[] {
    const recommendations: EquipmentRecommendation[] = [];
    const painAreas = new Set(painEntries.map(e => e.bodyArea));

    if (painAreas.has("Lower Back") && user.sittingHours > 4) {
        recommendations.push({
            id: "eq-lumbar",
            productName: "Premium Lumbar Support",
            icon: "🪑",
            reason: "High correlation between your lower back pain and " + user.sittingHours + "h sitting duration. Dedicated lumbar support is critical.",
            matchScore: 98,
            priceRange: "€40 - €80",
            link: "#"
        });
    }

    if (painAreas.has("Neck") && user.sittingHours > 2) {
        recommendations.push({
            id: "eq-monitor-arm",
            productName: "Articulating Monitor Arm",
            icon: "🖥️",
            reason: "Cervical strain detected. Elevating your monitor to exact eye-level prevents the forward-head posture driving your neck pain.",
            matchScore: 92,
            priceRange: "€80 - €150",
            link: "#"
        });
    }

    if (painAreas.has("Wrists")) {
        recommendations.push({
            id: "eq-split-kb",
            productName: "Split Ergonomic Keyboard",
            icon: "⌨️",
            reason: "Wrist distress requires typing in a neutral posture. A split keyboard reduces ulnar deviation.",
            matchScore: 88,
            priceRange: "€120 - €200",
            link: "#"
        });
    }

    if (painAreas.has("Shoulders")) {
        recommendations.push({
            id: "eq-chair-4d",
            productName: "4D Armrest Upgrade",
            icon: "💺",
            reason: "Shoulder tension indicates inadequate arm support while typing, causing you to constantly shrug.",
            matchScore: 85,
            priceRange: "€60 - €120",
            link: "#"
        });
    }

    if (user.sittingHours > 6) {
        recommendations.push({
            id: "eq-standing-desk",
            productName: "Motorized Standing Desk",
            icon: "⬆️",
            reason: "Extreme sitting duration (" + user.sittingHours + "h). Alternating posture is the only definitive way to reset your kinetic chain.",
            matchScore: 95,
            priceRange: "€300 - €600",
            link: "#"
        });
    }

    return recommendations.sort((a, b) => b.matchScore - a.matchScore);
}
