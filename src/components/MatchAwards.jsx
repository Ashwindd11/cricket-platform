// Points weights: change these numbers to adjust Man of the Match
const WEIGHTS = { run: 1, wicket: 25, catch: 10, stumping: 12, runOut: 12, directHit: 5, assist: 4 };

// Builds one stats object per player from the recorded deliveries
function buildStats(deliveries) {
  const players = {};
  const get = (name) => {
    if (!players[name]) {
      players[name] = { name, runs: 0, balls: 0, legalBalls: 0, conceded: 0, wickets: 0, catches: 0, stumpings: 0, runOuts: 0, directHits: 0, assists: 0 };
    }
    return players[name];
  };

  deliveries.forEach((d) => {
    const bat = get(d.batter);
    bat.runs += d.batRuns;
    if (d.extra !== 'Wide') bat.balls += 1;

    const bowl = get(d.bowler);
    if (d.legal) bowl.legalBalls += 1;
    const isBye = d.extra === 'Bye' || d.extra === 'Leg bye';
    bowl.conceded += isBye ? 0 : d.total;

    if (d.dismissal && d.dismissal !== 'Run out') bowl.wickets += 1;

    const f = d.fielders || {};
    if (d.dismissal === 'Caught' && f.catcher) get(f.catcher).catches += 1;
    if (d.dismissal === 'Stumped' && f.keeper) get(f.keeper).stumpings += 1;
    if (d.dismissal === 'Run out') {
      if (f.runOutBy) {
        const r = get(f.runOutBy);
        r.runOuts += 1;
        if (f.direct) r.directHits += 1;
      }
      if (f.assist) get(f.assist).assists += 1;
    }
  });

  return Object.values(players);
}

const pointsFor = (p) =>
  p.runs * WEIGHTS.run +
  p.wickets * WEIGHTS.wicket +
  p.catches * WEIGHTS.catch +
  p.stumpings * WEIGHTS.stumping +
  p.runOuts * WEIGHTS.runOut +
  p.directHits * WEIGHTS.directHit +
  p.assists * WEIGHTS.assist;

const strikeRate = (p) => (p.balls ? (p.runs / p.balls) * 100 : 0);
const economy = (p) => (p.legalBalls ? p.conceded / (p.legalBalls / 6) : 0);

export default function MatchAwards({ deliveries }) {
  const stats = buildStats(deliveries);
  if (stats.length === 0) return null;

  // Man of the Match: highest points across batting, bowling, and fielding
  const withPoints = stats.map((p) => ({ ...p, points: pointsFor(p) }));
  const manOfMatch = [...withPoints].sort((a, b) => b.points - a.points)[0];

  // Best batter: most runs, then higher strike rate
  const bestBatter = [...stats]
    .filter((p) => p.balls > 0)
    .sort((a, b) => b.runs - a.runs || strikeRate(b) - strikeRate(a))[0];

  // Best bowler: most wickets, then lower economy
  const bestBowler = [...stats]
    .filter((p) => p.legalBalls > 0)
    .sort((a, b) => b.wickets - a.wickets || economy(a) - economy(b))[0];

  return (
    <div className="card p-4 mb-4 shadow-sm">
      <h5 className="mb-3">Match awards</h5>
      <div className="row g-3">
        <div className="col-md-4">
          <div className="border rounded p-3 h-100">
            <small className="text-muted">Man of the Match</small>
            <h5 className="mb-1">{manOfMatch.name}</h5>
            <div className="fw-bold">{manOfMatch.points} points</div>
            <small className="text-muted">
              {manOfMatch.runs} runs, {manOfMatch.wickets} wkts, {manOfMatch.catches} catches,
              {' '}{manOfMatch.runOuts} run outs, {manOfMatch.assists} assists
            </small>
          </div>
        </div>
        <div className="col-md-4">
          <div className="border rounded p-3 h-100">
            <small className="text-muted">Best batter</small>
            {bestBatter ? (
              <>
                <h5 className="mb-1">{bestBatter.name}</h5>
                <div className="fw-bold">{bestBatter.runs} runs</div>
                <small className="text-muted">
                  Strike rate {strikeRate(bestBatter).toFixed(2)} ({bestBatter.balls} balls)
                </small>
              </>
            ) : <span className="text-muted">No batting data</span>}
          </div>
        </div>
        <div className="col-md-4">
          <div className="border rounded p-3 h-100">
            <small className="text-muted">Best bowler</small>
            {bestBowler ? (
              <>
                <h5 className="mb-1">{bestBowler.name}</h5>
                <div className="fw-bold">{bestBowler.wickets} wickets</div>
                <small className="text-muted">Economy {economy(bestBowler).toFixed(2)}</small>
              </>
            ) : <span className="text-muted">No bowling data</span>}
          </div>
        </div>
      </div>
      <small className="text-muted d-block mt-3">
        Points: {WEIGHTS.run} per run, {WEIGHTS.wicket} per wicket, {WEIGHTS.catch} per catch,
        {' '}{WEIGHTS.stumping} per stumping, {WEIGHTS.runOut} per run out, plus bonuses for direct hits ({WEIGHTS.directHit})
        and assists ({WEIGHTS.assist}).
      </small>
    </div>
  );
}