import { useState } from 'react';
import { DiagramKind } from '../types';

function PercentBarDiagram() {
  const [baseAmount, setBaseAmount] = useState(800);
  const presets = [240, 500, 800, 1200, 2400];

  const blocks = [
    { label: '100%', pct: 100, note: 'The full number' },
    { label: '50%', pct: 50, note: 'Cut in half (÷ 2)' },
    { label: '25%', pct: 25, note: 'Half of 50% (÷ 4)' },
    { label: '10%', pct: 10, note: 'Move dot left 1 step' },
    { label: '5%', pct: 5, note: 'Half of 10%' },
    { label: '1%', pct: 1, note: 'Move dot left 2 steps' },
  ];

  const formatPeso = (val: number) =>
    Number.isInteger(val) ? val.toLocaleString() : val.toFixed(2).replace(/\.00$/, '');

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Interactive Diagram
          </p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            No-Calculator Percent Building Blocks for{' '}
            <span className="font-mono text-blue-700 dark:text-blue-400 tabular-nums">
              {baseAmount.toLocaleString()}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Choose base number">
          {presets.map((val) => {
            const active = baseAmount === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => setBaseAmount(val)}
                className={`px-2.5 py-1.5 min-h-[36px] text-xs font-mono tabular-nums rounded border transition-colors ${
                  active
                    ? 'bg-blue-700 text-white border-blue-700 dark:bg-blue-600 dark:border-blue-600'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-blue-500'
                }`}
              >
                {val.toLocaleString()}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        {blocks.map((b) => {
          const result = (baseAmount * b.pct) / 100;
          return (
            <div key={b.label} className="grid grid-cols-12 items-center gap-2 sm:gap-3">
              <div className="col-span-3 sm:col-span-2 font-mono text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                {b.label}
              </div>
              <div className="col-span-6 sm:col-span-6">
                <div className="h-6 w-full rounded bg-slate-200/80 dark:bg-slate-800 overflow-hidden relative">
                  <div
                    className="h-full bg-blue-700 dark:bg-blue-500 transition-all duration-300"
                    style={{ width: `${Math.max(b.pct, 3)}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{b.note}</p>
              </div>
              <div className="col-span-3 sm:col-span-4 text-right font-mono text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {formatPeso(result)}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        Try building <span className="font-mono font-semibold">15%</span> of{' '}
        <span className="font-mono tabular-nums">{baseAmount.toLocaleString()}</span>: add{' '}
        <span className="font-mono tabular-nums">10% ({formatPeso(baseAmount * 0.1)})</span> +{' '}
        <span className="font-mono tabular-nums">5% ({formatPeso(baseAmount * 0.05)})</span> ={' '}
        <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
          {formatPeso(baseAmount * 0.15)}
        </span>
        .
      </p>
    </div>
  );
}

function FractionPizzaDiagram() {
  const [cuts, setCuts] = useState<2 | 4 | 8>(4);
  const shaded = cuts / 2;

  const radius = 58;
  const cx = 70;
  const cy = 70;

  const slices = Array.from({ length: cuts }, (_, i) => {
    const startAngle = (i * 2 * Math.PI) / cuts - Math.PI / 2;
    const endAngle = ((i + 1) * 2 * Math.PI) / cuts - Math.PI / 2;
    const x1 = cx + radius * Math.cos(startAngle);
    const y1 = cy + radius * Math.sin(startAngle);
    const x2 = cx + radius * Math.cos(endAngle);
    const y2 = cy + radius * Math.sin(endAngle);
    const largeArc = (2 * Math.PI) / cuts > Math.PI ? 1 : 0;
    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    return { d, isShaded: i < shaded };
  });

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Interactive Diagram
          </p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            Same Half, Different Slice Sizes
          </p>
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label="Choose number of slices">
          {([2, 4, 8] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setCuts(n)}
              className={`px-3 py-1.5 min-h-[36px] text-xs font-mono rounded border transition-colors ${
                cuts === n
                  ? 'bg-blue-700 text-white border-blue-700 dark:bg-blue-600 dark:border-blue-600'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-blue-500'
              }`}
            >
              {n} slices
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        <svg
          viewBox="0 0 140 140"
          className="w-36 h-36 shrink-0"
          role="img"
          aria-label={`Circle divided into ${cuts} equal slices with ${shaded} shaded`}
        >
          {slices.map((s, idx) => (
            <path
              key={idx}
              d={s.d}
              className={
                s.isShaded
                  ? 'fill-blue-600 dark:fill-blue-500 stroke-white dark:stroke-slate-900'
                  : 'fill-slate-200 dark:fill-slate-700 stroke-white dark:stroke-slate-900'
              }
              strokeWidth="2"
            />
          ))}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            className="fill-none stroke-slate-400 dark:stroke-slate-500"
            strokeWidth="1.5"
          />
        </svg>

        <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          <p className="font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
            {shaded} / {cuts}{' '}
            <span className="text-base font-normal text-slate-500 dark:text-slate-400">
              = 1 / 2 (50%)
            </span>
          </p>
          <p>
            <strong className="text-slate-900 dark:text-slate-100">Bottom number ({cuts}):</strong>{' '}
            How many equal slices make one whole pizza.
          </p>
          <p>
            <strong className="text-slate-900 dark:text-slate-100">Top number ({shaded}):</strong>{' '}
            How many slices are shaded right now.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Even when you cut the pizza into smaller pieces, the blue shaded amount stays exactly half.
          </p>
        </div>
      </div>
    </div>
  );
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function lcm(a: number, b: number): number {
  return (a * b) / gcd(a, b);
}

function WorkRateDiagram() {
  const [anaHours, setAnaHours] = useState(4);
  const [benHours, setBenHours] = useState(6);

  const totalJob = lcm(anaHours, benHours);
  const anaRate = totalJob / anaHours;
  const benRate = totalJob / benHours;
  const togetherRate = anaRate + benRate;
  const togetherHours = totalJob / togetherRate;
  const fastest = Math.min(anaHours, benHours);

  const formatHours = (h: number) => {
    const whole = Math.floor(h);
    const mins = Math.round((h - whole) * 60);
    if (mins === 0) return `${whole} hr${whole === 1 ? '' : 's'}`;
    if (whole === 0) return `${mins} mins`;
    return `${whole} hr${whole === 1 ? '' : 's'} ${mins} mins`;
  };

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 p-4 sm:p-5">
      <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
        Interactive Diagram
      </p>
      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5 mb-4">
        Zero-Fraction Work Problem (The Pages Method)
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-md p-3">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-800 dark:text-slate-200">Ana alone</span>
            <span className="font-mono font-bold text-blue-700 dark:text-blue-400 tabular-nums">
              {anaHours} hrs
            </span>
          </div>
          <input
            type="range"
            min={2}
            max={12}
            step={1}
            value={anaHours}
            onChange={(e) => setAnaHours(Number(e.target.value))}
            aria-label="Ana hours alone"
            className="w-full accent-blue-700 dark:accent-blue-500"
          />
        </div>

        <div className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-md p-3">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-800 dark:text-slate-200">Ben alone</span>
            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {benHours} hrs
            </span>
          </div>
          <input
            type="range"
            min={2}
            max={12}
            step={1}
            value={benHours}
            onChange={(e) => setBenHours(Number(e.target.value))}
            aria-label="Ben hours alone"
            className="w-full accent-emerald-700 dark:accent-emerald-500"
          />
        </div>
      </div>

      <div className="font-mono text-xs sm:text-sm space-y-2 text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-md p-3.5 tabular-nums">
        <p>1. Pick an easy total job (LCM of {anaHours} & {benHours}): <strong>{totalJob} pages</strong></p>
        <p>2. Ana&apos;s speed: {totalJob} ÷ {anaHours} = <strong className="text-blue-700 dark:text-blue-400">{anaRate} pages/hr</strong></p>
        <p>3. Ben&apos;s speed: {totalJob} ÷ {benHours} = <strong className="text-emerald-700 dark:text-emerald-400">{benRate} pages/hr</strong></p>
        <p>4. Working together: {anaRate} + {benRate} = <strong>{togetherRate} pages/hr</strong></p>
        <p className="pt-2 border-t border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100">
          Time together: {totalJob} ÷ {togetherRate} = <strong>{formatHours(togetherHours)}</strong>
        </p>
      </div>

      <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
        Common-sense check: Together ({formatHours(togetherHours)}) is always faster than the fastest person alone ({fastest} hrs).
      </p>
    </div>
  );
}

function VennLogicDiagram() {
  const [mode, setMode] = useState<'all' | 'some' | 'no'>('some');

  const copy = {
    all: {
      title: 'All Clerks are Employees',
      rule: 'Draw the small circle completely inside the big circle.',
      note: 'If you are inside Clerks, you are automatically inside Employees. Reverse is NOT always true.',
    },
    some: {
      title: 'Some Clerks are Runners',
      rule: 'Overlap the two circles slightly. The star (★) is the guaranteed overlap.',
      note: 'It does NOT guarantee that ALL Clerks run, or that NO Clerks run.',
    },
    no: {
      title: 'No Clerks are Robots',
      rule: 'Keep the two circles completely separated with zero overlap.',
      note: 'Nothing inside Clerks can ever step inside Robots.',
    },
  }[mode];

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Interactive Diagram
          </p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            3 Circle Patterns You Need for Logic Problems
          </p>
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label="Choose circle rule">
          {(['all', 'some', 'no'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 min-h-[36px] text-xs font-mono uppercase rounded border transition-colors ${
                mode === m
                  ? 'bg-blue-700 text-white border-blue-700 dark:bg-blue-600 dark:border-blue-600'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-blue-500'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-5">
        <svg viewBox="0 0 260 120" className="w-64 h-30 shrink-0" role="img" aria-label={copy.title}>
          {mode === 'all' && (
            <>
              <circle cx="130" cy="60" r="52" className="fill-blue-100/70 dark:fill-blue-950/60 stroke-blue-700 dark:stroke-blue-400" strokeWidth="2" />
              <circle cx="130" cy="68" r="28" className="fill-emerald-100/80 dark:fill-emerald-950/70 stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2" />
              <text x="130" y="28" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-semibold">Employees</text>
              <text x="130" y="72" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Clerks</text>
            </>
          )}
          {mode === 'some' && (
            <>
              <circle cx="102" cy="60" r="46" className="fill-blue-200/50 dark:fill-blue-900/40 stroke-blue-700 dark:stroke-blue-400" strokeWidth="2" />
              <circle cx="158" cy="60" r="46" className="fill-emerald-200/50 dark:fill-emerald-900/40 stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2" />
              <text x="80" y="64" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Clerks</text>
              <text x="130" y="65" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[16px] font-bold">★</text>
              <text x="180" y="64" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Runners</text>
            </>
          )}
          {mode === 'no' && (
            <>
              <circle cx="72" cy="60" r="42" className="fill-blue-100/70 dark:fill-blue-950/60 stroke-blue-700 dark:stroke-blue-400" strokeWidth="2" />
              <circle cx="188" cy="60" r="42" className="fill-rose-100/70 dark:fill-rose-950/50 stroke-rose-700 dark:stroke-rose-400" strokeWidth="2" />
              <text x="72" y="64" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Clerks</text>
              <text x="130" y="64" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[12px] font-mono">GAP</text>
              <text x="188" y="64" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Robots</text>
            </>
          )}
        </svg>

        <div className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
          <p className="font-semibold text-slate-900 dark:text-slate-100">{copy.title}</p>
          <p>{copy.rule}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{copy.note}</p>
        </div>
      </div>
    </div>
  );
}

function WorkingDaysCalendarDiagram() {
  const weeks = [
    {
      label: 'Week 1',
      days: [
        { d: 'Mon', n: 1, work: true },
        { d: 'Tue', n: 2, work: true },
        { d: 'Wed', n: 3, work: true },
        { d: 'Thu', n: 4, work: true },
        { d: 'Fri', n: 5, work: true },
        { d: 'Sat', n: 6, work: false },
        { d: 'Sun', n: 7, work: false },
      ],
    },
    {
      label: 'Week 2',
      days: [
        { d: 'Mon', n: 8, work: true },
        { d: 'Tue', n: 9, work: true },
        { d: 'Wed', n: 10, work: true },
        { d: 'Thu', n: 11, work: true },
        { d: 'Fri', n: 12, work: true },
        { d: 'Sat', n: 13, work: false },
        { d: 'Sun', n: 14, work: false },
      ],
    },
    {
      label: 'Week 3',
      days: [
        { d: 'Mon', n: 15, work: true },
        { d: 'Tue', n: 16, work: true },
        { d: 'Wed', n: 17, work: true },
        { d: 'Thu', n: 18, work: true },
        { d: 'Fri', n: 19, work: true },
        { d: 'Sat', n: 20, work: false },
        { d: 'Sun', n: 21, work: false },
      ],
    },
  ];

  let count = 0;

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 p-4 sm:p-5">
      <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
        Visual Calendar Guide
      </p>
      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5 mb-3">
        15 Working Days = 19 Calendar Days (Skip Weekends)
      </p>

      <div className="overflow-x-auto">
        <div className="min-w-[440px] space-y-2">
          {weeks.map((week) => (
            <div key={week.label} className="grid grid-cols-8 gap-1.5 items-center">
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{week.label}</span>
              {week.days.map((day) => {
                if (day.work) count += 1;
                return (
                  <div
                    key={day.n}
                    className={`rounded border px-1.5 py-2 text-center font-mono tabular-nums ${
                      day.work
                        ? 'bg-blue-700 text-white border-blue-700 dark:bg-blue-600 dark:border-blue-600'
                        : 'bg-slate-200/70 text-slate-500 border-slate-300 dark:bg-slate-800 dark:text-slate-500 dark:border-slate-700'
                    }`}
                  >
                    <div className="text-[10px] opacity-90">{day.d}</div>
                    <div className="text-xs font-bold">{day.work ? `Day ${count}` : 'Off'}</div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
        Under <span className="font-semibold">R.A. 6713</span>, public officials must act on letters and requests within{' '}
        <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">15 working days</span> (Mon–Fri only, excluding holidays).
      </p>
    </div>
  );
}

function NeighborRuleDiagram() {
  const [swapped, setSwapped] = useState(false);

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Interactive Diagram
          </p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            The Neighbor Rule for Neither...Nor
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSwapped((prev) => !prev)}
          className="px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded border border-blue-700 text-blue-700 dark:text-blue-300 dark:border-blue-500 hover:bg-blue-700 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-colors"
        >
          Swap Subject Order
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-md p-4">
        <p className="text-base sm:text-lg leading-relaxed text-slate-800 dark:text-slate-200">
          Neither{' '}
          <span className="text-slate-500 dark:text-slate-400 line-through decoration-slate-400/70">
            {swapped ? 'the clerk' : 'the supervisors'}
          </span>{' '}
          nor{' '}
          <span className="font-bold text-blue-700 dark:text-blue-400 underline decoration-2 underline-offset-4">
            {swapped ? 'the supervisors' : 'the clerk'}
          </span>{' '}
          <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded">
            {swapped ? 'were' : 'was'}
          </span>{' '}
          present at the briefing.
        </p>

        <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Look ONLY at the subject sitting right next to the verb:{' '}
          <strong className="text-slate-900 dark:text-slate-100">
            {swapped ? '"the supervisors" (plural) → use "were"' : '"the clerk" (singular) → use "was"'}
          </strong>
          . Ignore the earlier subject completely!
        </p>
      </div>
    </div>
  );
}

export function VisualDiagram({ kind }: { kind: DiagramKind }) {
  switch (kind) {
    case 'percent-bar':
      return <PercentBarDiagram />;
    case 'fraction-pizza':
      return <FractionPizzaDiagram />;
    case 'work-rate':
      return <WorkRateDiagram />;
    case 'venn-logic':
      return <VennLogicDiagram />;
    case 'working-days-calendar':
      return <WorkingDaysCalendarDiagram />;
    case 'neighbor-rule':
      return <NeighborRuleDiagram />;
    default:
      return null;
  }
}
