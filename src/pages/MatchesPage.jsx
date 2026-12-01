import { useState } from 'react';
import MatchCard from '../components/MatchCard';
import { PageHeader } from '../components/ui';
import { matches } from '../data/mockdata';

const filters = [
  { id: 'live', label: 'Live' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'completed', label: 'Completed' },
];

export default function MatchesPage() {
  const [filter, setFilter] = useState('live');
  const shown = matches.filter((m) => m.status === filter);

  return (
    <>
      <PageHeader title="Matches" description="Live, upcoming and completed matches." />

      <div role="group" aria-label="Match status" className="mb-6 inline-flex rounded-xl border border-line bg-surface p-1">
        {filters.map((f) => (
          <button
            key={f.id}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              filter === f.id ? 'bg-brand-600 text-white' : 'text-muted hover:text-ink'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="text-muted">No matches in this list yet.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {shown.map((m) => <MatchCard key={m.id} match={m} />)}
        </div>
      )}
    </>
  );
}