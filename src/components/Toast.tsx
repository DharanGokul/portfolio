type Props = { message: string; visible: boolean };

export default function Toast({ message, visible }: Props) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[95] pointer-events-none transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      }`}
    >
      <div className="pill pill-dark !normal-case !font-sans !font-medium !tracking-normal !text-[13px] shadow-2xl" style={{ fontStretch: '100%' }}>
        {message}
      </div>
    </div>
  );
}
