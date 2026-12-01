import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import PlayersPage from './pages/PlayersPage';
import PlayerDetailPage from './pages/PlayerDetailPage';
import TeamsPage from './pages/TeamsPage';
import MatchesPage from './pages/MatchesPage';
import TournamentsPage from './pages/TournamentsPage';
import LeaderboardsPage from './pages/LeaderboardsPage';
import AIAnalysisPage from './pages/AIAnalysisPage';
import LoginPage from './pages/LoginPage';
import PlaceholderPage from './pages/PlaceholderPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="players" element={<PlayersPage />} />
          <Route path="players/:id" element={<PlayerDetailPage />} />
          <Route path="teams" element={<TeamsPage />} />
          <Route path="matches" element={<MatchesPage />} />
          <Route path="tournaments" element={<TournamentsPage />} />
          <Route path="leaderboards" element={<LeaderboardsPage />} />
          <Route path="ai-analysis" element={<AIAnalysisPage />} />
          <Route
            path="live-scoring/:matchId"
            element={<PlaceholderPage title="Live Scoring" description="The scorer is being rebuilt in Tailwind. Your working Bootstrap scorer is saved in Git and returns in the next stage." />}
          />
          <Route path="notifications" element={<PlaceholderPage title="Notifications" description="Team invitations and match updates." />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" description="Account, notifications, security and theme." />} />
          <Route path="profile" element={<PlaceholderPage title="My Profile" description="Your personal details and preferences." />} />
          <Route path="*" element={<PlaceholderPage title="Page not found" description="This page doesn't exist." />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}