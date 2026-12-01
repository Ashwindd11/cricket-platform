import PlayerProfile from './components/PlayerProfile';
import RegisterForm from './components/RegisterForm';
import TeamProfile from './components/TeamProfile';
import MatchScorer from './components/MatchScorer';

export default function App() {
  return (
    <div>
      <div className="container pt-4">
        <RegisterForm />
      </div>
      <PlayerProfile />
      <TeamProfile />
      <MatchScorer />
    </div>
  );
}