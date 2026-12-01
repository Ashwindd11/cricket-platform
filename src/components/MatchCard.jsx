import { Badge, Card } from './ui';

const statusLabel = { live: 'Live', upcoming: 'Upcoming', completed: 'Result' };

export default function MatchCard({ match }) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-muted">{match.tournament}</span>
        <Badge tone={match.status === 'live' ? 'win' : 'neutral'}>
          {match.status === 'live' ? '● ' : ''}{statusLabel[match.status]}
        </Badge>
      </div>
      <div className="mt-4 space-y-2">
        {match.teams.map((t) => (
          <div key={t.name} className="flex items-center justify-between">
            <span className="font-bold text-ink">{t.name}</span>
            <span className="font-semibold text-ink">{t.score ?? '–'}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm font-medium text-muted">{match.note}</p>
      <p className="mt-1 text-xs text-muted">{match.date} · {match.venue}</p>
    </Card>
  );
}