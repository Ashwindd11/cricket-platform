import { useState } from 'react';
import { PageHeader } from '../components/ui';
import { players } from '../data/mockdata';

const boards = [
  { key: 'runs', label: 'Most runs', sort: (a, b) => b.runs - a.runs, value: (p) => p.runs },
  { key: 'wickets', label: 'Most wickets', sort: (a, b) => b.wickets - a.wickets, value: (p) => p.wickets },
  { key: 'average', label: 'Best average', sort: (a, b) => b.average - a.average, value: (p) => p.average.toFixed(1) },
  { key: 'strikeRate', label: 'Best strike rate', sort: (a, b) => b.strikeRate - a.strikeRate, value: (p) => p.strikeRate.toFixed(1) },
  { key: 'economy', label: 'Best economy', filter: (p) => p.economy !== null && p.wickets > 0, sort: (a, b) => a.economy - b.economy, value: (p) => p.economy.toFixed(2) },
];

export default function LeaderboardsPage() {
  const [active, setActive] = useState('runs');
  const board = boards.find((b) => b.key === active);
  const rows = players.filter(board.filter ?? (() => true)).sort(board.sort);

  return (
    <>
      <PageHeader title="Leaderboards" description="Ranked by the selected statistic. Sample data." />

      <div role="tablist" className="mb-6 flex flex-wrap gap-2">
        {boards.map((b) => (
          <button
            key={b.key}
            role="tab"
            aria-selected={active === b.key}
            onClick={() => setActive(b.key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              active === b.key ? 'bg-brand-600 text-white' : 'border border-line bg-surface text-muted hover:text-ink'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line bg-canvas text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3">Rank</th>
              <th className="px-4 py-3">Player</th>
              <th className="px-4 py-3">Team</th>
              <th className="px-4 py-3 text-right">{board.label}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((p, i) => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-bold text-muted">{i + 1}</td>
                <td className="px-4 py-3 font-bold text-ink">{p.name}</td>
                <td className="px-4 py-3 text-muted">{p.team}</td>
                <td className="px-4 py-3 text-right font-extrabold text-ink">{board.value(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}