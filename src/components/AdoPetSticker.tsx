export type StickerKind = "dog" | "cat" | "rabbit" | "bird" | "paw" | "heart" | "home" | "sparkle";

type AdoPetStickerProps = {
  kind: StickerKind;
  className?: string;
};

/** Ícones SVG de traço simples, com cor herdada da identidade visual do AdoPet. */
export function AdoPetSticker({ kind, className = "h-6 w-6" }: AdoPetStickerProps) {
  const common = {
    viewBox: "0 0 24 24",
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    focusable: false as const,
    xmlns: "http://www.w3.org/2000/svg",
  };

  if (kind === "paw") {
    return (
      <svg {...common}>
        <circle cx="7.5" cy="7" r="1.65" fill="#EAB6C7" />
        <circle cx="12" cy="5.5" r="1.65" fill="#F7DDE5" />
        <circle cx="16.5" cy="7" r="1.65" fill="#EAB6C7" />
        <circle cx="19" cy="11" r="1.5" fill="#DCEBF4" />
        <path d="M5.5 13.8c0-2.7 2.8-4.6 6.5-4.6s6.5 1.9 6.5 4.6c0 2.2-1.8 3.2-3.7 2.7-1.8-.5-3.8-.5-5.6 0-1.9.5-3.7-.5-3.7-2.7Z" fill="#FCECF1" />
      </svg>
    );
  }

  if (kind === "heart") {
    return (
      <svg {...common}>
        <path d="M20.8 8.8c0 4.2-8.8 10-8.8 10S3.2 13 3.2 8.8A4.6 4.6 0 0 1 12 6.3a4.6 4.6 0 0 1 8.8 2.5Z" fill="#F7DDE5" />
      </svg>
    );
  }

  if (kind === "home") {
    return (
      <svg {...common}>
        <path d="M5 9.5 12 4l7 5.5V20H5V9.5Z" fill="#FCECF1" />
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
        <path d="M6.5 11h1.8v2H6.5zm9.2 0h1.8v2h-1.8z" fill="#A9CDE2" stroke="none" />
      </svg>
    );
  }

  if (kind === "sparkle") {
    return (
      <svg {...common}>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" fill="#F7DDE5" />
        <path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" fill="#DCEBF4" />
      </svg>
    );
  }

  if (kind === "dog") {
    return (
      <svg {...common}>
        <path d="M7 8 4.2 4.3c-.6 3.5-.4 6.3 1.5 7.8M17 8l2.8-3.7c.6 3.5.4 6.3-1.5 7.8" fill="#EAB6C7" />
        <path d="M6 10.5a6 6 0 0 1 12 0v3a6 6 0 0 1-12 0v-3Z" fill="#FAF6F3" />
        <path d="M9 12h.01M15 12h.01M10 15c.7.7 1.3 1 2 1s1.3-.3 2-1" />
        <path d="M11 14h2" stroke="#806B74" />
      </svg>
    );
  }

  if (kind === "cat") {
    return (
      <svg {...common}>
        <path d="m5 9-1-5 5 3a9 9 0 0 1 6 0l5-3-1 5a8 8 0 1 1-14 0Z" fill="#FCECF1" />
        <path d="m5.5 7.2-.4-1.8 2.2 1.3m11.2 0 .4-1.8-2.2 1.3" stroke="#EAB6C7" />
        <path d="M9 12h.01M15 12h.01M10 15c.7.7 1.3 1 2 1s1.3-.3 2-1" />
        <path d="M4 14 8 15m-4 2 4-.5m12-2-4 1m4 1.5-4-.5" />
      </svg>
    );
  }

  if (kind === "rabbit") {
    return (
      <svg {...common}>
        <path d="M8 10 6 3c-.3-1.3 1.7-2 2.5-.8L12 8m4 2 2-7c.3-1.3-1.7-2-2.5-.8L12 8" fill="#F7DDE5" />
        <path d="M5 14a7 7 0 1 1 14 0 7 7 0 0 1-14 0Z" fill="#FAF6F3" />
        <path d="M9 13h.01M15 13h.01M11 15h2m-1 1v1" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M4 14c0-5 3.4-9 8-9s8 4 8 9v3H4v-3Z" fill="#DCEBF4" />
      <path d="m20 10 3 2-3 2" fill="#EAB6C7" />
      <path d="M8 17v2m8-2v2" />
      <circle cx="15" cy="10" r=".7" fill="#55414A" stroke="none" />
    </svg>
  );
}
