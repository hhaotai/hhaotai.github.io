// Offline MMLU-Pro replay. Each row counts debates, including repeated questions.
// Source: https://github.com/hhaotai/LabPilot/blob/c41dd08d07b9d199054393d731eaa7fdb7406cc8/examples/rounds/REPORT.md
// earlyDelta counts additional correct answers compared with always running three rounds.
export const models = [
  { name: 'Qwen3-4B', n: 2161, skipped: 1826, earlyDelta: -4 },
  { name: 'Phi-4-mini', n: 2161, skipped: 1468, earlyDelta: 9 },
  { name: 'Llama-3.1-8B', n: 2003, skipped: 1004, earlyDelta: 3 },
  { name: 'Qwen3-8B', n: 200, skipped: 156, earlyDelta: 1 },
  { name: 'GPT-5.4-mini', n: 200, skipped: 184, earlyDelta: 0 },
  { name: 'Gemini 3-flash', n: 200, skipped: 193, earlyDelta: 0 },
];

const sum = (field: 'n' | 'skipped' | 'earlyDelta') =>
  models.reduce((total, row) => total + row[field], 0);

export const debates = sum('n');
export const skipped = sum('skipped');
export const fixedCorrect = 4021;
export const earlyCorrect = fixedCorrect + sum('earlyDelta');
export const count = (value: number) => value.toLocaleString('en-US');

// Xin Li, Mengbing Liu & Chau Yuen, DebateLedger (CC BY 4.0).
// Extracted votes in their recorded order. Ties resolve to the first option alphabetically.
// LabPilot replays both through round 3 because neither had unanimous round-2 votes.
const traceBase = 'https://huggingface.co/datasets/XINLI1997/DebateLedger/blob/6ec187b1f2cddfd6e129b444a2e6ea9c17385f4f/abc_exp/results';
export const question = { id: 10770, answer: 'C' };
export const traces = [
  {
    name: 'Qwen3-4B',
    source: `${traceBase}/debate_traces_vllm_qwen3-4b.jsonl#L1959`,
    rounds: [
      { votes: ['F', 'B', 'A'], decision: 'A' },
      { votes: ['C', 'F', 'F'], decision: 'F' },
      { votes: ['F', 'B', 'C'], decision: 'B' },
      { votes: ['C', 'C', 'F'], decision: 'C' },
    ],
  },
  {
    name: 'Phi-4-mini',
    source: `${traceBase}/debate_traces_vllm_phi-4-mini.jsonl#L1961`,
    rounds: [
      { votes: ['D', 'F', 'F'], decision: 'F' },
      { votes: ['B', 'C', 'D'], decision: 'B' },
      { votes: ['D', 'C', 'C'], decision: 'C' },
      { votes: ['C', 'D', 'D'], decision: 'D' },
    ],
  },
] as const;
