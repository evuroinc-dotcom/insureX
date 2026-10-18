import { z } from "zod";

/**
 * Firestore Collection Names
 */
export const COL = {
  users: "users",
  pets: "pets",
  quotes: "quotes",
  policies: "policies",
  claims: "claims",
  scans: "scans",
  insurance_signals: "insurance_signals",
} as const;

// ---------- Input schemas (validate on client AND in server actions) ----------

export const petInputSchema = z.object({
  name: z.string().trim().min(1).max(60),
  species: z.enum(["dog", "cat", "bird", "rabbit", "other"]),
  breed: z.string().trim().min(1).max(80).optional(),
  age: z.string().optional(),
  birthdate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD").optional(),
  preexistingNotes: z.string().max(1000).optional(),
});
export type PetInput = z.infer<typeof petInputSchema>;

export const quoteInputSchema = z.object({
  petId: z.string().min(1),
  planId: z.enum(["basic", "standard", "premium"]),
  deductible: z.number().int().positive(),
  reimbursementPct: z.union([z.literal(70), z.literal(80), z.literal(90)]),
});
export type QuoteInput = z.infer<typeof quoteInputSchema>;

export const claimInputSchema = z.object({
  policyNumber: z.string().min(1),
  petName: z.string().min(1),
  visitDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  clinicName: z.string().min(1),
  totalCost: z.number().positive(),
  paidAmount: z.number().positive(),
  description: z.string().trim().min(1).max(2000).optional(),
  documentPaths: z.array(z.string()).max(10).default([]),
});
export type ClaimInput = z.infer<typeof claimInputSchema>;

// ---------- Stored documents ----------

type Ts = any; // Firestore Timestamp (server-side)

export type UserDoc = {
  uid: string;
  email: string | null;
  phone?: string;
  displayName?: string | null;
  stripeCustomerId?: string;
  scannerConnected?: boolean;
  activeDeviceId?: string;
  createdAt: Ts;
  updatedAt: Ts;
};

export type PetDoc = PetInput & {
  ownerUid: string;
  metrics?: {
    hydration?: string;
    lastScanId?: string;
    updatedAt?: Ts;
    deviceId?: string;
  };
  addedAt: Ts;
};

export type QuoteDoc = QuoteInput & {
  ownerUid: string;
  monthlyPriceCents: number;
  status: "active" | "purchased" | "expired";
  createdAt: Ts;
  expiresAt: Ts;
};

export type PolicyDoc = {
  ownerUid: string;
  petId: string;
  quoteId: string;
  planId: string;
  stripeSubscriptionId?: string;
  status: "pending" | "active" | "past_due" | "canceled";
  startDate: Ts;
  renewalDate: Ts;
  createdAt: Ts;
};

export type ClaimDoc = ClaimInput & {
  ownerUid: string;
  status: "submitted" | "in_review" | "approved" | "denied" | "paid";
  createdAt: Ts;
};

export type ScanDoc = {
  deviceId: string;
  uid: string;
  hydration: string;
  snr: string;
  r2: string;
  timestamp: string;
  receivedAt: Ts;
  source: 'scooperleash';
};

export type InsuranceSignalDoc = {
  uid: string;
  qualified: 'true' | 'false';
  hydration: string;
  deviceId: string;
  evaluatedAt: Ts;
  tier: 'standard' | 'premium';
};
