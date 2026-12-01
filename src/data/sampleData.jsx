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