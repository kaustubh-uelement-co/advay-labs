function Lattice() {
  const sites = Array.from({ length: 15 }, (_, k) => ({ col: k % 5, row: Math.floor(k / 5) }));
  return (
    <>
      {sites.map(({ col, row }) => {
        const x = 40 + col * 30,
          y = 28 + row * 32;
        return (
          <g key={`${col}-${row}`}>
            <circle className={(col + row) % 2 ? undefined : "g"} cx={x} cy={y} r="6" />
            {col < 4 && <path d={`M${x + 6} ${y}h18`} />}
            {row < 2 && <path d={`M${x} ${y + 6}v20`} />}
          </g>
        );
      })}
    </>
  );
}

const themes = [
  {
    name: "Superconducting devices and process variation",
    icon: (
      <>
        <path d="M100 14l70 40-70 40-70-40z" />
        <path d="M30 54v10l70 40 70-40V54" />
        <path className="g" d="M86 46l28 16M114 46L86 62" />
      </>
    ),
  },
  {
    name: "Couplers, connectivity and frequency allocation",
    icon: (
      <>
        <path d="M20 32h52v56H20zM128 32h52v56h-52z" />
        <path d="M31 60h30M46 45v30M139 60h30M154 45v30" />
        <path className="g" d="M72 60h14m28 0h14M86 50h28v20H86z" />
      </>
    ),
  },
  {
    name: "Resonators, electromagnetic extraction and package modes",
    icon: (
      <>
        <path d="M16 30h80v60H16z" />
        <path className="g" d="M16 60h14V42h12v36h12V42h12v36h12V60h18" />
        <path d="M112 88h74M112 84c22 0 28-6 33-52h8c5 46 11 52 33 52" />
      </>
    ),
  },
  {
    name: "Cryogenic control, readout and calibration",
    icon: (
      <>
        <path d="M50 14h100v8H50zM62 42h76v8H62zM74 70h52v8H74zM68 22v20M132 22v20M80 50v20M120 50v20" />
        <path className="g" d="M100 22v20M100 50v20M100 78v14M88 92h24v14H88z" />
      </>
    ),
  },
  { name: "Error correction and logical-resource analysis", icon: <Lattice /> },
  {
    name: "Compiler and hardware co-design, and workload mapping",
    icon: (
      <>
        <path d="M100 6l60 24-60 24-60-24z" />
        <path className="g" d="M40 54l60 24 60-24" />
        <path d="M40 78l60 24 60-24" />
      </>
    ),
  },
];

export default function ResearchThemes() {
  return (
    <ul className="themes">
      {themes.map((t) => (
        <li key={t.name}>
          <svg viewBox="0 0 200 120" aria-hidden="true">
            {t.icon}
          </svg>
          <span>{t.name}</span>
        </li>
      ))}
    </ul>
  );
}
