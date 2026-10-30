/*
 * Organic wave edge for section transitions: a translucent back wave that drifts slowly and a solid
 * front wave. `fill` is the colour of the neighbouring section the wave cuts into.
 */
type Props = { position: 'top' | 'bottom'; fill?: string; className?: string };

export default function WaveEdge({ position, fill = '#F4F4F2', className = '' }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-[1] h-[64px] sm:h-[110px] overflow-hidden ${position === 'top' ? 'top-0 rotate-180' : 'bottom-0'} ${className}`}
    >
      <svg className="wave-drift absolute bottom-0 left-0 h-full w-[200%]" viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path
          d="M0 70 C 240 20 480 110 720 62 C 960 14 1200 100 1440 70 C 1680 20 1920 110 2160 62 C 2400 14 2640 100 2880 70 V120 H0 Z"
          fill={fill}
          opacity="0.45"
        />
      </svg>
      <svg className="absolute bottom-0 left-0 h-full w-full" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d="M0 84 C 220 40 420 112 700 78 C 960 46 1180 104 1440 66 V120 H0 Z" fill={fill} />
      </svg>
    </div>
  );
}
