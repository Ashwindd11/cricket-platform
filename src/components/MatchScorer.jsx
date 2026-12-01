import { useState } from 'react';
import { team } from '../data/sampleData';
import MatchAwards from './MatchAwards';

const OPPONENT = 'Lightning Strikers';
const OPPONENT_PLAYERS = ['Sanjay P', 'Deepak S', 'Mohan T', 'Irfan K', 'Ajay R', 'Suresh V'];
const HOME_PLAYERS = team.players.map((p) => p.name);
const RUN_BUTTONS = [0, 1, 2, 3, 4, 6];
const EXTRAS = ['Wide', 'No ball', 'Bye', 'Leg bye'];
const DISMISSALS = ['Bowled', 'Caught', 'LBW', 'Run out', 'Stumped', 'Hit wicket'];
const NO_FIELDER_DISMISSALS = ['Bowled', 'LBW', 'Hit wicket'];
const emptyFielding = { catcher: '', keeper: '', runOutBy: '', assist: '', direct: false };

// Starts an innings with the given batting and bowling sides
const startingGame = (innings, battingSquad, bowlingSquad, target = null, deliveries = []) => ({
  innings,
  target,
  deliveries,
  striker: battingSquad[0],
  nonStriker: battingSquad[1],
  bowler: innings === 1 ? bowlingSquad[0] : null,
  lastBowler: null,
});

// Works out runs for one delivery from the runs and extra chosen
function buildDelivery(runs, extra) {
  const isWide = extra === 'Wide';
  const isNoBall = extra === 'No ball';
  const isBye = extra === 'Bye' || extra === 'Leg bye';
  const batRuns = isWide || isBye ? 0 : runs;
  const extras = isWide ? 1 + runs : isNoBall ? 1 : isBye ? runs : 0;
  return { runs, extra, batRuns, extras, total: batRuns + extras, legal: !isWide && !isNoBall };
}

// Small coloured badge for each ball in the over
function ballChip(d) {
  if (d.dismissal) return { text: 'W', cls: 'bg-danger' };
  if (d.extra === 'Wide') return { text: 'Wd', cls: 'bg-warning text-dark' };
  if (d.extra === 'No ball') return { text: 'Nb', cls: 'bg-warning text-dark' };
  if (d.batRuns === 4) return { text: '4', cls: 'bg-primary' };
  if (d.batRuns === 6) return { text: '6', cls: 'bg-success' };
  return { text: String(d.total), cls: 'bg-secondary' };
}

// Describes the fielders involved in a dismissal, for the ball log
function fielderText(d) {
  const f = d.fielders || {};
  if (d.dismissal === 'Caught') return ` by ${f.catcher}`;
  if (d.dismissal === 'Stumped') return ` by ${f.keeper}`;
  if (d.dismissal === 'Run out') {
    let text = ` by ${f.runOutBy}`;
    if (f.direct) text += ' (direct hit)';
    if (f.assist) text += ` assist ${f.assist}`;
    return text;
  }
  return '';
}

