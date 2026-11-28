type SONULogoProps = {
  className?: string;
};

/** Custom geometric wordmark: the O is built as a focus frame/aperture. */
export function SONULogo({ className = "" }: SONULogoProps) {
  return (
    <svg
      className={`sonu-logo ${className}`.trim()}
      viewBox="0 0 240 82"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M50 15H23c-9 0-15 6-15 14v2c0 8 6 14 15 14h12c9 0 15 6 15 14s-6 14-15 14H8" />
        <path d="M72 20H61V9m48 11h11V9M61 58v12h11m37-12v12H98" />
        <circle cx="85" cy="45" r="15" />
        <path d="M132 73V14l42 59V14" />
        <path d="M192 14v39c0 13 7 20 20 20h3c13 0 20-7 20-20V14" />
      </g>
    </svg>
  );
}

export function SONUSymbol({ className = "" }: SONULogoProps) {
  return (
    <svg
      className={`sonu-symbol ${className}`.trim()}
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 16H14c-5 0-8 3-8 8s3 8 8 8h6c5 0 8 3 8 8s-3 8-8 8H7" />
        <path d="M41 16h-8v8m27-8h-8m8 0v8M33 48v8h8m20-8v8h-8" />
        <circle cx="46.5" cy="36" r="8" />
      </g>
    </svg>
  );
}
