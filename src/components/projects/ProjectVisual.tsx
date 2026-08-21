function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function ProjectVisual({ seed }: { seed: number }) {
  const rand = seededRandom(seed * 137 + 7);
  const lines = Array.from({ length: 6 }, (_, i) => {
    const y = 20 + i * 30 + rand() * 10;
    const x2 = 120 + rand() * 200;
    return { y, x2 };
  });
  const nodes = Array.from({ length: 4 }, () => ({
    x: rand() * 320 + 20,
    y: rand() * 200 + 20,
  }));

  return (
    <svg
      viewBox="0 0 360 220"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="360" height="220" fill="#171B1F" />
      <g stroke="#262b31" strokeWidth="1">
        {lines.map((l, i) => (
          <path key={i} d={`M0 ${l.y} H${l.x2} V${l.y + 20}`} fill="none" />
        ))}
      </g>
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={3} fill="#D9FF43" opacity={0.7} />
      ))}
    </svg>
  );
}
