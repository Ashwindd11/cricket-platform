import { useState } from 'react';
import { team } from '../data/sampleData';

const emptyPlayer = { name: '', role: 'Batter', battingStyle: 'Right-handed', bowlingStyle: 'None' };

export default function TeamProfile() {
  const [players, setPlayers] = useState(team.players);
  const [history, setHistory] = useState([]); // previous squads, for undo
  const [newPlayer, setNewPlayer] = useState(emptyPlayer);
  const [error, setError] = useState('');

  // Save the current squad before every change, then apply the change
  const updatePlayers = (newList) => {
    setHistory([...history, players]);
    setPlayers(newList);
  };

  const removePlayer = (name) => {
    updatePlayers(players.filter((p) => p.name !== name));
  };

  const addPlayer = (e) => {
    e.preventDefault();
    const name = newPlayer.name.trim();

    if (players.some((p) => p.name.toLowerCase() === name.toLowerCase())) {
      setError(`${name} is already in the squad.`);
      return;
    }

    updatePlayers([...players, { ...newPlayer, name }]);
    setNewPlayer(emptyPlayer);
    setError('');
  };

  const undo = () => {
    if (history.length === 0) return;
    setPlayers(history[history.length - 1]);
    setHistory(history.slice(0, -1));
  };

  const handleChange = (e) => {
    setNewPlayer({ ...newPlayer, [e.target.name]: e.target.value });
  };

  return (
    <div className="container py-4">
      <div className="card p-4 mb-4">
        <h3>{team.name}</h3>
        <p className="mb-1"><strong>Captain:</strong> {team.captain}</p>
        <p className="mb-1"><strong>Founded:</strong> {team.founded}</p>
        <p className="mb-0"><strong>Home ground:</strong> {team.homeGround}</p>
      </div>

      <div className="card p-4 mb-4">
        <h5>Add player</h5>
        <form onSubmit={addPlayer}>
          <div className="row g-2 align-items-end">
            <div className="col-md-3">
              <label className="form-label">Name</label>
              <input className="form-control" name="name" value={newPlayer.name} onChange={handleChange} required />
            </div>
            <div className="col-md-2">
              <label className="form-label">Role</label>
              <select className="form-select" name="role" value={newPlayer.role} onChange={handleChange}>
                <option>Batter</option>
                <option>Bowler</option>
                <option>All-rounder</option>
                <option>Wicket-keeper</option>
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label">Batting</label>
              <select className="form-select" name="battingStyle" value={newPlayer.battingStyle} onChange={handleChange}>
                <option>Right-handed</option>
                <option>Left-handed</option>
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label">Bowling</label>
              <select className="form-select" name="bowlingStyle" value={newPlayer.bowlingStyle} onChange={handleChange}>
                <option>None</option>
                <option>Off-spin</option>
                <option>Leg-spin</option>
                <option>Left-arm spin</option>
                <option>Fast</option>
                <option>Medium pace</option>
              </select>
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100">Add</button>
            </div>
          </div>
        </form>
        {error && <p className="text-danger mt-2 mb-0">{error}</p>}
      </div>

      <div className="card p-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="mb-0">Squad ({players.length})</h5>
          <button className="btn btn-sm btn-outline-secondary" onClick={undo} disabled={history.length === 0}>
            Undo
          </button>
        </div>
        <table className="table table-striped mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Batting</th>
              <th>Bowling</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {players.map((p) => (
              <tr key={p.name}>
                <td>{p.name}</td>
                <td>{p.role}</td>
                <td>{p.battingStyle}</td>
                <td>{p.bowlingStyle}</td>
                <td>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removePlayer(p.name)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}