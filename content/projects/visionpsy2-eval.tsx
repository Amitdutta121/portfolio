import Image from "next/image";
import clickExample from "@/public/gui_click_blender.png";

const h2 = "mt-10 text-lg font-semibold text-gray-950 dark:text-white";
const h3 = "mt-8 font-semibold text-gray-950 dark:text-white";
const p = "mt-3 leading-relaxed text-gray-700 dark:text-white/70";
const li = "mt-2 leading-relaxed text-gray-700 dark:text-white/70";
const a = "underline underline-offset-2 hover:text-gray-950 dark:hover:text-white";
const th = "px-3 py-2 text-left font-semibold text-gray-700 dark:text-white/80";
const td = "px-3 py-2 text-gray-700 dark:text-white/70";

// Accuracy (%). d850 / d490 = [difference vs. Qwen3.5-0.8B, 95% CI low, 95% CI high],
// paired bootstrap over questions.
const results = [
  { name: "CV-Bench", n: "2,638", v850: "79.6", v490: "76.8", qwen: "61.0", vendor: "–", d850: [18.5, 16.5, 20.6], d490: [15.7, 13.7, 17.9] },
  { name: "MMStar", n: "1,500", v850: "58.3", v490: "51.2", qwen: "48.9", vendor: "62.7", d850: [9.4, 6.7, 12.3], d490: [2.3, -0.7, 5.3] },
  { name: "ChartQA", n: "2,500", v850: "81.8", v490: "78.1", qwen: "74.2", vendor: "82.0", d850: [7.6, 6.1, 9.0], d490: [3.9, 2.4, 5.3] },
  { name: "HallusionBench", n: "951", v850: "70.7", v490: "64.8", qwen: "63.5", vendor: "–", d850: [7.2, 3.6, 10.7], d490: [1.3, -2.5, 4.8] },
  { name: "RealWorldQA", n: "765", v850: "67.3", v490: "65.0", qwen: "61.6", vendor: "68.4", d850: [5.8, 2.5, 9.2], d490: [3.4, -0.3, 7.1] },
  { name: "OCRBench", n: "1,000", v850: "83.8", v490: "79.3", qwen: "79.8", vendor: "85.0", d850: [4.0, 2.2, 5.9], d490: [-0.5, -2.8, 1.6] },
  { name: "CountBenchQA", n: "491", v850: "67.8", v490: "76.4", qwen: "75.8", vendor: "–", d850: [-7.9, -12.6, -3.5], d490: [0.6, -3.5, 4.7] },
];

function DifferenceChart() {
  const x = (v: number) => 345 + v * 14;
  const bottom = 50 + results.length * 44;

  return (
    <svg
      viewBox={`0 0 660 ${bottom + 42}`}
      className="mt-5 h-auto w-full min-w-[540px]"
      role="img"
      aria-label="Accuracy difference from Qwen3.5-0.8B with 95% confidence intervals. VisionPsy2-850M is ahead on six benchmarks, by 4.0 to 18.5 points, and behind on CountBenchQA by 7.9 points. VisionPsy2-490M is clearly ahead only on CV-Bench and ChartQA."
    >
      <circle cx={150} cy={14} r={5} className="fill-gray-900 dark:fill-white" />
      <text x={162} y={18} className="fill-gray-700 text-[12px] dark:fill-white/70">VisionPsy2-850M</text>
      <circle cx={290} cy={14} r={4.5} className="fill-white stroke-gray-500 dark:fill-gray-900 dark:stroke-white/60" strokeWidth={1.5} />
      <text x={302} y={18} className="fill-gray-700 text-[12px] dark:fill-white/70">VisionPsy2-490M</text>

      {[-10, 0, 10, 20].map((t) => (
        <g key={t}>
          <line x1={x(t)} y1={34} x2={x(t)} y2={bottom} className={t === 0 ? "stroke-gray-500 dark:stroke-white/50" : "stroke-gray-200 dark:stroke-white/10"} strokeWidth={t === 0 ? 1.5 : 1} />
          <text x={x(t)} y={bottom + 16} textAnchor="middle" className="fill-gray-500 text-[11px] dark:fill-white/50">{t > 0 ? `+${t}` : t}</text>
        </g>
      ))}
      <text x={x(5)} y={bottom + 35} textAnchor="middle" className="fill-gray-500 text-[11px] dark:fill-white/50">
        Accuracy points vs. Qwen3.5-0.8B (bars: 95% CI)
      </text>

      {results.map((r, i) => {
        const y = 56 + i * 44;
        return (
          <g key={r.name}>
            <text x={130} y={y + 10} textAnchor="end" className="fill-gray-800 text-[12px] font-medium dark:fill-white">{r.name}</text>
            <line x1={x(r.d850[1])} y1={y} x2={x(r.d850[2])} y2={y} className="stroke-gray-900 dark:stroke-white" strokeWidth={2} />
            <circle cx={x(r.d850[0])} cy={y} r={5} className="fill-gray-900 dark:fill-white" />
            <line x1={x(r.d490[1])} y1={y + 14} x2={x(r.d490[2])} y2={y + 14} className="stroke-gray-400 dark:stroke-white/50" strokeWidth={2} />
            <circle cx={x(r.d490[0])} cy={y + 14} r={4.5} className="fill-white stroke-gray-500 dark:fill-gray-900 dark:stroke-white/60" strokeWidth={1.5} />
          </g>
        );
      })}
    </svg>
  );
}

