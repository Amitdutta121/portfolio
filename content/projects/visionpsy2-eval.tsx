const h2 = "mt-10 text-lg font-semibold text-gray-950 dark:text-white";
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
  { name: "HallusionBench", n: "951", v850: "70.7", v490: "64.8", qwen: "63.5", vendor: "–", d850: [7.2, 3.6, 10.7], d490: [1.3, -2.5, 4.8] },
  { name: "ChartQA", n: "2,500", v850: "81.1", v490: "77.4", qwen: "75.0", vendor: "82.0", d850: [6.2, 4.6, 7.6], d490: [2.4, 0.8, 4.1] },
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

export default function VisionPsy2EvalContent() {
  return (
    <div>
      <h2 className={h2}>The question</h2>
      <p className={p}>
        <a className={a} href="https://huggingface.co/qvac/VisionPsy2-850M" target="_blank" rel="noopener noreferrer">VisionPsy2</a>{" "}
        is a pair of vision-language models (850M and 490M parameters) that Tether AI Research
        built from Qwen3.5-0.8B to run on phones. The model card says the 850M beats its base
        model on all 26 benchmarks tested. I reran four of those and added three that were not on
        the list, to see whether the gains carry over to benchmarks the authors did not report.
      </p>

      <h2 className={h2}>Result: better at six of seven, worse at open-ended counting</h2>
      <div className="overflow-x-auto">
        <DifferenceChart />
      </div>
      <ul className="list-disc pl-5">
        <li className={li}><strong>The gains mostly carry over.</strong> The largest is on a benchmark the authors did not report: +18.5 points on CV-Bench, which tests spatial relations, depth, distance, and counting.</li>
        <li className={li}><strong>Open-ended counting regressed.</strong> The 850M fell 7.9 points on CountBenchQA. Of its 158 wrong answers, 130 were too high. It is not a blanket failure: on CV-Bench&apos;s multiple-choice counting questions it improved from 61.3 to 68.0.</li>
        <li className={li}><strong>The 490M roughly matches its base at a little over half the size.</strong> It is clearly ahead on CV-Bench and ChartQA, and the other five differences are within noise.</li>
      </ul>

      <div className="mt-5 overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead className="bg-gray-50 dark:bg-white/5">
            <tr>
              <th className={th}>Accuracy (%)</th>
              <th className={th}>Questions</th>
              <th className={th}>850M</th>
              <th className={th}>490M</th>
              <th className={th}>Qwen3.5-0.8B</th>
              <th className={th}>850M, as published</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5 dark:divide-white/10">
            {results.map((r) => (
              <tr key={r.name}>
                <td className={td}>{r.name}</td>
                <td className={td}>{r.n}</td>
                <td className={td}>{r.v850}</td>
                <td className={td}>{r.v490}</td>
                <td className={td}>{r.qwen}</td>
                <td className={td}>{r.vendor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={`${p} text-sm text-gray-500 dark:text-white/50`}>
        Published scores are the authors&apos; BF16 GGUF results; a dash means they did not report
        that benchmark.
      </p>

      <h2 className={h2}>Setup</h2>
      <p className={p}>
        All three models ran locally on an RTX 3080 through llama.cpp: BF16 language weights,
        greedy decoding, thinking off, and the same 9,845 questions each. VisionPsy2 used its
        released Q8 vision projector and Qwen used BF16. Confidence intervals come from a paired
        bootstrap over questions.
      </p>

      <h2 className={h2}>Where the numbers are soft</h2>
      <ul className="list-disc pl-5">
        <li className={li}><strong>ChartQA depends on the scoring rule.</strong> VisionPsy2 often adds units, answering &ldquo;34.07 million&rdquo; where the key says &ldquo;34.07&rdquo;. I decided to accept those after seeing the outputs. Under strict matching the ranking flips: Qwen 74.1, 850M 70.8, 490M 63.7.</li>
        <li className={li}><strong>The MMStar gap may be inflated.</strong> Qwen hit the 2,048-token limit on 144 questions; the 850M did so once.</li>
        <li className={li}><strong>Not tested.</strong> On-device speed, 4-bit builds, the other 22 published benchmarks, and training-data contamination.</li>
      </ul>
    </div>
  );
}
