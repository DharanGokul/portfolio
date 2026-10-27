import { useState } from 'react';

type Props = { src: string; alt: string; className?: string };

// Falls back to a gradient panel if the remote image can't load.
export default function ProjectImage({ src, alt, className = '' }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div role="img" aria-label={alt} className="w-full h-full bg-gradient-to-br from-blue-700 via-indigo-600 to-slate-900" />;
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`w-full h-full object-cover ${className}`} />;
}
