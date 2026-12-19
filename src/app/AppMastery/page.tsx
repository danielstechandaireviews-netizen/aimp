import { getMasteryProgram, priceLabel } from "@/content/mastery";
import { MasterySalesPage } from "@/components/mastery/sales-page";
import { buildMetadata } from "@/lib/seo";
import { sourceFrom } from "../december/source";

const program = getMasteryProgram("app-mastery")!;

export const metadata = buildMetadata({
  title: "App Mastery: build AI apps and get paid for them",
  description: `A 3-evening live masterclass with Daniel Makonor, ${program.dates}. Build and launch a real AI app with AI coding tools, then sell apps to businesses or launch your own product. ${priceLabel(program)}.`,
  path: program.path,
  eyebrow: `App Mastery · ${program.dates}`,
});

export default async function AppMasteryPage({ searchParams }: PageProps<"/AppMastery">) {
  const q = await searchParams;
  return <MasterySalesPage program={program} source={sourceFrom(q.ref)} defaultTicket={q.ticket === "bundle" ? "bundle" : "single"} />;
}
