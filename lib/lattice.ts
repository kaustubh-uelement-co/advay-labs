/** Draws the isometric 16 by 16 chip illustration on a canvas and animates pulses across it. */
const N = 16;
const X = 0.866;
const Y = 0.5;
const METAL: [number, string][] = [
  [0, "#a87a1e"],
  [0.14, "#f7e08c"],
  [0.26, "#d4a937"],
  [0.4, "#fff3b8"],
  [0.52, "#c4962b"],
  [0.66, "#f3d776"],
  [0.8, "#a87a1e"],
  [0.92, "#fff0ad"],
  [1, "#d4a937"],
];
type Point = [number, number];

export function createLattice(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  let width = 0,
    height = 0,
    dpr = 1,
    cell = 1,
    ox = 0,
    oy = 0;
  let stage = N;
  let source: Point | null = null;
  let started = 0,
    frame = 0,
    resizeFrame = 0;

  const plane = (z: number) =>
    ctx.setTransform(
      dpr * X * cell,
      dpr * Y * cell,
      -dpr * X * cell,
      dpr * Y * cell,
      dpr * ox,
      dpr * (oy + z),
    );

  function polygon(points: Point[], fill: string, stroke?: string) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function slab(
    margin: number,
    z: number,
    depth: number,
    top: string,
    left: string,
    right: string,
    edge: string,
  ) {
    const a = -margin,
      b = N + margin;
    const p = (x: number, y: number, k: number): Point => [
      ox + (x - y) * X * cell,
      oy + (x + y) * Y * cell + k,
    ];
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    polygon([p(a, b, z), p(b, b, z), p(b, b, z + depth), p(a, b, z + depth)], left);
    polygon([p(b, a, z), p(b, b, z), p(b, b, z + depth), p(b, a, z + depth)], right);
    polygon([p(a, a, z), p(b, a, z), p(b, b, z), p(a, b, z)], top, edge);
  }

  function cross(x: number, y: number, a: number, b: number) {
    const outline: Point[] = [
      [-b, -a],
      [b, -a],
      [b, -b],
      [a, -b],
      [a, b],
      [b, b],
      [b, a],
      [-b, a],
      [-b, b],
      [-a, b],
      [-a, -b],
      [-b, -b],
    ];
    ctx.beginPath();
    outline.forEach(([dx, dy], i) => (i ? ctx.lineTo(x + dx, y + dy) : ctx.moveTo(x + dx, y + dy)));
    ctx.closePath();
  }

  function draw(now = 0) {
    if (!width) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const chipZ = cell * 1.6,
      baseZ = chipZ + cell * 0.6;

    // Package with edge pads, then the chip on top.
    slab(1.5, baseZ, cell * 0.7, "#2b2d30", "#141517", "#0d0e0f", "#505258");
    plane(baseZ);
    ctx.fillStyle = "#85878d";
    for (let i = 0; i < N * 2; i++) {
      const p = i / 2 + 0.13;
      for (const e of [-1.25, N + 0.8]) {
        ctx.fillRect(p, e, 0.22, 0.45);
        ctx.fillRect(e, p, 0.45, 0.22);
      }
    }
    slab(0.45, chipZ, cell * 0.6, "#191a1c", "#3a3c40", "#2a2c2f", "#6b6d73");
    plane(chipZ);

    const metal = ctx.createLinearGradient(0, N, N, 0);
    METAL.forEach(([at, colour]) => metal.addColorStop(at, colour));

    const from = (N - stage) / 2,
      to = from + stage;
    const inside = (i: number, j: number) => i >= from && i < to && j >= from && j < to;
    const age = source ? Math.max(0, ((now - started) / 1000) * 13) : 0;
    const glow = (i: number, j: number) => {
      if (!source) return 0;
      const distance = Math.abs(i - source[0]) + Math.abs(j - source[1]);
      return Math.exp(-(((age - distance) / 1.75) ** 2));
    };

    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        for (const [a, b] of [
          [1, 0],
          [0, 1],
        ]) {
          if (i + a >= N || j + b >= N) continue;
          const on = inside(i, j) && inside(i + a, j + b);
          const g = on ? glow(i, j) : 0;
          ctx.strokeStyle = on ? "#8f9197" : "#3d3f43";
          ctx.lineWidth = 0.07;
          ctx.beginPath();
          ctx.moveTo(i + 0.5 + a * 0.36, j + 0.5 + b * 0.36);
          ctx.lineTo(i + 0.5 + a * 0.64, j + 0.5 + b * 0.64);
          ctx.stroke();
          if (g > 0.04) {
            ctx.globalAlpha = g;
            ctx.strokeStyle = metal;
            ctx.lineWidth = 0.13;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
        const on = inside(i, j);
        const g = on ? glow(i, j) : 0;
        cross(i + 0.5, j + 0.5, 0.35, 0.12);
        ctx.fillStyle = on ? "#303236" : "#1f2022";
        ctx.fill();
        ctx.strokeStyle = on ? "#c6c7cb" : "#494b50";
        ctx.lineWidth = 0.045;
        ctx.stroke();
        if (g > 0.04) {
          ctx.globalAlpha = g;
          ctx.fillStyle = metal;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    }
    ctx.strokeStyle = metal;
    ctx.lineWidth = 0.17;
    ctx.strokeRect(from, from, stage, stage);

    if (source) {
      if (age < 40) frame = requestAnimationFrame(draw);
      else source = null;
    }
  }

  function pulse(at: Point = [N / 2 - 1, N / 2 - 1]) {
    source = at;
    started = performance.now();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  }

  function resize() {
    const nextWidth = canvas.clientWidth;
    const nextDpr = Math.min(devicePixelRatio || 1, 2);
    if (!nextWidth || (nextWidth === width && nextDpr === dpr)) return;
    width = nextWidth;
    dpr = nextDpr;
    height = Math.round(width * 0.68);
    canvas.style.height = `${height}px`;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    cell = width / (1.732 * (N + 3.2));
    ox = width / 2;
    oy = height * 0.055;
    draw(performance.now());
  }

  function scheduleResize() {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(resize);
  }

  function click(e: MouseEvent) {
    const box = canvas.getBoundingClientRect();
    const u = (e.clientX - box.left - ox) / (X * cell);
    const v = (e.clientY - box.top - oy - cell * 1.6) / (Y * cell);
    const i = Math.floor((u + v) / 2),
      j = Math.floor((v - u) / 2);
    const from = (N - stage) / 2;
    if (i >= from && j >= from && i < from + stage && j < from + stage) pulse([i, j]);
  }

  const observer = new ResizeObserver(scheduleResize);
  observer.observe(canvas);
  canvas.addEventListener("click", click);
  resize();

  return {
    pulse: () => pulse(),
    setStage(size: number) {
      stage = size;
      pulse();
    },
    destroy() {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      canvas.removeEventListener("click", click);
    },
  };
}
export type Lattice = ReturnType<typeof createLattice>;
