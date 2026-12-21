// Dummy pricing rules for the demo. Change the numbers here and the whole page updates.
export type Zone = "inside" | "outside";
export type Size = "small" | "medium" | "large" | "xl";
export type Service = "standard" | "express" | "sameday";

export const SIZES: Size[] = ["small", "medium", "large", "xl"];
export const SERVICES: Service[] = ["standard", "express", "sameday"];

export const MAX_WEIGHT = 30; // kg

export const BASE: Record<Zone, number> = { inside: 60, outside: 110 }; // covers the first 1 kg
export const EXTRA_KG: Record<Zone, number> = { inside: 15, outside: 25 }; // each extra kg
export const SIZE_FEE: Record<Size, number> = { small: 0, medium: 20, large: 50, xl: 100 };
export const REMOTE_FEE = 40; // per remote pickup / drop end
export const SERVICE_MULT: Record<Service, number> = { standard: 1, express: 1.5, sameday: 2 };

export type QuoteInput = {
    zone: Zone;
    weight: number;
    size: Size;
    remoteEnds: 0 | 1 | 2;
    service: Service;
};

export function quote({ zone, weight, size, remoteEnds, service }: QuoteInput) {
    const svc: Service = service === "sameday" && zone !== "inside" ? "standard" : service;

    const billableKg = Math.max(1, Math.ceil(weight));
    const base = BASE[zone];
    const weightFee = (billableKg - 1) * EXTRA_KG[zone];
    const sizeFee = SIZE_FEE[size];
    const remoteFee = remoteEnds * REMOTE_FEE;

    const subtotal = base + weightFee + sizeFee + remoteFee;
    const total = Math.ceil(subtotal * SERVICE_MULT[svc]);
    const serviceFee = total - subtotal;

    // Delivery time in days [min, max]; [0, 0] means same day
    const remote = remoteEnds > 0;
    let days: [number, number];
    if (svc === "sameday") days = [0, 0];
    else if (zone === "inside") days = svc === "express" ? [1, 1] : [1, 2];
    else if (svc === "express") days = remote ? [2, 3] : [1, 2];
    else days = remote ? [4, 5] : [2, 3];

    return { service: svc, billableKg, base, weightFee, sizeFee, remoteFee, serviceFee, total, days };
}