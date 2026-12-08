import React from "react";
import { getCurrentCitizen } from "@/lib/auth";
import { computeAggregatedStats, readDb, toPublicComplaint } from "@/lib/store";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = readDb();
  const stats = computeAggregatedStats(db);
  const citizen = await getCurrentCitizen();
  const defaultTicket =
    db.complaints.find((c) => c.ticket_number === "LPB-2026-00412") ?? db.complaints[0];

  const faqs = db.contents.filter((c) => c.type === "faq" && c.status === "published");

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1">
        <HomeClient
          initialStats={{
            kpi: stats.kpi,
            categoryBreakdown: stats.categoryBreakdown,
            kecamatanStats: stats.kecamatanStats,
            testimonials: stats.testimonials,
            faqs,
          }}
          initialTicket={defaultTicket ? toPublicComplaint(defaultTicket) : null}
          isLoggedIn={Boolean(citizen)}
          profileCompleted={Boolean(citizen?.profile_completed)}
        />
      </main>
      <PublicFooter />
    </div>
  );
}

