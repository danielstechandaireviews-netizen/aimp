import type { NextRequest } from "next/server";
import { getRegistrationCohort, routeLabel } from "@/content/mastery";
import { bootcamp } from "@/content/bootcamps";
import { isAdmin } from "@/lib/admin-auth";
import { listRegistrations } from "@/lib/registrations";

/** Stops spreadsheet apps running a student-typed value as a formula. Phone numbers are left alone. */
function cell(value: string | null) {
  const text = value ?? "";
  const safe = /^[=+\-@\t\r]/.test(text) && !/^\+?[\d\s()-]+$/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  if (!(await isAdmin())) return new Response("Not authorised", { status: 401 });

  const cohort = getRegistrationCohort(request.nextUrl.searchParams.get("cohort") ?? undefined);
  const result = await listRegistrations(cohort.id);
  if (!result.ok) return new Response(result.error, { status: 502 });

  const route = bootcamp.courses.find((b) => b.route === request.nextUrl.searchParams.get("route"));
  const rows = route ? result.rows.filter((r) => r.route === route.route) : result.rows;
  const trackOf = (r: string) => routeLabel(r, bootcamp.courses.find((b) => b.route === r)?.track);

  const lines = [
    ["Registered", "Name", "Route", "Payment", "Email", "WhatsApp", "Country", "Experience", "Goal", "Source"].map(cell).join(","),
    ...rows.map((r) => [r.created_at, r.full_name, trackOf(r.route), r.payment_status === "paid" ? `Paid ${r.paid_currency} ${r.paid_amount}` : "", r.email, r.whatsapp, r.country, r.experience, r.goal, r.source].map(cell).join(",")),
  ];

  // The BOM makes Excel read names with accents correctly.
  return new Response(`﻿${lines.join("\r\n")}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="registrations-${cohort.id}${route ? `-${route.route}` : ""}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
