import { Badge, PageHeader } from '../components/ui';
import { teams } from '../data/mockdata';

const statusTone = { Qualified: 'win', Contending: 'gold', Eliminated: 'neutral' };

export default function TournamentsPage() {
  return (
    <>
      <PageHeader
        title="T20 Super Cup 2025"
        description="League standings. Top 2 qualify directly, 3 and 4 play the eliminator. Sample data."
      />

      <div className="overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-line bg-canvas text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Team</th>
              <th className="px-4 py-3 text-center">P</th>
              <th className="px-4 py-3 text-center">W</th>
              <th className="px-4 py-3 text-center">L</th>
              <th className="px-4 py-3 text-center">Pts</th>
              <th className="px-4 py-3 text-center">NRR</th>
              <th className="px-4 py-3">Form</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {teams.map((t, i) => (
              <tr key={t.id} className="hover:bg-canvas/60">
                <td className="px-4 py-3 font-bold text-muted">{i + 1}</td>
                <td className="px-4 py-3 font-bold text-ink">{t.name}</td>
                <td className="px-4 py-3 text-center">{t.played}</td>
                <td className="px-4 py-3 text-center">{t.won}</td>
                <td className="px-4 py-3 text-center">{t.lost}</td>
                <td className="px-4 py-3 text-center font-extrabold text-ink">{t.points}</td>
                <td className="px-4 py-3 text-center">{t.nrr}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {t.form.map((r, idx) => (
                      <Badge key={idx} tone={r === 'W' ? 'win' : 'loss'}>{r}</Badge>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <Badge tone={statusTone[t.status]}>{t.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}