import { match } from '../data/sampleData';

export default function MatchSummary() {
  const { date, venue, teamA, teamB, overs, result, deliveries } = match;

  // Calculate totals from the ball-by-ball data
  const totalRuns = deliveries.reduce((sum, d) => sum + d.runs, 0);
  const wickets = deliveries.filter((d) => d.dismissal !== null).length;

  return (
    <div className="container py-4">
      <div className="card p-4 mb-4">
        <h3>{teamA} vs {teamB}</h3>
        <p className="mb-1"><strong>Date:</strong> {date}</p>
        <p className="mb-1"><strong>Venue:</strong> {venue}</p>
        <p className="mb-1"><strong>Overs:</strong> {overs}</p>
        <p className="mb-0"><strong>Result:</strong> {result}</p>
      </div>

      <div className="card p-4">
        <h5>
          Ball-by-ball ({deliveries.length} balls, {totalRuns} runs, {wickets} wicket{wickets === 1 ? '' : 's'})
        </h5>
        <table className="table table-striped mb-0">
          <thead>
            <tr>
              <th>Over.Ball</th>
              <th>Batter</th>
              <th>Bowler</th>
              <th>Runs</th>
              <th>Dismissal</th>
            </tr>
          </thead>
          <tbody>
            {deliveries.map((d) => (
              <tr key={`${d.over}-${d.ball}`}>
                <td>{d.over}.{d.ball}</td>
                <td>{d.batter}</td>
                <td>{d.bowler} ({d.bowlerStyle})</td>
                <td>{d.runs}</td>
                <td>{d.dismissal ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}