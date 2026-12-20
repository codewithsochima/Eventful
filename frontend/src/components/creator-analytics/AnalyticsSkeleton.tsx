const ROWS = [0, 1, 2, 3, 4];

function CardSkeleton({ bars = 4 }: { bars?: number }) {
  return (
    <div className="ca-card ca-skel-card">
      <span className="ca-skel ca-skel--title" />
      <span className="ca-skel ca-skel--line" />
      {Array.from({ length: bars }).map((_, i) => (
        <span key={i} className="ca-skel ca-skel--bar" />
      ))}
    </div>
  );
}

export default function AnalyticsSkeleton() {
  return (
    <div className="ca-stack" role="status" aria-live="polite" aria-busy="true">
      <span className="ca-sr-only">Loading analytics</span>

      <div className="ca-stats">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="ca-card ca-stat">
            <span className="ca-skel ca-skel--line" />
            <span className="ca-skel ca-skel--value" />
            <span className="ca-skel ca-skel--line ca-skel--short" />
          </div>
        ))}
      </div>

      <div className="ca-card ca-skel-card">
        <span className="ca-skel ca-skel--title" />
        {ROWS.map((i) => (
          <span key={i} className="ca-skel ca-skel--row" />
        ))}
      </div>

      <div className="ca-charts">
        <CardSkeleton />
        <CardSkeleton />
        <div className="ca-charts__wide">
          <CardSkeleton bars={5} />
        </div>
      </div>

      <div className="ca-card ca-skel-card">
        <span className="ca-skel ca-skel--title" />
        {ROWS.map((i) => (
          <span key={i} className="ca-skel ca-skel--row" />
        ))}
      </div>
    </div>
  );
}