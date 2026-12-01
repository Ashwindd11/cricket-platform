import { Link } from 'react-router-dom';
import { Card, Section, buttonClasses } from '../components/ui';
import MatchCard from '../components/MatchCard';
import PlayerCard from '../components/PlayerCard';
import { matches, players } from '../data/mockData';

export default function HomePage() {
  const live = matches.filter((m) => m.status === 'live');
  const upcoming = matches.filter((m) => m.status === 'upcoming');
  const results = matches.filter((m) => m.status === 'completed');

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl border border-line bg-linear-to-br from-white via-brand-50 to-slate-100 px-6 py-16 sm:px-12 sm:py-24">
        <div className="relative max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-gold-600">Cricket Platform</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">EVERY BALL HAS A STORY.</h1>
          <p className="mt-6 text-lg text-muted">
            Track every run. Understand every performance. Become a better cricketer with AI-powered insights.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/matches" className={buttonClasses('primary')}>Explore Matches</Link>
            <Link to="/ai-analysis" className={buttonClasses('secondary')}>Discover AI Performance</Link>
          </div>
        </div>
        {/* Decorative glow. The 3D stadium scene replaces this in the 3D stage. */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brand-100 blur-3xl" />
      </section>

      <Section title="Live now">
        <div className="grid gap-4 md:grid-cols-2">
          {live.map((m) => <MatchCard key={m.id} match={m} />)}
        </div>
      </Section>

      <Section title="Upcoming" action={<Link to="/matches" className="text-sm font-semibold text-brand-700">All matches</Link>}>
        <div className="grid gap-4 md:grid-cols-2">
          {upcoming.map((m) => <MatchCard key={m.id} match={m} />)}
        </div>
      </Section>

      <Section title="Latest results">
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((m) => <MatchCard key={m.id} match={m} />)}
        </div>
      </Section>

      <Section title="Featured players" action={<Link to="/players" className="text-sm font-semibold text-brand-700">All players</Link>}>
        <div className="grid gap-4 md:grid-cols-3">
          {players.slice(0, 3).map((p) => <PlayerCard key={p.id} player={p} />)}
        </div>
      </Section>

      <Card>
        <h2 className="text-xl font-extrabold text-ink">AI performance insights</h2>
        <p className="mt-2 text-muted">
          See where a batter struggles against different bowling styles, with sample size and data period shown on every finding.
        </p>
        <Link to="/ai-analysis" className={buttonClasses('primary', 'mt-5')}>Open AI Analysis</Link>
      </Card>
    </div>
  );
}