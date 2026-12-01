import { Badge, Card } from './ui';

export function Bars({ rows, unit = '' }) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <ul className="space-y-4">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="mb-1.5 flex justify-between text-sm">
            <span className="font-semibold text-ink">{r.label}</span>
            <span className="text-muted">{r.value}{unit}</span>
          </div>
          <div className="h-2.5 rounded-full bg-canvas">
            <div className="h-2.5 rounded-full bg-brand-600" style={{ width: `${(r.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function VerifiedFindings({ items, sample }) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="font-extrabold text-ink">Verified statistical findings</h3>
        <Badge tone="win">Calculated</Badge>
      </div>
      <ul className="list-disc space-y-2 pl-5 text-sm text-ink">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <p className="mt-4 text-xs text-muted">{sample}</p>
    </Card>
  );
}

export function Recommendations({ items }) {
  return (
    <Card className="border-gold-600/30">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="font-extrabold text-ink">AI coaching recommendations</h3>
        <Badge tone="gold">AI-generated, not verified</Badge>
      </div>
      <ul className="list-disc space-y-2 pl-5 text-sm text-ink">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </Card>
  );
}