import { player } from '../data/sampleData';

export default function ProfileTab() {
  return (
    <div className="card p-3">
      <p><strong>Team:</strong> {player.team}</p>
      <p><strong>Role:</strong> {player.role}</p>
      <p><strong>Batting style:</strong> {player.battingStyle}</p>
      <p><strong>Bowling style:</strong> {player.bowlingStyle}</p>
    </div>
  );
}