// ScreenSpot-v2 accuracy (%); ci = 95% CI of the gain over the starting model.
const clicks = [
  { name: "Starting model", acc: 72.6 },
  { name: "GRPO only", acc: 77.0, ci: [2.4, 6.7] },
  { name: "Supervised only", acc: 77.1, ci: [2.2, 7.0] },
  { name: "Supervised, then more supervised", acc: 78.2, ci: [3.3, 8.1] },
  { name: "Supervised, then GRPO", acc: 81.7, ci: [7.0, 11.4], best: true },
];

function ClickChart() {
  const x = (v: number) => 230 + (v - 70) * 26;
  const bottom = 16 + clicks.length * 38;

  return (
    <svg
      viewBox={`0 0 660 ${bottom + 42}`}
      className="mt-5 h-auto w-full min-w-[540px]"
      role="img"
      aria-label="ScreenSpot-v2 click accuracy: starting model 72.6%, GRPO only 77.0%, supervised only 77.1%, supervised then more supervised 78.2%, supervised then GRPO 81.7%."
    >
      {[70, 75, 80, 85].map((t) => (
        <g key={t}>
          <line x1={x(t)} y1={8} x2={x(t)} y2={bottom} className="stroke-gray-200 dark:stroke-white/10" />
          <text x={x(t)} y={bottom + 16} textAnchor="middle" className="fill-gray-500 text-[11px] dark:fill-white/50">{t}%</text>
        </g>
      ))}
      <line x1={x(72.6)} y1={8} x2={x(72.6)} y2={bottom} className="stroke-gray-500 dark:stroke-white/50" strokeDasharray="4 3" />
      <text x={x(77.5)} y={bottom + 35} textAnchor="middle" className="fill-gray-500 text-[11px] dark:fill-white/50">
        Correct clicks on ScreenSpot-v2 (bars: 95% CI of the gain)
      </text>
      {clicks.map((c, i) => {
        const y = 32 + i * 38;
        return (
          <g key={c.name}>
            <text x={215} y={y + 4} textAnchor="end" className={`text-[12px] ${c.best ? "fill-gray-950 font-semibold dark:fill-white" : "fill-gray-700 dark:fill-white/70"}`}>{c.name}</text>
            {c.ci && <line x1={x(72.6 + c.ci[0])} y1={y} x2={x(72.6 + c.ci[1])} y2={y} className={c.best ? "stroke-gray-900 dark:stroke-white" : "stroke-gray-400 dark:stroke-white/50"} strokeWidth={2} />}
            <circle cx={x(c.acc)} cy={y} r={5} className={c.best ? "fill-gray-900 dark:fill-white" : "fill-gray-500 dark:fill-gray-400"} />
            <text x={x(c.acc)} y={y - 10} textAnchor="middle" className="fill-gray-800 text-[11px] font-medium dark:fill-white">{c.acc.toFixed(1)}</text>
          </g>
        );
      })}
    </svg>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
      <table className="w-full min-w-[560px] border-collapse text-sm">
        <thead className="bg-gray-50 dark:bg-white/5">
          <tr>{head.map((h) => <th key={h} className={th}>{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-black/5 dark:divide-white/10">
          {rows.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => <td key={i} className={td}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ClickExample() {
  return (
    <figure className="mt-5">
      <div className="relative overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
        <Image src={clickExample} alt="Blender with the Add, Mesh, Primitives menu open" className="h-auto w-full" quality={95} />
        <svg viewBox="0 0 1070 535" className="absolute inset-0 h-full w-full" role="img" aria-label="Before training the model clicks empty space to the right of the menu. After training it clicks UV Sphere, the correct entry.">
          <rect x={386} y={433} width={189} height={27} fill="none" stroke="#4ade80" strokeWidth={3} />
          <circle cx={486} cy={449} r={9} fill="#4ade80" stroke="#052e16" strokeWidth={2} />
          <text x={374} y={455} textAnchor="end" fill="#4ade80" fontSize={26} fontWeight={600} stroke="#111" strokeWidth={5} paintOrder="stroke">After</text>
          <path d="M973 432 l18 18 m0 -18 l-18 18" stroke="#f87171" strokeWidth={5} />
          <text x={982} y={418} textAnchor="middle" fill="#f87171" fontSize={26} fontWeight={600} stroke="#111" strokeWidth={5} paintOrder="stroke">Before</text>
        </svg>
      </div>
      <figcaption className="mt-2 text-sm text-gray-500 dark:text-white/50">
        Instruction: &ldquo;Generate a spherical mesh.&rdquo; The green box is the correct target, UV
        Sphere. Cropped for display; the model saw the whole screen. Screenshot from{" "}
        <a className={a} href="https://huggingface.co/datasets/likaixin/ScreenSpot-Pro" target="_blank" rel="noopener noreferrer">ScreenSpot-Pro</a>.
      </figcaption>
    </figure>
  );
}

export default function VisionPsy2EvalContent() {
  return (
    <div>
      <h2 className={h2}>Result: 72.6% to 81.7% correct clicks</h2>
      <p className={p}>
        Given a screenshot and an instruction, the model returns the point to click. Supervised
        fine-tuning followed by reinforcement learning (GRPO) raised its accuracy by 9.1 points on
        the 1,272 tasks in ScreenSpot-v2. On seven general vision benchmarks, its average moved by
        only &minus;0.3 points (95% CI &minus;0.9 to 0.2), with no significant drop on any of them.
      </p>
      <ClickExample />
      <div className="overflow-x-auto">
        <ClickChart />
      </div>
      <p className={p}>
        <strong>Did RL itself help?</strong> To check, I trained a control that replaced the GRPO
        stage with the same number of extra supervised steps on the same examples. GRPO beat it by
        3.5 points (95% CI 2.0 to 4.9).
      </p>

      <h2 className={h2}>How I got there</h2>

      <h3 className={h3}>1. Evaluate: find what the model is bad at</h3>
      <p className={p}>
        I started with{" "}
        <a className={a} href="https://huggingface.co/qvac/VisionPsy2-850M" target="_blank" rel="noopener noreferrer">VisionPsy2</a>,
        a pair of small vision-language models that Tether AI Research built from Qwen3.5-0.8B. Its
        model card says the 850M beats its base on all 26 benchmarks tested. I reran four of those
        and added three that were not on the list, with 9,845 questions per model.
      </p>
      <div className="overflow-x-auto">
        <DifferenceChart />
      </div>
      <p className={p}>
        The 850M won six of seven, but lost 7.9 points on open-ended counting (CountBenchQA). Of its
        158 wrong answers there, 130 were too high.
      </p>
      <details className="mt-4">
        <summary className="cursor-pointer text-sm font-medium text-gray-700 dark:text-white/80">All scores and scoring notes</summary>
        <Table
          head={["Accuracy (%)", "Questions", "850M", "490M", "Qwen3.5-0.8B", "850M, as published"]}
          rows={results.map((r) => [r.name, r.n, r.v850, r.v490, r.qwen, r.vendor])}
        />
        <ul className="list-disc pl-5">
          <li className={li}>Published scores are the authors&apos; BF16 GGUF results; a dash means not reported.</li>
          <li className={li}>All models ran in llama.cpp with BF16 language weights, greedy decoding, and thinking off. VisionPsy2 used its released Q8 vision projector and Qwen used BF16.</li>
          <li className={li}>ChartQA depends on the scoring rule. VisionPsy2 often adds units, answering &ldquo;34.07 million&rdquo; where the key says &ldquo;34.07&rdquo;. I decided to accept those after seeing the outputs. Under strict matching the ranking flips: Qwen 74.1, 850M 70.8, 490M 63.7.</li>
          <li className={li}>The MMStar gap may be inflated: Qwen hit the 2,048-token limit on 144 questions, the 850M once.</li>
        </ul>
      </details>

      <h3 className={h3}>2. Repair: restore counting without training</h3>
      <p className={p}>
        Averaging the two language models&apos; weights 50/50 and restoring Qwen&apos;s vision encoder
        brought counting from 67.8 back to 75.8, level with Qwen. It is a trade: most other
        benchmarks fell 1 to 3 points, and the seven-benchmark average went from 72.8 to 72.3. This
        blend is the starting model for everything below.
      </p>

      <h3 className={h3}>3. Add a skill without losing the old ones</h3>
      <p className={p}>
        Next I trained a LoRA to turn handwritten math into LaTeX, raising exact matches from 31.2%
        to 45.5%. Merged into the model, it significantly hurt three of the seven benchmarks, so I
        kept it as an adapter that is switched on only for math. With it off, the answers matched
        the original on all 300 questions I checked.
      </p>

      <h3 className={h3}>4. Reinforcement learning: teach it to click</h3>
      <p className={p}>
        For each training screenshot the model makes eight attempts. An attempt earns 1 if it lands
        inside the target and 0 if not, and GRPO shifts the model toward the attempts that beat the
        group average. I wrote the training loop in PyTorch, with a LoRA on the language model and
        the vision encoder frozen, so it fits on one 10 GB RTX 3080. Two problems could have spoiled
        the result:
      </p>
      <ul className="list-disc pl-5">
        <li className={li}><strong>Reward hacking.</strong> My first reward only looked for two numbers, so the model drifted into malformed output such as <code className="break-words text-sm">{'{"point_2d": ["179, 412]'}</code>. It scored 77.1%, yet none of its 1,272 answers was valid JSON. Requiring valid JSON in the reward brought that to 100%.</li>
        <li className={li}><strong>Test leakage.</strong> The public training data contained 176 ScreenSpot test items and 9 near-copies. I removed them before training.</li>
      </ul>

      <h3 className={h3}>5. Stress test: professional software</h3>
      <p className={p}>
        ScreenSpot-Pro uses high-resolution screens from apps such as Blender, AutoCAD, and Excel,
        where the median target covers 0.03% of the screen. I tested 312 of its 1,581 tasks, 12 from
        each of 26 app sets.
      </p>
      <Table
        head={["Correct clicks (%)", "Starting model", "Supervised only", "Supervised + GRPO"]}
        rows={[
          ["Normal resolution (0.9 MP)", "10.6", "13.5", "17.3"],
          ["Two-pass zoom", "17.0", "26.0", "26.9"],
          ["High resolution (3.7 MP)", "29.5", "42.9", "44.9"],
          ["High resolution, text targets", "39.4", "63.7", "64.2"],
          ["High resolution, icon targets", "13.4", "9.2", "13.4"],
        ]}
      />
      <p className={p}>
        The skill carried over to apps and resolutions it was not trained on, but the gain is all in
        text targets; unlabeled icons did not improve. Here &ldquo;supervised only&rdquo; is the
        control from above. GRPO&apos;s edge over it is clear only at normal resolution.
      </p>

      <h2 className={h2}>Limits</h2>
      <ul className="list-disc pl-5">
        <li className={li}><strong>One training run per method.</strong> The intervals cover the test questions, not variation between runs.</li>
        <li className={li}><strong>GRPO ran out of variety.</strong> By the end, only about one in ten examples had both hits and misses among its eight attempts, so most taught it nothing.</li>
        <li className={li}><strong>The ScreenSpot-Pro scores are from a sample,</strong> so they are not comparable with the public leaderboard.</li>
        <li className={li}><strong>It clicks, but it does not plan.</strong> It handles one instruction at a time. Multi-step tasks, as in OSWorld, are the next goal.</li>
      </ul>
    </div>
  );
}
