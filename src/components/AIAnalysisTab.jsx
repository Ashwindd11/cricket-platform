import { aiAnalysis } from '../data/sampleData';

export default function AIAnalysisTab() {
  const {
    matchesAnalysed,
    dismissalsAnalysed,
    verifiedFindings,
    potentialWeaknesses,
    coachingRecommendations,
  } = aiAnalysis;

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card text-center p-3">
            <h6>Matches analysed</h6>
            <h3>{matchesAnalysed}</h3>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card text-center p-3">
            <h6>Dismissals analysed</h6>
            <h3>{dismissalsAnalysed}</h3>
          </div>
        </div>
      </div>

      <div className="card p-3 mb-3">
        <h5>Verified statistical findings</h5>
        <ul>
          {verifiedFindings.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>

      <div className="card p-3 mb-3">
        <h5>Potential weaknesses</h5>
        <ul>
          {potentialWeaknesses.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>

      <div className="card p-3">
        <h5>AI coaching recommendations</h5>
        <ul>
          {coachingRecommendations.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
        <small className="text-muted">Illustrative sample data only.</small>
      </div>
    </div>
  );
}