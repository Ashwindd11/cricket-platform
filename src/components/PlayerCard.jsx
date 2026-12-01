import { Link } from 'react-router-dom';
import { Card } from './ui';

export default function PlayerCard({ player }) {
  const initials = player.name.split(' ').map((w) => w[0]).join('').slice(0, 2);

  return (
    <Link to={`/players/${player.id}`} className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600">
      <Card className="h-full transition duration-150 group-hover:-translate-y-0.5 group-hover:shadow-md">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-extrabold text-brand-700">
            {initials}
          </div>
          <div>
            <p className="font-bold text-ink">{player.name}</p>
            <p className="text-sm text-muted">{player.role} · {player.team}</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          <div><p className="text-xs font-semibold text-muted">Runs</p><p className="font-extrabold text-ink">{player.runs}</p></div>
          <div><p className="text-xs font-semibold text-muted">Average</p><p className="font-extrabold text-ink">{player.average.toFixed(1)}</p></div>
          <div><p className="text-xs font-semibold text-muted">Wickets</p><p className="font-extrabold text-ink">{player.wickets}</p></div>
        </div>
      </Card>
    </Link>
  );
}