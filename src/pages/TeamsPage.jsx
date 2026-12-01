import { Badge, Card, PageHeader } from '../components/ui';
import { teams } from '../data/mockdata';

const statusTone = { Qualified: 'win', Contending: 'gold', Eliminated: 'neutral' };

export default function TeamsPage() {
  return (
    <>
      <PageHeader title="Teams" description="Team records and squads. Statistics are sample data." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {teams.map((t) => (
          <Card key={t.id}>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-sm font-extrabold text-brand-700">
                {t.name.split(' ').map((w) => w[0]).join('').slice(0, 3)}
              </div>
              <div className="min-w-0">
                <p className="truncate font-bold text-ink">{t.name}</p>
                <p className="text-sm text-muted">Captain: {t.captain}</p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="text-muted">{t.won}W · {t.lost}L · {t.points} pts</span>
              <Badge tone={statusTone[t.status]}>{t.status}</Badge>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}