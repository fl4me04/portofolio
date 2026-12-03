import Image from "next/image";

/**
 * A photo print taped to the board. With `onClick` the whole print is a
 * button (used for projects, which open the detail panel).
 */
const Polaroid = ({
  src,
  alt,
  aspect = "aspect-video",
  sizes,
  priority,
  onClick,
  label,
  className = "",
  children,
}: {
  src: string;
  alt: string;
  /** Tailwind aspect class for the photo. */
  aspect?: string;
  sizes: string;
  priority?: boolean;
  onClick?: () => void;
  label?: string;
  className?: string;
  /** Caption under the photo. */
  children?: React.ReactNode;
}) => {
  const body = (
    <>
      {/* A strip of tape holding it to the board. */}
      <span
        aria-hidden
        className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-3 bg-[var(--tape)] shadow-sm"
      />
      <span className={`relative block w-full overflow-hidden bg-bg ${aspect}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </span>
      {children && <span className="block px-1 pt-4 pb-1">{children}</span>}
    </>
  );

  const base = `group relative block w-full rounded-sm bg-paper p-3 text-left text-paper-ink sm:p-4 ${className}`;
  const style = { boxShadow: "var(--shadow)" };

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-haspopup="dialog"
        aria-label={label}
        className={`${base} cursor-pointer transition-[translate] duration-300 hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent`}
        style={style}
      >
        {body}
      </button>
    );
  }

  return (
    <figure className={base} style={style}>
      {body}
    </figure>
  );
};

export default Polaroid;
