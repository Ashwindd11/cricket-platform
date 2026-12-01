import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Badge, Card, PageHeader, StatTile, buttonClasses } from '../components/ui';
import { Bars, Recommendations, VerifiedFindings } from '../components/InsightPanels';
import { players, recentMatches } from '../data/mockdata';
import { aiAnalysis, player as arjunSample } from '../data/sampleData';

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'stats', label: 'Statistics' },
  { id: 'ai', label: 'AI Analysis' },
];

export default function PlayerDetailPage() {
  const { id } = useParams();
  const [tab, setTab] = useState('overview');
  const player = players.find((p) => p.id === id);

  if (!player) {
    return (
      <>
        <PageHeader title="Player not found" description="Check the link or go back to the players list." />
        <Link to="/players" className={buttonClasses('secondary')}>Back to players</Link>
      </>
    );
  }

  // Match history and AI analysis exist only for Arjun Kumar in the sample data
  const hasSampleHistory = player.id === 'arjun-kumar';
  const economy = player.economy === null ? '—' : player.economy.toFixed(2);

  return (
    <>
      <PageHeader
        title={player.name}
        description={`${player.role} · ${player.team}`}
        action={<Badge tone="gold">Sample data</Badge>}
      />

      <div role="tablist" className="mb-6 flex gap-2 border-b border-line">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`-mb-px border-b-2 px-4 py-3 text-sm font-semibold transition ${
              tab === t.id ? 'border-brand-600 text-brand-700' : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <h2 className="mb-4 font-extrabold text-ink">Profile</h2>
            <dl className="space-y-3 text-sm">
              {[['Role', player.role], ['Batting', player.batting], ['Bowling', player.bowling], ['Team', player.team]].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card className="lg:col-span-2">
            <h2 className="mb-4 font-extrabold text-ink">Recent matches</h2>
            {hasSampleHistory ? (
              <ul className="divide-y divide-line">
                {recentMatches.map((m) => (
                  <li key={m.id} className="flex items-center justify-between py-3 text-sm">
                    <div>
                      <p className="font-semibold text-ink">vs {m.opponent}</p>
                      <p className="text-muted">{m.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-ink">{m.runs} ({m.balls} balls)</p>
                      <Badge tone={m.result === 'Won' ? 'win' : 'loss'}>{m.result}</Badge>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted">No match history in the sample data yet.</p>
            )}
          </Card>
        </div>
      )}

      {tab === 'stats' && (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          <StatTile label="Matches" value={player.matches} />
          <StatTile label="Runs" value={player.runs} />
          <StatTile label="Batting average" value={player.average.toFixed(1)} />
          <StatTile label="Strike rate" value={player.strikeRate.toFixed(1)} />
          <StatTile label="Wickets" value={player.wickets} />
          <StatTile label="Economy" value={economy} />
        </div>
      )}

      {tab === 'ai' && (
        hasSampleHistory ? (
          <div className="space-y-6">
            <Card>
              <h3 className="mb-4 font-extrabold text-ink">Dismissal types</h3>
              <Bars rows={arjunSample.dismissals.map((d) => ({ label: d.type, value: d.count }))} />
            </Card>
            <div className="grid gap-6 lg:grid-cols-2">
              <VerifiedFindings
                items={aiAnalysis.verifiedFindings}
                sample={`Sample: ${aiAnalysis.matchesAnalysed} matches, ${aiAnalysis.dismissalsAnalysed} dismissals.`}
              />
              <Recommendations items={aiAnalysis.coachingRecommendations} />
            </div>
          </div>
        ) : (
          <Card>
            <p className="text-sm text-muted">AI analysis appears once this player has recorded match data.</p>
          </Card>
        )
      )}
    </>
  );
}