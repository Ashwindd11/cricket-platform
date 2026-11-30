import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import { player } from '../data/sampleData';

export default function StatisticsTab() {
  const { batting, bowling, dismissals } = player;

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card p-3">
            <h5>Batting</h5>
            <p>Runs: {batting.runs}</p>
            <p>Average: {batting.average}</p>
            <p>Strike rate: {batting.strikeRate}</p>
            <p>Highest score: {batting.highestScore}</p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card p-3">
            <h5>Bowling</h5>
            <p>Wickets: {bowling.wickets}</p>
            <p>Economy: {bowling.economy}</p>
            <p>Average: {bowling.average}</p>
          </div>
        </div>
      </div>

      <div className="card p-3">
        <h5>Dismissal types</h5>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dismissals}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="type" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#0d6efd" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}