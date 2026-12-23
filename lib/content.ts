export const layers = [
  {
    name: "Quantum processor",
    text: "Qubit, coupling, resonator and connectivity decisions, made as one design.",
  },
  {
    name: "Fabrication pathway",
    text: "Process review, test structures and layout prepared around variation and yield.",
  },
  {
    name: "Package and cryogenic environment",
    text: "Package integration, shielding and thermalisation, with parasitics treated as a design input.",
  },
  {
    name: "Microwave control and readout",
    text: "The signal path that drives the qubits and brings their state back out.",
  },
  {
    name: "Characterisation and calibration",
    text: "Repeatable calibration, with models updated when measurements disagree.",
  },
  {
    name: "Compiler and runtime interfaces",
    text: "Software that maps workloads to the lattice and its constraints.",
  },
];

export const evidenceClasses = [
  {
    name: "Designed",
    title: "Architecture or engineering intent",
    text: "A design basis or implementation plan that hasn’t been physically realised.",
  },
  {
    name: "Simulated",
    title: "Computed under a declared model",
    text: "A result from specified software, assumptions, parameters and numerical methods.",
  },
  {
    name: "Projected",
    title: "Model-based extrapolation",
    text: "An estimate from stated assumptions, reference profiles or scaling models.",
  },
  {
    name: "Fabricated",
    title: "A physical artefact exists",
    text: "A device, test structure or package has been made. That doesn’t mean it works.",
  },
  {
    name: "Measured",
    title: "Observed on physical hardware",
    text: "Data collected from a physical setup, with method, uncertainty and limitations recorded.",
  },
  {
    name: "Reviewed",
    title: "Independently reviewed",
    text: "A qualified external party has reviewed the evidence within a defined scope.",
  },
];

export const stages = [
  { size: 2, label: "Tile-1", note: "Tile-1 is the first physical milestone." },
  { size: 4, label: "SQPU16", note: "SQPU16 builds on what Tile-1 teaches." },
  { size: 8, label: "SQPU64", note: "SQPU64 retires risk before full scale." },
  { size: 16, label: "SQPU256", note: "SQPU256 is the target. No site here is a working qubit." },
];

// Prices and limits as listed on the Tvarit pricing page, December 2026.
export const plans = [
  {
    name: "Preview Trial",
    price: "Free",
    terms: "for 30 days",
    limits: ["24", "20,000", "200", "5", "None"],
    action: "Start free trial",
    path: "/register",
  },
  {
    name: "Open Academic",
    price: "Free",
    terms: "non-commercial, academic email",
    limits: ["20", "Not listed", "20", "10", "2"],
    action: "Sign up free",
    path: "/register",
  },
  {
    name: "Academia Plus",
    price: "$49",
    terms: "a month",
    limits: ["24", "20,000", "200", "25", "5"],
    action: "Choose Academia Plus",
    path: "/pricing",
  },
  {
    name: "Researcher",
    price: "$400",
    terms: "a month, one named user",
    limits: ["28", "50,000", "1,000", "200", "50"],
    action: "Choose Researcher",
    path: "/pricing",
  },
];
export const planLimits = [
  "Qubits per circuit",
  "Shots per circuit",
  "API calls a day",
  "Quick validations a month",
  "Engineering validations a month",
];

export const topics = [
  "Research collaboration",
  "Foundry and fabrication",
  "Packaging, cryogenics and control",
  "Institutional or strategic programme",
  "Tvarit access and support",
  "Media or general",
];
