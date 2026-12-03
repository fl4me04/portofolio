import { Hash } from "lucide-react";

/** A labelled section of the page, drawn like a frame in a design file.
 *  On phones the frame box is dropped so content gets the full width. */
const Frame = ({
  id,
  label,
  children,
  className = "",
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <section
    id={id}
    aria-labelledby={`${id}-label`}
    className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-4 sm:px-6"
  >
    <h2
      id={`${id}-label`}
      className="mb-3 ml-2 flex items-center gap-1 text-sm font-medium text-ink-faint"
    >
      <Hash size={16} aria-hidden />
      {label}
    </h2>
    <div
      className={`sm:rounded-[28px] sm:border sm:border-line sm:bg-[var(--frame)] sm:p-8 md:p-12 ${className}`}
    >
      {children}
    </div>
  </section>
);

export default Frame;
