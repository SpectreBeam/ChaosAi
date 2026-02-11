// City Stress Monte Carlo Simulation Engine

export interface SimulationParams {
  numSimulations: number;
  alpha: number; // stress propagation factor
  beta: number;  // random shock factor
}

export interface SystemStress {
  name: string;
  emoji: string;
  avgStress: number;
  maxStress: number;
}

export interface ExtremeEvent {
  systems: string[];
  stressLevels: number[];
  severity: number;
}

export interface SimulationResult {
  collapseProbability: number;
  systemStresses: SystemStress[];
  extremeEvents: ExtremeEvent[];
  report: string;
}

const SYSTEMS = [
  { name: "Water Supply", emoji: "💧", baseStress: 0.3, vulnerability: 0.7 },
  { name: "Power Grid", emoji: "⚡", baseStress: 0.35, vulnerability: 0.8 },
  { name: "Traffic", emoji: "🚗", baseStress: 0.4, vulnerability: 0.5 },
  { name: "Hospital", emoji: "🏥", baseStress: 0.25, vulnerability: 0.9 },
  { name: "Climate", emoji: "🔥", baseStress: 0.45, vulnerability: 0.6 },
];

// Dependency matrix: how much stress from system i propagates to system j
const DEPENDENCIES: number[][] = [
  //  Water  Power  Traffic  Hospital  Climate
  [0.0,   0.3,   0.1,     0.5,      0.1],  // Water affects...
  [0.4,   0.0,   0.3,     0.6,      0.0],  // Power affects...
  [0.1,   0.1,   0.0,     0.3,      0.0],  // Traffic affects...
  [0.0,   0.0,   0.0,     0.0,      0.0],  // Hospital affects...
  [0.3,   0.2,   0.4,     0.2,      0.0],  // Climate affects...
];

function gaussianRandom(): number {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function runSingleSimulation(alpha: number, beta: number): number[] {
  const n = SYSTEMS.length;
  const stress = SYSTEMS.map(s => s.baseStress + beta * Math.abs(gaussianRandom()) * 0.3);

  // Cascading failure propagation (3 rounds)
  for (let round = 0; round < 3; round++) {
    const propagated = new Array(n).fill(0);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i !== j) {
          propagated[j] += alpha * DEPENDENCIES[i][j] * stress[i];
        }
      }
    }
    for (let i = 0; i < n; i++) {
      stress[i] = Math.min(1, stress[i] + propagated[i] * 0.3);
    }
  }

  // Add random shocks
  for (let i = 0; i < n; i++) {
    if (Math.random() < 0.1 * beta) {
      stress[i] = Math.min(1, stress[i] + 0.3 * Math.random());
    }
  }

  return stress;
}

export function runSimulation(params: SimulationParams): SimulationResult {
  const { numSimulations, alpha, beta } = params;
  const n = SYSTEMS.length;

  const allStresses: number[][] = [];
  let collapseCount = 0;

  for (let sim = 0; sim < numSimulations; sim++) {
    const stress = runSingleSimulation(alpha, beta);
    allStresses.push(stress);

    // Collapse = any system exceeds 0.85 stress
    if (stress.some(s => s > 0.85)) {
      collapseCount++;
    }
  }

  // Compute averages and max
  const systemStresses: SystemStress[] = SYSTEMS.map((sys, i) => {
    const stresses = allStresses.map(s => s[i]);
    const avg = stresses.reduce((a, b) => a + b, 0) / numSimulations;
    const max = Math.max(...stresses);
    return {
      name: sys.name,
      emoji: sys.emoji,
      avgStress: Math.round(avg * 100) / 100,
      maxStress: Math.round(max * 100) / 100,
    };
  });

  // Find top 3 extreme events (highest total stress)
  const simTotals = allStresses.map((s, idx) => ({
    total: s.reduce((a, b) => a + b, 0),
    idx,
  }));
  simTotals.sort((a, b) => b.total - a.total);

  const extremeEvents: ExtremeEvent[] = simTotals.slice(0, 3).map(({ idx }) => {
    const stress = allStresses[idx];
    const sorted = SYSTEMS.map((sys, i) => ({ sys, stress: stress[i] }))
      .sort((a, b) => b.stress - a.stress);
    return {
      systems: sorted.map(s => `${s.sys.emoji} ${s.sys.name}`),
      stressLevels: sorted.map(s => Math.round(s.stress * 100) / 100),
      severity: Math.round((stress.reduce((a, b) => a + b, 0) / SYSTEMS.length) * 100) / 100,
    };
  });

  const collapseProbability = Math.round((collapseCount / numSimulations) * 10000) / 100;

  // Generate report
  const report = generateReport(params, collapseProbability, systemStresses, extremeEvents);

  return { collapseProbability, systemStresses, extremeEvents, report };
}

function generateReport(
  params: SimulationParams,
  collapseProbability: number,
  systemStresses: SystemStress[],
  extremeEvents: ExtremeEvent[]
): string {
  const lines = [
    "═══════════════════════════════════════════════",
    "     🌆 CITY RESILIENCE SIMULATION REPORT",
    "═══════════════════════════════════════════════",
    "",
    `Date: ${new Date().toLocaleDateString()}`,
    `Simulations Run: ${params.numSimulations.toLocaleString()}`,
    `Stress Propagation Factor (α): ${params.alpha}`,
    `Random Shock Factor (β): ${params.beta}`,
    "",
    "───────────────────────────────────────────────",
    "  COLLAPSE PROBABILITY",
    "───────────────────────────────────────────────",
    `  ${collapseProbability}%`,
    "",
    "───────────────────────────────────────────────",
    "  AVERAGE STRESS PER SYSTEM",
    "───────────────────────────────────────────────",
    ...systemStresses.map(s =>
      `  ${s.emoji} ${s.name.padEnd(15)} Avg: ${(s.avgStress * 100).toFixed(1)}%  Max: ${(s.maxStress * 100).toFixed(1)}%`
    ),
    "",
    "───────────────────────────────────────────────",
    "  TOP 3 EXTREME EVENTS",
    "───────────────────────────────────────────────",
    ...extremeEvents.flatMap((e, i) => [
      `  Event #${i + 1} (Avg Severity: ${(e.severity * 100).toFixed(1)}%)`,
      ...e.systems.map((s, j) => `    ${s}: ${(e.stressLevels[j] * 100).toFixed(1)}%`),
      "",
    ]),
    "───────────────────────────────────────────────",
    "  MODEL DESCRIPTION",
    "───────────────────────────────────────────────",
    "  This simulation uses Monte Carlo methods to model",
    "  cascading failures across interconnected city systems.",
    "  Stress propagates through dependency networks with",
    "  random shocks representing extreme weather, equipment",
    "  failure, and demand surges.",
    "",
    "═══════════════════════════════════════════════",
  ];
  return lines.join("\n");
}

export const SYSTEM_DEPENDENCIES = [
  { from: "Climate", to: "Traffic", strength: 0.4 },
  { from: "Climate", to: "Water Supply", strength: 0.3 },
  { from: "Climate", to: "Power Grid", strength: 0.2 },
  { from: "Power Grid", to: "Water Supply", strength: 0.4 },
  { from: "Power Grid", to: "Hospital", strength: 0.6 },
  { from: "Power Grid", to: "Traffic", strength: 0.3 },
  { from: "Water Supply", to: "Hospital", strength: 0.5 },
  { from: "Traffic", to: "Hospital", strength: 0.3 },
];
