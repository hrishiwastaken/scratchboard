// Fictional operational data for the public scratchboard preview.
import { TEAM } from "./team-data";

const definitions = [
  ["individual-counselling", "Individual Counselling", "A supportive space to explore your concerns and find a way forward.", 130000, 50],
  ["couples-counseling", "Couples & Family Therapy", "A guided space for better communication and stronger relationships.", 180000, 50],
  ["career-academic-counselling", "Career & Academic Counselling", "Support with academic choices, career transitions and related challenges.", 130000, 50],
  ["free-15-minute-call", "Free 15-Minute Call", "An introductory conversation to help you choose the right support.", 0, 15],
] as const;

export const previewServices = definitions.map(([slug, name, description, priceMinor, durationMinutes]) => ({
  id: slug, slug, name, description, tagline: description, priceMinor, feeMinor: priceMinor, hasCustomRate: false, durationMinutes,
  image: null, availability: ["Online", "Offline"], suitableFor: ["Personal wellbeing", "Life transitions"],
  process: "A supportive conversation tailored to your needs.", isActive: true,
  therapists: [{ feeMinor: 130000, serviceRates: [] as { serviceId: string; feeMinor: number }[] }],
}));

export const previewConsultants = TEAM.map((member, index) => ({
  id: member.slug, slug: member.slug, name: member.name, photo: member.photo,
  bio: member.summary, feeMinor: index === 0 ? 165000 : 130000, status: "APPROVED",
  isActive: true, email: `preview${index + 1}@example.invalid`, commissionBps: null,
  effectiveCommissionBps: 3000, services: previewServices, serviceRates: [],
  totalBookings: 6, earnedMinor: 234000, paidMinor: 150000, payableMinor: 84000, reservedMinor: 0,
  availability: [1, 2, 3, 4, 5].map((dayOfWeek) => ({ id: `day-${dayOfWeek}`, dayOfWeek, startTime: "11:00", endTime: "16:00" })),
  mustSetEmail: false,
}));

export const previewBooking = {
  id: "preview-booking", dateTime: new Date().toISOString(), status: "CONFIRMED", paymentStatus: "PAID",
  amountMinor: 130000, discountMinor: 0, commissionBps: 3000, counselingType: "INDIVIDUAL",
  isOvertime: false, durationMinutes: 50, invoiceNumber: "PREVIEW-001", notes: "", cancellationReason: null,
  createdAt: new Date().toISOString(), payments: [], ledgerEntries: [], statusHistory: [],
  therapist: previewConsultants[0], service: previewServices[0],
  client: { id: "preview-client", name: "Sample Client", email: "client@example.invalid", phone: "0000000000",
    age: 30, emergencyContact: "Sample Contact", createdAt: new Date().toISOString(),
    sessionCount: 2, completedCount: 1, lastSessionAt: new Date().toISOString(), _count: { bookings: 2 } },
};
