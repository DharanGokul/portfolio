import { useState } from 'react';

type Props = { src: string; alt: string; className?: string };

// Falls back to a grainy dark panel if the remote image can't load.
export default function ProjectImage({ src, alt, className = '' }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div role="img" aria-label={alt} className="absolute inset-0 grain-dark" />;
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`absolute inset-0 w-full h-full object-cover ${className}`} />;
}
