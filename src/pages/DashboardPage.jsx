import { Link } from 'react-router-dom';
import { PageHeader, Section, StatTile, buttonClasses } from '../components/ui';
import MatchCard from '../components/MatchCard';
import { matches, players, teams } from '../data/mockdata';

export default function DashboardPage() {
  const arjun = players.find((p) => p.id === 'arjun-kumar');
  const txi = teams.find((t) => t.id === 'txi');
  const winRate = Math.round((txi.won / txi.played) * 100);

  return (
    <>
      <PageHeader title="Dashboard" description="Your team and player activity at a glance. All figures are sample data." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile label="Team matches" value={txi.played} hint="Thunder XI" />
        <StatTile label="Win rate" value={`${winRate}%`} hint={`${txi.won} wins, ${txi.lost} losses`} />
        <StatTile label="Your runs" value={arjun.runs} hint="Arjun Kumar" />
        <StatTile label="Your wickets" value={arjun.wickets} hint="Arjun Kumar" />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <Section title="Live now">
            <div className="grid gap-4">
              {matches.filter((m) => m.status === 'live').map((m) => <MatchCard key={m.id} match={m} />)}
            </div>
          </Section>
          <Section title="Recent results">
            <div className="grid gap-4 md:grid-cols-2">
              {matches.filter((m) => m.status === 'completed').map((m) => <MatchCard key={m.id} match={m} />)}
            </div>
          </Section>
        </div>

        <div className="space-y-8">
          <Section title="Upcoming fixtures">
            <div className="grid gap-4">
              {matches.filter((m) => m.status === 'upcoming').map((m) => <MatchCard key={m.id} match={m} />)}
            </div>
          </Section>
          <Section title="Quick actions">
            <div className="flex flex-col gap-3">
              <Link to="/live-scoring/1" className={buttonClasses('primary')}>Start live scoring</Link>
              <Link to="/players" className={buttonClasses('secondary')}>Find players</Link>
              <Link to="/leaderboards" className={buttonClasses('secondary')}>View leaderboards</Link>
            </div>
          </Section>
        </div>
      </div>
    </>
  );
}