// SAMPLE DATA for development only. Replace with API calls in the backend stage.

export const teams = [
  { id: 'txi', name: 'Thunder XI', captain: 'Arjun Kumar', played: 14, won: 10, lost: 4, points: 20, nrr: '+1.248', form: ['W', 'W', 'W', 'L', 'W'], status: 'Qualified' },
  { id: 'lst', name: 'Lightning Strikers', captain: 'Marcus Vance', played: 14, won: 9, lost: 5, points: 18, nrr: '+0.892', form: ['W', 'L', 'W', 'W', 'L'], status: 'Qualified' },
  { id: 'rk', name: 'Royal Knights', captain: 'Devon Vance-Sethi', played: 14, won: 8, lost: 6, points: 16, nrr: '+0.412', form: ['L', 'W', 'W', 'L', 'W'], status: 'Contending' },
  { id: 'ms', name: 'Metro Stars', captain: 'Karthik Raj', played: 13, won: 7, lost: 6, points: 14, nrr: '+0.185', form: ['W', 'W', 'L', 'L', 'W'], status: 'Contending' },
  { id: 'st', name: 'Southern Titans', captain: 'Rashid Mir', played: 13, won: 7, lost: 6, points: 14, nrr: '-0.042', form: ['L', 'W', 'L', 'W', 'W'], status: 'Contending' },
  { id: 'eh', name: 'Eastern Hawks', captain: 'Sanjay P', played: 14, won: 5, lost: 9, points: 10, nrr: '-0.450', form: ['L', 'L', 'W', 'L', 'L'], status: 'Eliminated' },
];

export const players = [
  { id: 'arjun-kumar', name: 'Arjun Kumar', team: 'Thunder XI', role: 'All-rounder', batting: 'Right-handed', bowling: 'Off-spin', matches: 20, runs: 612, average: 32.2, strikeRate: 118.5, wickets: 14, economy: 7.1 },
  { id: 'ravi-shankar', name: 'Ravi Shankar', team: 'Thunder XI', role: 'Batter', batting: 'Left-handed', bowling: 'None', matches: 18, runs: 540, average: 30.0, strikeRate: 125.4, wickets: 0, economy: null },
  { id: 'karthik-raj', name: 'Karthik Raj', team: 'Thunder XI', role: 'Bowler', batting: 'Right-handed', bowling: 'Fast', matches: 19, runs: 48, average: 9.6, strikeRate: 98.0, wickets: 22, economy: 6.42 },
  { id: 'devon-vance-sethi', name: 'Devon Vance-Sethi', team: 'Lightning Strikers', role: 'Batter', batting: 'Right-handed', bowling: 'None', matches: 14, runs: 488, average: 40.7, strikeRate: 147.2, wickets: 0, economy: null },
  { id: 'marcus-vance', name: 'Marcus Vance', team: 'Lightning Strikers', role: 'Bowler', batting: 'Right-handed', bowling: 'Leg-spin', matches: 14, runs: 96, average: 12.0, strikeRate: 110.0, wickets: 22, economy: 7.1 },
];

export const matches = [
  { id: 1, tournament: 'T20 Super Cup 2025', status: 'live', date: 'Today · 19:30', venue: 'National Stadium', teams: [{ name: 'Thunder XI', score: '168/4 (17.4 ov)' }, { name: 'Lightning Strikers', score: '185' }], note: 'Thunder XI need 17 from 16 balls' },
  { id: 2, tournament: 'T20 Super Cup 2025', status: 'upcoming', date: 'Sat 12 Dec · 19:30', venue: 'National Stadium', teams: [{ name: 'Royal Knights' }, { name: 'Metro Stars' }], note: 'Qualifier 2' },
  { id: 3, tournament: 'T20 Super Cup 2025', status: 'completed', date: 'Sun 15 Nov', venue: 'Local Sports Ground', teams: [{ name: 'Thunder XI', score: '152/6' }, { name: 'Lightning Strikers', score: '140/8' }], note: 'Thunder XI won by 12 runs' },
  { id: 4, tournament: 'T20 Super Cup 2025', status: 'completed', date: 'Sat 14 Nov', venue: 'Metro Ground', teams: [{ name: 'Royal Knights', score: '174/5' }, { name: 'Metro Stars', score: '171/8' }], note: 'Royal Knights won by 3 runs' },
];

export const recentMatches = [
  { id: 'r1', opponent: 'Lightning Strikers', date: '15 Nov', runs: 42, balls: 31, result: 'Won' },
  { id: 'r2', opponent: 'Metro Stars', date: '08 Nov', runs: 17, balls: 14, result: 'Lost' },
  { id: 'r3', opponent: 'Eastern Hawks', date: '01 Nov', runs: 55, balls: 36, result: 'Won' },
];