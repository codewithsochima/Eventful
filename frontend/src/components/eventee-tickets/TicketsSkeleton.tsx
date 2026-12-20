export default function TicketsSkeleton() {
  return (
    <div className="mt-stack" role="status" aria-live="polite" aria-busy="true">
      <span className="mt-sr-only">Loading your tickets</span>

      <div className="mt-stats">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="mt-card mt-stat">
            <span className="mt-skel mt-skel--line" />
            <span className="mt-skel mt-skel--value" />
            <span className="mt-skel mt-skel--line mt-skel--short" />
          </div>
        ))}
      </div>

      <div className="mt-skel-toolbar">
        <span className="mt-skel mt-skel--tabs" />
        <span className="mt-skel mt-skel--search" />
      </div>

      <div className="mt-list">
        {[0, 1, 2].map((i) => (
          <div key={i} className="mt-card mt-skel-ticket">
            <span className="mt-skel mt-skel--thumb" />
            <div className="mt-skel-ticket__body">
              <span className="mt-skel mt-skel--line mt-skel--short" />
              <span className="mt-skel mt-skel--title" />
              <span className="mt-skel mt-skel--line" />
              <span className="mt-skel mt-skel--line mt-skel--medium" />
            </div>
            <div className="mt-skel-ticket__stub">
              <span className="mt-skel mt-skel--line" />
              <span className="mt-skel mt-skel--button" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}