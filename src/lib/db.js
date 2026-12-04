// Scratchboard only: server-rendered pages read examples, never a database.
import { previewServices, previewConsultants, previewBooking } from "./preview-data";
/** @type {import("@prisma/client").PrismaClient} */
export const prisma = /** @type {any} */ ({
  service: {
    findMany: async () => previewServices,
    findFirst: async ({ where }) => previewServices.find((service) => service.slug === where.slug) || null,
  },
  therapist: { findMany: async () => previewConsultants },
  booking: { findUnique: async () => previewBooking },
});
