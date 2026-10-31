import type { ReactNode } from 'react';
import { PROFILE } from '../data/content';

type Props = {
  children: ReactNode;
  tone?: 'dark' | 'light';
  tab?: string;
  className?: string;
  innerClassName?: string;
};

// The rounded "phone" frame with a notch tab in the top-right corner.
export default function PhoneCard({ children, tone = 'dark', tab = PROFILE.wordmark, className = '', innerClassName = '' }: Props) {
  return (
    <div className={`pcard ${className}`}>
      <div className={`pcard-inner ${tab ? 'has-tab' : ''} ${tone === 'dark' ? 'bg-[#0A0A0A] text-white' : 'bg-[#F7F7F5] text-[#0A0A0A]'} ${innerClassName}`}>
        {tab && <div className="pcard-tab">{tab}</div>}
        {children}
      </div>
    </div>
  );
}
