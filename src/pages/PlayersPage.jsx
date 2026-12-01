import { useState } from 'react';
import PlayerCard from '../components/PlayerCard';
import { PageHeader } from '../components/ui';
import { players } from '../data/mockdata';

const roles = ['All', 'Batter', 'Bowler', 'All-rounder', 'Wicket-keeper'];

export default function PlayersPage() {
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('All');

  const filtered = players.filter(
    (p) =>
      p.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (role === 'All' || p.role === role)
  );

  return (
    <>
      <PageHeader title="Players" description="Find players and open their profiles. Statistics are sample data." />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name"
          aria-label="Search players"
          className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:max-w-xs"
        />
        <div role="group" aria-label="Filter by role" className="flex flex-wrap gap-2">
          {roles.map((r) => (
            <button
              key={r}
              aria-pressed={role === r}
              onClick={() => setRole(r)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                role === r ? 'bg-brand-600 text-white' : 'border border-line bg-surface text-muted hover:text-ink'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted">No players match your search.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => <PlayerCard key={p.id} player={p} />)}
        </div>
      )}
    </>
  );
}