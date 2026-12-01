import { Card, PageHeader, StatTile } from '../components/ui';
import { Bars, Recommendations, VerifiedFindings } from '../components/InsightPanels';
import { aiAnalysis, player } from '../data/sampleData';

// Dismissal rate by bowling style. Sample values for layout only.
const weaknessBySpin = [
  { label: 'Off-spin', value: 40 },
  { label: 'Fast', value: 25 },
  { label: 'Leg-spin', value: 18 },
  { label: 'Left-arm spin', value: 12 },
];

export default function AIAnalysisPage() {
  return (
    <>
      <PageHeader
        title="AI Performance Analysis"
        description="Patterns in Arjun Kumar's recorded matches. All figures are sample data until match records are connected."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatTile label="Matches analysed" value={aiAnalysis.matchesAnalysed} hint="Sample sample period" />
        <StatTile label="Dismissals analysed" value={aiAnalysis.dismissalsAnalysed} hint="Sample" />
        <StatTile label="Player" value={player.name} hint={`${player.role} · ${player.battingStyle}`} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 font-extrabold text-ink">Dismissal rate by bowling style</h3>
          <Bars rows={weaknessBySpin} unit="%" />
        </Card>
        <Card>
          <h3 className="mb-4 font-extrabold text-ink">Dismissal types</h3>
          <Bars rows={player.dismissals.map((d) => ({ label: d.type, value: d.count }))} />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <VerifiedFindings
          items={aiAnalysis.verifiedFindings}
          sample={`Sample: ${aiAnalysis.matchesAnalysed} matches, ${aiAnalysis.dismissalsAnalysed} dismissals.`}
        />
        <Recommendations items={aiAnalysis.coachingRecommendations} />
      </div>
    </>
  );
}