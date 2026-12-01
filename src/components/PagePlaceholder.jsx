export default function PagePlaceholder({ title, description }) {
  return (
    <div className="container py-4">
      <h3 className="page-title">{title}</h3>
      <p className="text-muted mb-4">{description}</p>
      <div className="card p-4">
        <span className="badge bg-warning text-dark mb-2">Coming in the next stage</span>
        <p className="mb-0 text-muted">This page is connected to the menu. Its content will be built in Stage 2.</p>
      </div>
    </div>
  );
}