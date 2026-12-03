import { tilt } from "./tilt";

export type StickyColor = "yellow" | "pink" | "cream";

/**
 * A square of coloured paper. Paper stays light in both themes, so text
 * on it uses the paper inks rather than the theme's ink.
 *
 * Pass `href` to make the whole note a link.
 */
const StickyNote = ({
  color = "yellow",
  rotate,
  className = "",
  children,
  href,
  label,
}: {
  color?: StickyColor;
  rotate?: number;
  className?: string;
  children: React.ReactNode;
  href?: string;
  /** Accessible name when the note is a link. */
  label?: string;
}) => {
  const style = {
    ...tilt(rotate),
    background: `var(--sticky-${color})`,
    boxShadow: "var(--shadow)",
  };
  const base = `block rounded-sm p-5 text-left text-paper-ink sm:p-6 ${className}`;

  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={label}
        className={`group ${base} transition-[translate] duration-300 hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent`}
        style={style}
      >
        {children}
      </a>
    );
  }

  return (
    <div className={base} style={style}>
      {children}
    </div>
  );
};

export default StickyNote;
