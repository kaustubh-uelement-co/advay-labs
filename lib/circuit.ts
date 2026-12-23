/** Ideal state-vector run of H on qubit 0 followed by a chain of CNOTs (Bell pair or GHZ state). */
export function runCircuit(qubits: number, shots: number): number[] {
  const size = 1 << qubits;
  const bit = (q: number) => 1 << (qubits - 1 - q);
  let state = new Array<number>(size).fill(0);
  state[0] = 1;

  const h = state.slice();
  for (let i = 0; i < size; i++) {
    if (i & bit(0)) continue;
    const j = i | bit(0);
    h[i] = Math.SQRT1_2 * (state[i] + state[j]);
    h[j] = Math.SQRT1_2 * (state[i] - state[j]);
  }
  state = h;

  for (let q = 0; q < qubits - 1; q++) {
    const next = state.slice();
    for (let i = 0; i < size; i++) if (i & bit(q)) next[i] = state[i ^ bit(q + 1)];
    state = next;
  }

  const counts = new Array<number>(size).fill(0);
  for (let s = 0; s < shots; s++) {
    let r = Math.random();
    let i = 0;
    while (i < size - 1 && (r -= state[i] ** 2) > 0) i++;
    counts[i]++;
  }
  return counts;
}
