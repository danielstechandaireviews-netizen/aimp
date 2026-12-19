import { getMasteryProgram, priceLabel } from "@/content/mastery";
import { MasterySalesPage } from "@/components/mastery/sales-page";
import { buildMetadata } from "@/lib/seo";
import { sourceFrom } from "../december/source";

const program = getMasteryProgram("agent-mastery")!;

export const metadata = buildMetadata({
  title: "Agent Mastery: build AI agents and get paid for them",
  description: `A 3-evening live masterclass with Daniel Makonor, ${program.dates}. Build a working AI agent with no code, then package, price and sell it to businesses. ${priceLabel(program)}.`,
  path: program.path,
  eyebrow: `Agent Mastery · ${program.dates}`,
});

export default async function AgentMasteryPage({ searchParams }: PageProps<"/AgentMastery">) {
  const q = await searchParams;
  return <MasterySalesPage program={program} source={sourceFrom(q.ref)} defaultTicket={q.ticket === "bundle" ? "bundle" : "single"} />;
}
