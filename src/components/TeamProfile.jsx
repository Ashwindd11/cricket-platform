import { team } from '../data/sampleData';

export default function TeamProfile() {
  return (
    <div className="container py-4">
      <div className="card p-4 mb-4">
        <h3>{team.name}</h3>
        <p className="mb-1"><strong>Captain:</strong> {team.captain}</p>
        <p className="mb-1"><strong>Founded:</strong> {team.founded}</p>
        <p className="mb-0"><strong>Home ground:</strong> {team.homeGround}</p>
      </div>

      <div className="card p-4">
        <h5>Squad</h5>
        <table className="table table-striped mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Batting</th>
              <th>Bowling</th>
            </tr>
          </thead>
          <tbody>
            {team.players.map((p) => (
              <tr key={p.name}>
                <td>{p.name}</td>
                <td>{p.role}</td>
                <td>{p.battingStyle}</td>
                <td>{p.bowlingStyle}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}