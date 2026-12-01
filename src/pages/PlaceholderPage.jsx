import { Badge, Card, PageHeader } from '../components/ui';

export default function PlaceholderPage({ title, description }) {
  return (
    <>
      <PageHeader title={title} description={description} />
      <Card>
        <Badge tone="gold">Coming next</Badge>
        <p className="mt-3 text-sm text-muted">This page is connected to navigation and will be built in the next stage.</p>
      </Card>
    </>
  );
}