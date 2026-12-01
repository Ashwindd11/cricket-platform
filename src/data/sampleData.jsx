export const player = {
  name: "Arjun Kumar",
  role: "All-rounder",
  battingStyle: "Right-handed",
  bowlingStyle: "Off-spin",
  team: "Thunder XI",
  batting: { matches: 20, runs: 612, average: 32.2, strikeRate: 118.5, highestScore: 84 },
  bowling: { matches: 20, wickets: 14, economy: 7.1, average: 24.5 },
  dismissals: [
    { type: "Caught", count: 6 },
    { type: "Bowled", count: 3 },
    { type: "LBW", count: 2 },
    { type: "Run out", count: 2 },
    { type: "Stumped", count: 2 },
  ],
};

export const aiAnalysis = {
  matchesAnalysed: 20,
  dismissalsAnalysed: 15,
  verifiedFindings: [
    "Dismissed 40% of the time against off-spin in this sample.",
    "Overall dismissal rate: 1 every 28 balls faced.",
  ],
  potentialWeaknesses: [
    "Higher dismissal rate against off-spin.",
    "Review performance against different lengths.",
  ],
  coachingRecommendations: [
    "Practise playing spin bowling.",
    "Improve shot selection.",
    "Work on rotating the strike.",
  ],
};
export const team = {
  name: "Thunder XI",
  captain: "Arjun Kumar",
  founded: 2019,
  homeGround: "Local Sports Ground",
  players: [
    { name: "Arjun Kumar", role: "All-rounder", battingStyle: "Right-handed", bowlingStyle: "Off-spin" },
    { name: "Ravi Shankar", role: "Batter", battingStyle: "Left-handed", bowlingStyle: "Fast" },
    { name: "Karthik Raj", role: "Bowler", battingStyle: "Right-handed", bowlingStyle: "Fast" },
    { name: "Vignesh M", role: "Wicket-keeper", battingStyle: "Right-handed", bowlingStyle: "None" },
  ],
};
export const match = {
  id: 1,
  date: "2026-11-15",
  venue: "Local Sports Ground",
  teamA: "Thunder XI",
  teamB: "Lightning Strikers",
  overs: 20,
  result: "Thunder XI won by 12 runs",
  deliveries: [
    { over: 1, ball: 1, batter: "Arjun Kumar", bowler: "Sanjay P", bowlerStyle: "Fast", runs: 0, dismissal: null },
    { over: 1, ball: 2, batter: "Arjun Kumar", bowler: "Sanjay P", bowlerStyle: "Fast", runs: 4, dismissal: null },
    { over: 1, ball: 3, batter: "Arjun Kumar", bowler: "Sanjay P", bowlerStyle: "Fast", runs: 1, dismissal: null },
    { over: 1, ball: 4, batter: "Arjun Kumar", bowler: "Sanjay P", bowlerStyle: "Fast", runs: 0, dismissal: "Bowled" },
    { over: 1, ball: 5, batter: "Ravi Shankar", bowler: "Sanjay P", bowlerStyle: "Fast", runs: 2, dismissal: null },
    { over: 1, ball: 6, batter: "Ravi Shankar", bowler: "Sanjay P", bowlerStyle: "Fast", runs: 6, dismissal: null },
  ],
};