const ROWS = [0, 1, 2, 3, 4, 5];

export default function OrdersSkeleton() {
  return (
    <div className="co-stack" role="status" aria-live="polite" aria-busy="true">
      <span className="co-sr-only">Loading orders</span>

      <div className="co-stats">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="co-card co-stat">
            <span className="co-skel co-skel--line" />
            <span className="co-skel co-skel--value" />
            <span className="co-skel co-skel--line co-skel--short" />
          </div>
        ))}
      </div>

      <div className="co-card co-skel-card">
        <span className="co-skel co-skel--title" />
        <div className="co-skel-toolbar">
          <span className="co-skel co-skel--input" />
          <span className="co-skel co-skel--input" />
          <span className="co-skel co-skel--input" />
        </div>
        {ROWS.map((i) => (
          <span key={i} className="co-skel co-skel--row" />
        ))}
      </div>
    </div>
  );
}