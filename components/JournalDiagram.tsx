type JournalDiagramProps = {
  id: string;
  title: string;
  description: string;
  steps: Array<{ title: string; detail: string }>;
};

/** Accessible, responsive SVG process diagram for long-form journal guides. */
export function JournalDiagram({
  id,
  title,
  description,
  steps,
}: JournalDiagramProps) {
  const safeId = id.replace(/[^a-zA-Z0-9_-]/g, "-");
  const titleId = `${safeId}-title`;
  const descriptionId = `${safeId}-description`;
  const markerId = `${safeId}-arrow`;

  return (
    <figure className="journal-diagram">
      <figcaption className="journal-diagram__heading">
        <span>AT A GLANCE / {String(steps.length).padStart(2, "0")} STEPS</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </figcaption>
      <div
        className="journal-diagram__graphic"
        role="region"
        aria-label={`Diagram: ${title}`}
        tabIndex={0}
      >
        <svg
          className="journal-diagram__svg"
          viewBox="0 0 1000 230"
          role="img"
          aria-labelledby={`${titleId} ${descriptionId}`}
        >
          <title id={titleId}>{title}</title>
          <desc id={descriptionId}>
            {steps
              .map(
                (step, index) => `${index + 1}. ${step.title}: ${step.detail}`,
              )
              .join(". ")}
          </desc>
          <defs>
            <marker
              id={markerId}
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
              markerUnits="strokeWidth"
            >
              <path d="M0 0L8 4L0 8z" fill="#858a80" />
            </marker>
          </defs>
          {steps.slice(0, 4).map((step, index) => {
            const x = 30 + index * 245;
            const y = 36;
            return (
              <g key={step.title}>
                {index < Math.min(steps.length, 4) - 1 ? (
                  <path
                    className="journal-diagram__connector"
                    d={`M${x + 207} 112H${x + 237}`}
                    markerEnd={`url(#${markerId})`}
                  />
                ) : null}
                <rect
                  className="journal-diagram__card"
                  x={x}
                  y={y}
                  width="207"
                  height="152"
                  rx="4"
                />
                <circle
                  className="journal-diagram__number"
                  cx={x + 28}
                  cy={y + 28}
                  r="15"
                />
                <text
                  className="journal-diagram__number-text"
                  x={x + 28}
                  y={y + 32}
                  textAnchor="middle"
                >
                  {String(index + 1).padStart(2, "0")}
                </text>
                <text
                  className="journal-diagram__step-title"
                  x={x + 17}
                  y={y + 78}
                >
                  {step.title}
                </text>
                <text
                  className="journal-diagram__step-detail"
                  x={x + 17}
                  y={y + 105}
                >
                  {step.detail}
                </text>
                <path
                  className="journal-diagram__accent"
                  d={`M${x + 17} ${y + 127}H${x + 64}`}
                />
              </g>
            );
          })}
        </svg>
      </div>
      <p className="journal-diagram__caption">
        <span aria-hidden="true">✳</span> A simple sequence to use, test, and
        improve—not a rigid formula.
      </p>
    </figure>
  );
}
