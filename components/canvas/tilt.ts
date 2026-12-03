/** A small rotation in degrees (−4…4), so pieces look hand-placed. */
export const tilt = (deg = 0) =>
  deg ? { transform: `rotate(${deg}deg)` } : undefined;
