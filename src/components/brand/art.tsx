import * as React from 'react';
import { cn } from '@/lib/utils';

const INK = '#2d2d2d';
const RED = '#ff4d4d';
const BLUE = '#2d5da1';
const AMBER = '#e09b1f';
const SUN = '#ffd23f';
const POSTIT = '#fff6bf';
const BLUE_SOFT = '#e3ecf8';
const RED_SOFT = '#ffe4e0';
const AMBER_SOFT = '#f8e9c8';
const LEAF = '#3c8a58';

/* ---------------- Logo ---------------- */

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} fill="none" aria-hidden="true">
      <path
        d="M9 4.5C18 3.4 28 3.6 35.5 5.2C39 6 40.4 8.6 40 12.5C39.2 20 39.4 28 40 34.5C40.4 38.6 38 40.6 34 40.2C26 39.4 18 39.6 10 40.3C6 40.7 4 38.4 4.4 34.4C5.2 26.5 5 18.5 4.3 10.8C4 7.4 5.8 5 9 4.5Z"
        fill={INK}
        stroke={INK}
        strokeWidth="2"
      />
      <path d="M13 15.5h18" stroke="#fdfbf7" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M13 22.5h13" stroke="#fdfbf7" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M13 29.5h8" stroke={SUN} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="32.5" cy="29" r="4.2" fill={RED} stroke="#fdfbf7" strokeWidth="2" />
    </svg>
  );
}

export function Logo({
  className,
  wordmarkClassName,
  showWord = true,
}: {
  className?: string;
  wordmarkClassName?: string;
  showWord?: boolean;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="h-10 w-10 shrink-0 drop-shadow-[2px_2px_0_rgba(45,45,45,0.25)]" />
      {showWord && (
        <span
          className={cn(
            'font-serif font-bold leading-none tracking-tight text-ink',
            wordmarkClassName ?? 'text-[1.55rem]',
          )}
        >
          OMIX <span className="text-accent">Help</span>
        </span>
      )}
    </span>
  );
}

/* ---------------- Product glyphs ---------------- */

export function ProductGlyph({
  glyph,
  accent,
  className,
}: {
  glyph: 'pos' | 'chat' | 'web';
  accent?: 'red' | 'blue' | 'amber';
  className?: string;
}) {
  if (glyph === 'pos') return <PosGlyph className={className} />;
  if (glyph === 'chat') return <ChatGlyph className={className} />;
  return <WebGlyph className={className} />;
}

function PosGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 170" className={className} fill="none" role="img" aria-label="Point of sale terminal and receipt">
      {/* soft blob */}
      <path d="M24 120C8 86 30 40 74 28C120 15 184 30 198 74C212 118 176 150 122 152C74 154 40 150 24 120Z" fill={RED_SOFT} />
      {/* terminal */}
      <rect x="38" y="40" width="92" height="112" rx="16" fill="#fff" stroke={INK} strokeWidth="4" />
      <rect x="51" y="54" width="66" height="40" rx="8" fill={BLUE_SOFT} stroke={INK} strokeWidth="3" />
      <path d="M60 68h30M60 78h20" stroke={BLUE} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M104 84l6 6 10-12" stroke={LEAF} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {/* keypad */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <circle key={`${r}-${c}`} cx={62 + c * 22} cy={110 + r * 13} r="4.6" fill={INK} />
        )),
      )}
      <rect x="56" y="140" width="56" height="7" rx="3.5" fill={RED} stroke={INK} strokeWidth="2" />
      {/* receipt */}
      <path
        d="M132 22h52v96l-6.5-6-6.5 6-6.5-6-6.5 6-6.5-6-6.5 6-6.5-6-6.5 6V22Z"
        fill={POSTIT}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M143 40h30M143 52h30M143 64h20" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M143 80h30" stroke={RED} strokeWidth="4" strokeLinecap="round" />
      <path d="M143 92h18" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* check badge */}
      <circle cx="182" cy="128" r="18" fill={LEAF} stroke={INK} strokeWidth="4" />
      <path d="M173 128l6 6 12-13" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChatGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 170" className={className} fill="none" role="img" aria-label="Two chat bubbles with voice note">
      <path d="M22 118C8 84 34 38 80 28C128 17 190 34 199 80C208 124 170 150 118 151C70 152 36 148 22 118Z" fill={BLUE_SOFT} />
      {/* big bubble */}
      <path
        d="M40 34h96c12 0 20 8 20 20v30c0 12-8 20-20 20H78l-22 18 5-18H40c-12 0-20-8-20-20V54c0-12 8-20 20-20Z"
        fill="#fff"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M48 58h58M48 72h44M48 86h30" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="128" cy="80" r="11" fill={RED} stroke={INK} strokeWidth="3" />
      <path d="M124 80l3 3 6-7" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* dark bubble */}
      <path
        d="M96 96h78c10 0 17 7 17 17v20c0 10-7 17-17 17h-44l-16 13 4-13H96c-10 0-17-7-17-17v-20c0-10 7-17 17-17Z"
        fill={INK}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* waveform */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect
          key={i}
          x={92 + i * 11}
          y={116 + (i % 2 === 0 ? -6 : 0)}
          width="5"
          height={i % 3 === 0 ? 22 : 14}
          rx="2.5"
          fill={i === 2 ? SUN : '#fdfbf7'}
        />
      ))}
      {/* music note */}
      <path d="M176 30v22" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
      <path d="M176 30l16-4v20" stroke={BLUE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="170" cy="53" rx="7" ry="5.5" fill={BLUE} />
      <ellipse cx="186" cy="47" rx="7" ry="5.5" fill={BLUE} />
    </svg>
  );
}

function WebGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 170" className={className} fill="none" role="img" aria-label="Website browser with globe and publish arrow">
      <path d="M24 122C10 88 32 40 78 28C126 15 188 32 198 76C208 120 172 150 120 152C72 154 38 150 24 122Z" fill={AMBER_SOFT} />
      {/* browser */}
      <rect x="30" y="26" width="150" height="108" rx="14" fill="#fff" stroke={INK} strokeWidth="4" />
      <path d="M30 46h150" stroke={INK} strokeWidth="4" />
      <circle cx="44" cy="36" r="3.4" fill={RED} />
      <circle cx="56" cy="36" r="3.4" fill={SUN} />
      <circle cx="68" cy="36" r="3.4" fill={LEAF} />
      <rect x="82" y="31" width="84" height="10" rx="5" fill="#f1ead9" stroke={INK} strokeWidth="2" />
      {/* hero block */}
      <rect x="44" y="58" width="70" height="34" rx="8" fill={AMBER} stroke={INK} strokeWidth="3" />
      <path d="M54 71h40M54 81h26" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      {/* copy lines */}
      <path d="M124 62h42M124 72h42M124 82h28" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* cards */}
      <rect x="44" y="102" width="40" height="22" rx="6" fill={BLUE_SOFT} stroke={INK} strokeWidth="2.6" />
      <rect x="90" y="102" width="40" height="22" rx="6" fill={RED_SOFT} stroke={INK} strokeWidth="2.6" />
      <rect x="136" y="102" width="30" height="22" rx="6" fill={AMBER_SOFT} stroke={INK} strokeWidth="2.6" />
      {/* globe badge */}
      <circle cx="176" cy="128" r="24" fill={BLUE} stroke={INK} strokeWidth="4" />
      <circle cx="176" cy="128" r="13" stroke="#fff" strokeWidth="2.6" />
      <path d="M163 128h26M176 115c4 4 4 22 0 26M176 115c-4 4-4 22 0 26" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      {/* publish arrow */}
      <path d="M40 150c20-10 40-10 58-2" stroke={RED} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 10" />
      <path d="M96 140l10 9-13 4" stroke={RED} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------------- Doodles ---------------- */

export function Squiggle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 14" className={className} fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M3 9C30 3 55 3 82 8C110 13 135 13 162 7C182 3 200 4 217 8"
        stroke={RED}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CurvedArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" className={className} fill="none" aria-hidden="true">
      <path
        d="M14 12C40 60 70 70 104 58"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="1 12"
      />
      <path d="M96 44l14 12-18 6" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SparkDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <path d="M20 3l3.6 12.4L36 19l-12.4 3.6L20 35l-3.6-12.4L4 19l12.4-3.6L20 3Z" fill={SUN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

export function Tape({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return <span className={cn('tape', className)} style={style} aria-hidden="true" />;
}
