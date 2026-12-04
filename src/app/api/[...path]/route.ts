import { NextRequest, NextResponse } from "next/server";
import { previewBooking, previewConsultants, previewServices } from "@/lib/preview-data";

// This catch-all is the only API on scratchboard. It never calls a database or
// external service, and it never persists submitted information.
const balance = { earnedMinor: 234000, paidMinor: 150000, reservedMinor: 0, payableMinor: 84000 };
const summary = { grossRevenueMinor: 390000, netRevenueMinor: 390000, platformRevenueMinor: 156000, consultantEarnedMinor: 234000, consultantPaidMinor: 150000, refundsMinor: 0, collectedMinor: 390000, refundedMinor: 0, collectedTodayMinor: 130000, outstandingMinor: 0, outstandingCount: 0 };
const kpis = {
  ...summary, consultantPayableMinor: 84000, pendingPayoutsMinor: 0, totalBookings: 6,
  completedBookings: 4, cancelledBookings: 0, refundedBookings: 0, noShowBookings: 0,
  upcomingBookings: 2, activeConsultants: 4, activeClients: 3, totalClients: 3, newClients: 1,
  todayTotal: 1, todayConfirmed: 1, todayUnpaid: 0, awaitingConfirmation: 0, awaitingPayment: 0,
  unpaidOutstanding: 0, upcomingWeek: 2, collectedTodayCount: 1, refundedTodayMinor: 0,
  refundedTodayCount: 0, newClientsWeek: 1, sessionValueMinor: 390000, refundedValueMinor: 0,
  netSessionValueMinor: 390000, commissionEarnedMinor: 234000, commissionPaidMinor: 150000,
  payableMinor: 84000, reservedMinor: 0, todaysSessions: 1,
};
const series = { revenue: [], bookings: [], clients: [] };
const user = { id: "preview-user", email: "preview@example.invalid", role: "ADMIN", name: "Preview User" };
const paged = { items: [], page: 1, pageCount: 1, total: 0 };

export async function GET(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path.endsWith("/me")) return NextResponse.json({ user, consultant: previewConsultants[0] });
  if (path === "/api/consultants") return NextResponse.json({ consultants: previewConsultants });
  if (path === "/api/bookings/available-slots") return NextResponse.json({ slots: ["11:00", "12:00", "13:00", "14:00", "15:00"].map(startTime => ({ startTime, isAvailable: true })) });
  if (path === "/api/admin/analytics") return NextResponse.json({ kpis, series, statusDistribution: [], consultantPerformance: [] });
  if (path === "/api/reception/dashboard") return NextResponse.json({ kpis, todaySchedule: [], needsAttention: [] });
  if (path === "/api/therapist/dashboard") return NextResponse.json({ kpis, series, statusDistribution: [], upcomingAppointments: [] });
  if (path === "/api/therapist/calendar") return NextResponse.json({ bookings: [], availability: previewConsultants[0].availability, blocks: [] });
  if (path === "/api/therapist/availability") return NextResponse.json({ weekly: previewConsultants[0].availability, blocks: [] });
  if (path === "/api/therapist/google-calendar") return NextResponse.json({ configured: false, connection: null, missingFutureAppointments: 0 });
  if (path === "/api/therapist/earnings") return NextResponse.json({ balance, payouts: [], entries: [] });
  if (path === "/api/admin/settings/commission") return NextResponse.json({ defaultCommissionBps: 3000, history: [] });
  if (/^\/api\/(admin|reception|therapist)\/(bookings|appointments)$/.test(path)) return NextResponse.json({ ...paged, items: [previewBooking], total: 1 });
  if (/^\/api\/(admin|reception|therapist)\/clients$/.test(path)) return NextResponse.json({ ...paged, items: [previewBooking.client], total: 1 });
  if (path.startsWith("/api/reception/clients/")) return NextResponse.json({
    client: { ...previewBooking.client, gdprConsent: true, primaryTherapist: previewConsultants[0], updatedAt: previewBooking.createdAt, bookings: [previewBooking] },
    totals: { totalBookings: 1, completedBookings: 0, totalSpentMinor: 130000 },
  });
  if (path === "/api/admin/consultants" || path === "/api/reception/consultants") return NextResponse.json({ consultants: previewConsultants, defaultCommissionBps: 3000 });
  if (path.startsWith("/api/admin/consultants/")) {
    const consultant = previewConsultants.find(item => item.id === path.split("/").pop()) || previewConsultants[0];
    return NextResponse.json({ consultant, allServices: previewServices, balance, payouts: [], recentBookings: [], earningsEntries: [], defaultCommissionBps: 3000 });
  }
  if (/^\/api\/(admin|reception|therapist)\/(bookings|appointments)\/[^/]+$/.test(path)) return NextResponse.json({ booking: previewBooking });
  if (path === "/api/admin/payouts") return NextResponse.json({ ...paged, balances: previewConsultants.map(c => ({ therapistId: c.id, name: c.name, ...balance })) });
  return NextResponse.json({ ...paged, summary, consultants: previewConsultants });
}

export async function POST(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path === "/api/auth/login") {
    const body = await request.json().catch(() => ({}));
    return NextResponse.json({ redirectUrl: body.portal === "therapist" ? "/therapist" : "/admin" });
  }
  if (path === "/api/auth/logout") return NextResponse.json({ ok: true });
  if (path === "/api/bookings") return NextResponse.json({ booking: previewBooking, payment: null });
  return NextResponse.json({ error: "Visual preview only. No changes are saved or sent." }, { status: 403 });
}

export async function PATCH() { return NextResponse.json({ error: "Visual preview only. No changes are saved or sent." }, { status: 403 }); }
export const PUT = PATCH;
export const DELETE = PATCH;
