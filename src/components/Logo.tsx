import { BUSINESS } from "@/constants/site";

type MarkProps = { size?: number; className?: string; title?: string };

/** The Shraddha Fruits fruit mark: a ripe fruit with twin leaves inside a ring. */
export function LogoMark({ size = 44, className, title }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id="sf-fruit" x1="0.2" y1="0.1" x2="0.8" y2="1">
          <stop offset="0" stopColor="#E8473B" />
          <stop offset="0.55" stopColor="#C21F2A" />
          <stop offset="1" stopColor="#8E1220" />
        </linearGradient>
        <linearGradient id="sf-leaf" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#1F6A32" />
          <stop offset="1" stopColor="#4CA45A" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30.5" fill="#FFF8EC" stroke="#1F6A32" strokeWidth="2" />
      <circle cx="32" cy="32" r="26.5" fill="none" stroke="#E2B44C" strokeWidth="0.9" strokeDasharray="1.6 2.4" />
      {/* fruit */}
      <path
        d="M32 23.2c-4.6-3.2-13.6-2.4-15.6 6-1.9 8.4 3.2 18.6 9.6 20.3 2.4.6 4-.2 6-.9 2 .7 3.6 1.5 6 .9 6.4-1.7 11.5-11.9 9.6-20.3-2-8.4-11-9.2-15.6-6z"
        fill="url(#sf-fruit)"
      />
      <path d="M22.6 30.5c-.9 3.6-.3 7.4 1.4 10.2" stroke="#fff" strokeOpacity=".55" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* stem */}
      <path d="M32 23.6c-.2-3.2.4-6 2-8.4" stroke="#6B3E1F" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* leaves */}
      <path d="M33.6 17.4c2.6-4.6 8.6-6.4 13.2-4.6-2.2 4.8-8 7.4-13.2 4.6z" fill="url(#sf-leaf)" />
      <path d="M34.2 17.1c3.6-1.6 7.4-2.8 11.2-3.8" stroke="#E7F3E1" strokeOpacity=".7" strokeWidth=".8" strokeLinecap="round" fill="none" />
      <path d="M31 18.4c-2.6-3.2-7.4-4-10.8-2.2 2 3.6 6.6 5 10.8 2.2z" fill="url(#sf-leaf)" opacity=".9" />
    </svg>
  );
}

type LogoProps = { compact?: boolean; className?: string };

/** Full horizontal lockup: mark + wordmark. */
export default function Logo({ compact = false, className = "" }: LogoProps) {
  return (
    <span className={`logo ${className}`}>
      <LogoMark size={compact ? 40 : 48} />
      <span className="logo__text">
        <span className="logo__name">{BUSINESS.shortName}</span>
        <span className="logo__sub">Fruits</span>
      </span>
    </span>
  );
}
