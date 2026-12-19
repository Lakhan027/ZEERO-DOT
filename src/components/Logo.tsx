/**
 * ZERO DOT Tech logo: a slanted "ZD" monogram with an orange orbit, an orange dot,
 * and the wordmark "ZERO DOT" with "Tech".
 * The image files live in public/brand/ and are made by `npm run brand`
 * (scripts/build-brand.mjs). Edit that script to change the logo.
 */
import Image from "next/image";

/** Each background needs its own colour version so the logo stays readable. */
const files = {
  teal: "/brand/zero-dot-logo-on-teal.svg", // header (teal)
  dark: "/brand/zero-dot-logo-on-dark.svg", // footer (dark teal)
  white: "/brand/zero-dot-logo.svg", // white / light backgrounds
} as const;

/** Only the ZD monogram, for tight spaces such as the phone header. */
const markFiles = {
  teal: "/brand/zero-dot-mark-on-teal.svg",
  dark: "/brand/zero-dot-mark-on-teal.svg",
  white: "/brand/zero-dot-mark.svg",
} as const;

const RATIO = 457 / 100; // width : height of the wide logo (see "Done." line when you run scripts/build-brand.mjs)
const MARK_RATIO = 2; // the monogram is 300 x 150

export function Logo({
  background = "teal",
  height = 44,
  priority = false,
  className,
  compact = false,
}: {
  background?: keyof typeof files;
  height?: number;
  priority?: boolean;
  className?: string;
  /** true = only the ZD monogram (use it where the full logo would not fit) */
  compact?: boolean;
}) {
  return (
    <Image
      src={compact ? markFiles[background] : files[background]}
      alt="ZERO DOT Tech"
      width={Math.round(height * (compact ? MARK_RATIO : RATIO))}
      height={height}
      priority={priority}
      unoptimized // SVG: already tiny and sharp at every size
      className={className}
    />
  );
}

/** Small square icon (chat window, tiny spaces). Same artwork as the browser-tab icon. */
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return <Image src="/brand/zero-dot-icon.svg" alt="" aria-hidden width={size} height={size} unoptimized className={className} />;
}