export default function MatchScorer() {
  const [setup, setSetup] = useState({ overs: 20, ballType: 'Leather' });
  const [started, setStarted] = useState(false);
  const [game, setGame] = useState(startingGame(1, HOME_PLAYERS, OPPONENT_PLAYERS));
  const [history, setHistory] = useState([]);
  const [extra, setExtra] = useState(null);
  const [wicketOpen, setWicketOpen] = useState(false);
  const [pendingDismissal, setPendingDismissal] = useState(null);
  const [outBatter, setOutBatter] = useState('');
  const [fielding, setFielding] = useState(emptyFielding);

  // Which side is batting depends on the innings
  const isFirst = game.innings === 1;
  const battingSquad = isFirst ? HOME_PLAYERS : OPPONENT_PLAYERS;
  const bowlingSquad = isFirst ? OPPONENT_PLAYERS : HOME_PLAYERS;
  const battingName = isFirst ? team.name : OPPONENT;
  const bowlingName = isFirst ? OPPONENT : team.name;

  // Totals for the innings in progress only
  const inn = game.deliveries.filter((d) => d.innings === game.innings);
  const legal = inn.filter((d) => d.legal).length;
  const totalRuns = inn.reduce((sum, d) => sum + d.total, 0);
  const wickets = inn.filter((d) => d.dismissal).length;
  const maxWickets = battingSquad.length - 1;
  const oversText = `${Math.floor(legal / 6)}.${legal % 6}`;
  const crr = legal > 0 ? (totalRuns / (legal / 6)).toFixed(2) : '0.00';

  // Innings ends when overs run out, all out, or (second innings) target reached
  const oversDone = legal >= setup.overs * 6 || wickets >= maxWickets;
  const chaseWon = !isFirst && totalRuns >= game.target;
  const inningsOver = oversDone || chaseWon;
  const matchOver = !isFirst && inningsOver;

  let matchResult = '';
  if (matchOver) {
    if (chaseWon) matchResult = `${OPPONENT} won by ${maxWickets - wickets} wickets`;
    else if (totalRuns === game.target - 1) matchResult = 'Match tied';
    else matchResult = `${team.name} won by ${game.target - 1 - totalRuns} runs`;
  }

  // Who is still available and who needs choosing
  const atCrease = [game.striker, game.nonStriker].filter(Boolean);
  const outNames = inn.filter((d) => d.dismissal).map((d) => d.outBatter);
  const available = battingSquad.filter((n) => !atCrease.includes(n) && !outNames.includes(n));
  const needBatter = !game.striker || !game.nonStriker;
  const emptySlot = !game.striker ? 'striker' : 'nonStriker';
  const availableBowlers = bowlingSquad.filter((n) => n !== game.lastBowler);
  const nextOver = Math.floor(legal / 6) + 1;
  const overBalls = inn.filter((d) => d.over === nextOver);

  const batterStats = (name) => {
    const mine = inn.filter((d) => d.batter === name);
    return {
      runs: mine.reduce((sum, d) => sum + d.batRuns, 0),
      balls: mine.filter((d) => d.extra !== 'Wide').length,
    };
  };

  const bowlerFigures = (name) => {
    const mine = inn.filter((d) => d.bowler === name);
    const legalBalls = mine.filter((d) => d.legal).length;
    const conceded = mine.reduce(
      (sum, d) => sum + d.batRuns + (d.extra === 'Wide' || d.extra === 'No ball' ? d.extras : 0),
      0
    );
    const wkts = mine.filter((d) => d.dismissal && d.dismissal !== 'Run out').length;
    return {
      overs: `${Math.floor(legalBalls / 6)}.${legalBalls % 6}`,
      conceded,
      wkts,
      econ: legalBalls ? (conceded / (legalBalls / 6)).toFixed(2) : '0.00',
    };
  };

  // Fielding totals across the whole match, counted from recorded wickets
  const fieldingStats = (name) => {
    const ds = game.deliveries;
    return {
      catches: ds.filter((d) => d.dismissal === 'Caught' && d.fielders?.catcher === name).length,
      stumpings: ds.filter((d) => d.dismissal === 'Stumped' && d.fielders?.keeper === name).length,
      runOuts: ds.filter((d) => d.dismissal === 'Run out' && d.fielders?.runOutBy === name).length,
      directHits: ds.filter((d) => d.dismissal === 'Run out' && d.fielders?.runOutBy === name && d.fielders?.direct).length,
      assists: ds.filter((d) => d.dismissal === 'Run out' && d.fielders?.assist === name).length,
    };
  };

  const bowlersUsed = [...new Set(inn.map((d) => d.bowler))];

  // Record one delivery, then update strike, bowler, and wickets
  const record = (runs, dismissal = null, out = null, fielders = {}) => {
    if (inningsOver || needBatter || !game.bowler) return;

    const d = {
      ...buildDelivery(runs, extra),
      innings: game.innings,
      over: nextOver,
      batter: game.striker,
      bowler: game.bowler,
      dismissal,
      outBatter: out,
      fielders,
    };

    let { striker, nonStriker, bowler, lastBowler } = game;

    // Batters run between wickets on odd runs
    if (runs % 2 === 1) [striker, nonStriker] = [nonStriker, striker];

    // End of over: change ends and clear the bowler
    const newLegal = legal + (d.legal ? 1 : 0);
    if (d.legal && newLegal % 6 === 0) {
      [striker, nonStriker] = [nonStriker, striker];
      lastBowler = bowler;
      bowler = null;
    }

    // Remove the batter who got out (their spot becomes empty)
    if (dismissal) {
      if (striker === out) striker = null;
      else if (nonStriker === out) nonStriker = null;
    }

    setHistory([...history, game]);
    setGame({ ...game, deliveries: [...game.deliveries, d], striker, nonStriker, bowler, lastBowler });
    setExtra(null);
    setWicketOpen(false);
    setPendingDismissal(null);
    setFielding(emptyFielding);
  };

  // Called when a dismissal button is clicked
  const chooseDismissal = (dis) => {
    if (NO_FIELDER_DISMISSALS.includes(dis)) {
      record(0, dis, game.striker, {});
      return;
    }
    setPendingDismissal(dis);
    setFielding(emptyFielding);
  };

  // Called when the fielder form is confirmed
  const confirmWicket = () => {
    const f = fielding;
    if (pendingDismissal === 'Caught' && !f.catcher) return;
    if (pendingDismissal === 'Stumped' && !f.keeper) return;
    if (pendingDismissal === 'Run out' && !f.runOutBy) return;

    let info = {};
    if (pendingDismissal === 'Caught') info = { catcher: f.catcher };
    if (pendingDismissal === 'Stumped') info = { keeper: f.keeper };
    if (pendingDismissal === 'Run out') {
      info = { runOutBy: f.runOutBy, direct: f.direct, assist: f.assist || null };
    }
    record(0, pendingDismissal, pendingDismissal === 'Run out' ? outBatter : game.striker, info);
  };

  // Start the second innings: opposition bats, target is first innings total + 1
  const startSecondInnings = () => {
    setGame(startingGame(2, OPPONENT_PLAYERS, HOME_PLAYERS, totalRuns + 1, game.deliveries));
    setHistory([]);
    setExtra(null);
    setWicketOpen(false);
    setPendingDismissal(null);
    setFielding(emptyFielding);
  };

  const undo = () => {
    if (history.length === 0) return;
    setGame(history[history.length - 1]);
    setHistory(history.slice(0, -1));
  };

  const handleSetupChange = (e) => {
    setSetup({ ...setup, [e.target.name]: e.target.value });
  };

  const setF = (key, value) => setFielding({ ...fielding, [key]: value });

  // Setup screen: the organizer chooses overs and ball type
  if (!started) {
    return (
      <div className="container py-4">
        <div className="card p-4 shadow-sm" style={{ maxWidth: 480 }}>
          <h4>Match setup</h4>
          <div className="mb-3">
            <label className="form-label">Overs per side</label>
            <input type="number" min="1" max="50" className="form-control" name="overs" value={setup.overs} onChange={handleSetupChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Ball type</label>
            <select className="form-select" name="ballType" value={setup.ballType} onChange={handleSetupChange}>
              <option>Leather</option>
              <option>Tennis</option>
            </select>
          </div>
          <button className="btn btn-primary" onClick={() => setStarted(true)}>Start scoring</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Scoreboard */}
      <div className="card bg-dark text-white p-4 mb-3 shadow-sm">
        <div className="small text-uppercase opacity-75">
          {isFirst ? '1st' : '2nd'} innings · {battingName} batting · {setup.overs} overs · {setup.ballType} ball
        </div>
        <div className="display-4 fw-bold">{totalRuns}/{wickets}</div>
        <div className="opacity-75">Overs {oversText} · Run rate {crr}</div>
        {!isFirst && (
          <div className="opacity-75">
            Target {game.target} · need {Math.max(0, game.target - totalRuns)} from {Math.max(0, setup.overs * 6 - legal)} balls
          </div>
        )}
      </div>

      {/* End of first innings */}
      {inningsOver && isFirst && (
        <div className="alert alert-success d-flex justify-content-between align-items-center flex-wrap gap-2">
          <span>
            Innings 1 complete: {team.name} scored {totalRuns}/{wickets} in {oversText} overs.
            {' '}{OPPONENT} need {totalRuns + 1} to win.
          </span>
          <button className="btn btn-primary btn-sm" onClick={startSecondInnings}>
            Start 2nd innings
          </button>
        </div>
      )}

      {/* End of match */}
      {matchOver && (
        <div className="alert alert-success">
          <strong>Match complete:</strong> {matchResult}. {battingName} {totalRuns}/{wickets} in {oversText} overs.
        </div>
      )}
      {/* Awards appear when the match is complete */}
      {matchOver && <MatchAwards deliveries={game.deliveries} />}
      {/* Pick a new batter after a wicket */}
      {!inningsOver && needBatter && (
        <div className="card p-3 mb-3 border-warning shadow-sm">
          <label className="form-label fw-bold">Select new batter for {battingName}</label>
          <select className="form-select" defaultValue="" onChange={(e) => setGame({ ...game, [emptySlot]: e.target.value })}>
            <option value="" disabled>Choose batter</option>
            {available.map((n) => <option key={n}>{n}</option>)}
          </select>
        </div>
      )}

      {/* Pick a bowler at the start of each innings and after each over */}
      {!inningsOver && !needBatter && !game.bowler && (
        <div className="card p-3 mb-3 border-warning shadow-sm">
          <label className="form-label fw-bold">Select bowler for over {nextOver} ({bowlingName})</label>
          <select className="form-select" defaultValue="" onChange={(e) => setGame({ ...game, bowler: e.target.value })}>
            <option value="" disabled>Choose bowler</option>
            {availableBowlers.map((n) => <option key={n}>{n}</option>)}
          </select>
        </div>
      )}

      {/* Scoring pad */}
      {!inningsOver && !needBatter && game.bowler && (
        <div className="card p-3 mb-3 shadow-sm">
          <div className="mb-3">
            <small className="text-muted d-block mb-1">Extra (optional, choose before runs)</small>
            <div className="btn-group flex-wrap">
              {EXTRAS.map((x) => (
                <button
                  key={x}
                  className={`btn btn-sm ${extra === x ? 'btn-warning' : 'btn-outline-warning'}`}
                  onClick={() => setExtra(extra === x ? null : x)}
                >
                  {x}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-2">
            {RUN_BUTTONS.map((r) => (
              <div className="col-4 col-md-2" key={r}>
                <button
                  className={`btn btn-lg w-100 ${r === 4 ? 'btn-primary' : r === 6 ? 'btn-success' : 'btn-outline-dark'}`}
                  onClick={() => record(r)}
                >
                  {r}
                </button>
              </div>
            ))}
          </div>

          <div className="d-flex gap-2 mt-3">
            <button
              className="btn btn-danger flex-fill"
              onClick={() => { setWicketOpen(true); setPendingDismissal(null); setOutBatter(game.striker); }}
            >
              WICKET
            </button>
            <button className="btn btn-outline-secondary" onClick={undo} disabled={history.length === 0}>
              Undo
            </button>
          </div>

          {/* Step 1: choose how the batter was out */}
          {wicketOpen && !pendingDismissal && (
            <div className="border rounded p-3 mt-3">
              <small className="text-muted d-block mb-2">How was the batter out?</small>
              <div className="d-flex flex-wrap gap-2">
                {DISMISSALS.map((dis) => (
                  <button key={dis} className="btn btn-sm btn-outline-danger" onClick={() => chooseDismissal(dis)}>
                    {dis}
                  </button>
                ))}
              </div>
              <button className="btn btn-link btn-sm mt-2 p-0" onClick={() => setWicketOpen(false)}>
                Cancel
              </button>
            </div>
          )}

          {/* Step 2: fielder details, shown only for dismissals that involve a fielder */}
          {wicketOpen && pendingDismissal && (
            <div className="border rounded p-3 mt-3">
              <h6>{pendingDismissal}: fielder details</h6>

              {pendingDismissal === 'Caught' && (
                <div className="mb-2">
                  <label className="form-label">Who took the catch?</label>
                  <select className="form-select" value={fielding.catcher} onChange={(e) => setF('catcher', e.target.value)}>
                    <option value="" disabled>Choose fielder</option>
                    {bowlingSquad.map((n) => <option key={n}>{n}</option>)}
                  </select>
                </div>
              )}

              {pendingDismissal === 'Stumped' && (
                <div className="mb-2">
                  <label className="form-label">Wicket-keeper who stumped the batter</label>
                  <select className="form-select" value={fielding.keeper} onChange={(e) => setF('keeper', e.target.value)}>
                    <option value="" disabled>Choose wicket-keeper</option>
                    {bowlingSquad.map((n) => <option key={n}>{n}</option>)}
                  </select>
                </div>
              )}

              {pendingDismissal === 'Run out' && (
                <>
                  <div className="mb-2">
                    <label className="form-label">Who was run out?</label>
                    <select className="form-select" value={outBatter} onChange={(e) => setOutBatter(e.target.value)}>
                      <option value={game.striker}>{game.striker}</option>
                      <option value={game.nonStriker}>{game.nonStriker}</option>
                    </select>
                  </div>
                  <div className="mb-2">
                    <label className="form-label">Fielder who threw or hit the stumps</label>
                    <select className="form-select" value={fielding.runOutBy} onChange={(e) => setF('runOutBy', e.target.value)}>
                      <option value="" disabled>Choose fielder</option>
                      {bowlingSquad.map((n) => <option key={n}>{n}</option>)}
                    </select>
                  </div>
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="directHit"
                      checked={fielding.direct}
                      onChange={(e) => setF('direct', e.target.checked)}
                    />
                    <label className="form-check-label" htmlFor="directHit">Direct hit (ball hit the stumps)</label>
                  </div>
                  <div className="mb-2">
                    <label className="form-label">Assist fielder (optional)</label>
                    <select className="form-select" value={fielding.assist} onChange={(e) => setF('assist', e.target.value)}>
                      <option value="">None</option>
                      {bowlingSquad.filter((n) => n !== fielding.runOutBy).map((n) => <option key={n}>{n}</option>)}
                    </select>
                  </div>
                </>
              )}

              <div className="d-flex gap-2 mt-3">
                <button
                  className="btn btn-danger"
                  onClick={confirmWicket}
                  disabled={
                    (pendingDismissal === 'Caught' && !fielding.catcher) ||
                    (pendingDismissal === 'Stumped' && !fielding.keeper) ||
                    (pendingDismissal === 'Run out' && !fielding.runOutBy)
                  }
                >
                  Confirm wicket
                </button>
                <button className="btn btn-outline-secondary" onClick={() => setPendingDismissal(null)}>
                  Back
                </button>
              </div>
            </div>
          )}

          <div className="small text-muted mt-2">Extra selected: {extra ?? 'none'}</div>
        </div>
      )}

      <div className="row g-3">
        <div className="col-lg-7">
          {/* Batters at the crease */}
          <div className="card p-3 mb-3 shadow-sm">
            <h6>Batters ({battingName})</h6>
            <table className="table table-sm mb-0">
              <thead>
                <tr><th>Batter</th><th>Runs</th><th>Balls</th></tr>
              </thead>
              <tbody>
                {[['striker', game.striker], ['nonStriker', game.nonStriker]]
                  .filter(([, name]) => name)
                  .map(([slot, name]) => {
                    const s = batterStats(name);
                    return (
                      <tr key={slot}>
                        <td>{name}{slot === 'striker' ? ' *' : ''}</td>
                        <td>{s.runs}</td>
                        <td>{s.balls}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
            <small className="text-muted">* on strike</small>
          </div>

          {/* This over */}
          <div className="card p-3 shadow-sm">
            <h6>This over</h6>
            <div>
              {overBalls.length === 0 && <span className="text-muted">No balls yet</span>}
              {overBalls.map((d, i) => {
                const c = ballChip(d);
                return <span key={i} className={`badge ${c.cls} me-1 mb-1 fs-6`}>{c.text}</span>;
              })}
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          {/* Bowler figures */}
          <div className="card p-3 mb-3 shadow-sm">
            <h6>Bowling ({bowlingName})</h6>
            <table className="table table-sm mb-0">
              <thead>
                <tr><th>Bowler</th><th>O</th><th>R</th><th>W</th><th>Econ</th></tr>
              </thead>
              <tbody>
                {bowlersUsed.map((name) => {
                  const f = bowlerFigures(name);
                  return (
                    <tr key={name}>
                      <td>{name}{name === game.bowler ? ' *' : ''}</td>
                      <td>{f.overs}</td>
                      <td>{f.conceded}</td>
                      <td>{f.wkts}</td>
                      <td>{f.econ}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Fielding figures for both squads */}
          <div className="card p-3 mb-3 shadow-sm">
            <h6>Fielding</h6>
            <table className="table table-sm mb-0">
              <thead>
                <tr><th>Fielder</th><th>Catches</th><th>Stumpings</th><th>Run outs</th><th>Direct hits</th><th>Assists</th></tr>
              </thead>
              <tbody>
                {[...HOME_PLAYERS, ...OPPONENT_PLAYERS].map((name) => {
                  const fs = fieldingStats(name);
                  return (
                    <tr key={name}>
                      <td>{name}</td>
                      <td>{fs.catches}</td>
                      <td>{fs.stumpings}</td>
                      <td>{fs.runOuts}</td>
                      <td>{fs.directHits}</td>
                      <td>{fs.assists}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Ball log for the current innings */}
          <div className="card p-3 shadow-sm">
            <h6>Ball log</h6>
            <div style={{ maxHeight: 260, overflowY: 'auto' }}>
              <table className="table table-sm mb-0">
                <thead>
                  <tr><th>Over</th><th>Batter</th><th>Runs</th><th>Event</th></tr>
                </thead>
                <tbody>
                  {[...inn].reverse().map((d, i) => (
                    <tr key={inn.length - i}>
                      <td>{d.over}</td>
                      <td>{d.batter}</td>
                      <td>{d.total}</td>
                      <td>
                        {d.dismissal ? `W (${d.dismissal}${fielderText(d)})` : d.extra ?? '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}