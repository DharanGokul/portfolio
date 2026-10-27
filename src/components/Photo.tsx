import { useEffect, useState } from 'react';

type Props = { src: string; alt: string; className?: string; monogramClass?: string };

// Shows the portrait, or a "DG" monogram if the image is missing or fails to load.
export default function Photo({ src, alt, className = '', monogramClass = 'text-lg' }: Props) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative z-10 w-full h-full flex items-center justify-center font-display font-black text-blue-700 ${monogramClass}`}
      >
        DG
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}
