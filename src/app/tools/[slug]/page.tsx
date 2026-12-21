import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ToolShell from '@/components/tools/ToolShell';
import RunwayCalculator from '@/components/tools/RunwayCalculator';
import UnitEconomics from '@/components/tools/UnitEconomics';
import DilutionCalculator from '@/components/tools/DilutionCalculator';
import InvestorFit from '@/components/tools/InvestorFit';
import InvestorUpdate from '@/components/tools/InvestorUpdate';
import { DataRoomChecklist, EsgTracker, PitchDeckChecklist } from '@/components/tools/Checklists';
import { getTool, tools } from '@/lib/tools';

const components: Record<string, () => React.ReactNode> = {
  'runway-calculator': () => <RunwayCalculator />,
  'unit-economics': () => <UnitEconomics />,
  'dilution-calculator': () => <DilutionCalculator />,
  'investor-fit': () => <InvestorFit />,
  'pitch-deck-checklist': () => <PitchDeckChecklist />,
  'data-room-checklist': () => <DataRoomChecklist />,
  'esg-tracker': () => <EsgTracker />,
  'investor-update-generator': () => <InvestorUpdate />,
};

type Params = { slug: string };
export const dynamicParams = false;

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTool(slug);
  if (!t) return {};
  return { title: t.title, description: t.description, alternates: { canonical: `/tools/${t.slug}` } };
}

export default async function ToolPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const t = getTool(slug);
  const render = components[slug];
  if (!t || !render) return notFound();
  return <ToolShell tool={t}>{render()}</ToolShell>;
}
