/** Seeded so server and client render the same sky (no hydration mismatch). */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const rand = rng(7);
const STARS = Array.from({ length: 140 }, () => ({
  x: rand() * 100,
  y: rand() * 100,
  size: rand() < 0.88 ? 1 : 2,
  opacity: 0.25 + rand() * 0.6,
  duration: 2.5 + rand() * 4,
  delay: rand() * 5,
}));

export default function Starfield({ className }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className ?? ""}`}>
      {STARS.map((s, i) => (
        <span
          key={i}
          className="absolute animate-pulse rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
