/** A white (or near-black, in dark) card resting on the board. Cards sit
 *  straight; only sticky notes tilt. */
const Card = ({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <div
    className={`rounded-2xl border border-line bg-bg-raised p-6 sm:p-8 ${className}`}
    style={{ boxShadow: "var(--shadow)" }}
  >
    {children}
  </div>
);

export default Card;
