type Props = { message: string; visible: boolean };

export default function Toast({ message, visible }: Props) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 right-6 z-[95] pointer-events-none transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      }`}
    >
      <div className="px-5 py-3.5 rounded-2xl bg-slate-950 text-white border border-blue-500/50 shadow-2xl flex items-center gap-3 font-mono text-xs">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
        <span>{message}</span>
      </div>
    </div>
  );
}
