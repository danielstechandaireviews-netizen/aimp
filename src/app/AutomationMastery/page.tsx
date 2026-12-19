import { getMasteryProgram, priceLabel } from "@/content/mastery";
import { MasterySalesPage } from "@/components/mastery/sales-page";
import { buildMetadata } from "@/lib/seo";
import { sourceFrom } from "../december/source";

const program = getMasteryProgram("automation-mastery")!;

export const metadata = buildMetadata({
  title: "Automation Mastery: automate businesses with AI and get paid monthly",
  description: `A 3-evening live masterclass with Daniel Makonor, ${program.dates}. Build AI automations with no code, then sell them to businesses with a monthly retainer. ${priceLabel(program)}.`,
  path: program.path,
  eyebrow: `Automation Mastery · ${program.dates}`,
});

export default async function AutomationMasteryPage({ searchParams }: PageProps<"/AutomationMastery">) {
  const q = await searchParams;
  return <MasterySalesPage program={program} source={sourceFrom(q.ref)} defaultTicket={q.ticket === "bundle" ? "bundle" : "single"} />;
}
