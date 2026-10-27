// Full class strings so Tailwind's JIT can see them.
export type Tone = 'blue' | 'indigo' | 'purple' | 'emerald' | 'amber' | 'rose' | 'sky';

export const TONES: Record<Tone, { pill: string; text: string; label: string; chip: string; solid: string }> = {
  blue: { pill: 'bg-blue-50 text-blue-800', text: 'text-blue-600', label: 'text-blue-700', chip: 'bg-blue-50 text-blue-800 border-blue-200', solid: 'bg-blue-600' },
  indigo: { pill: 'bg-indigo-50 text-indigo-800', text: 'text-indigo-600', label: 'text-indigo-700', chip: 'bg-indigo-50 text-indigo-800 border-indigo-200', solid: 'bg-indigo-600' },
  purple: { pill: 'bg-purple-50 text-purple-800', text: 'text-purple-600', label: 'text-purple-700', chip: 'bg-purple-50 text-purple-800 border-purple-200', solid: 'bg-purple-600' },
  emerald: { pill: 'bg-emerald-50 text-emerald-800', text: 'text-emerald-600', label: 'text-emerald-700', chip: 'bg-emerald-50 text-emerald-800 border-emerald-200', solid: 'bg-emerald-600' },
  amber: { pill: 'bg-amber-50 text-amber-800', text: 'text-amber-600', label: 'text-amber-700', chip: 'bg-amber-50 text-amber-800 border-amber-200', solid: 'bg-amber-600' },
  rose: { pill: 'bg-rose-50 text-rose-800', text: 'text-rose-600', label: 'text-rose-700', chip: 'bg-rose-50 text-rose-800 border-rose-200', solid: 'bg-rose-600' },
  sky: { pill: 'bg-sky-50 text-sky-800', text: 'text-sky-600', label: 'text-sky-700', chip: 'bg-sky-50 text-sky-800 border-sky-200', solid: 'bg-sky-600' },
};

// Dark-card variants of the pill/metric colours.
export const DARK_TONES: Partial<Record<Tone, { pill: string; text: string }>> = {
  emerald: { pill: 'bg-emerald-500/20 text-emerald-300', text: 'text-emerald-400' },
  amber: { pill: 'bg-amber-500/20 text-amber-300', text: 'text-amber-400' },
  blue: { pill: 'bg-blue-500/20 text-blue-300', text: 'text-sky-400' },
};
