import { useState } from 'react';
import { Users } from 'lucide-react';

interface AvatarProps {
  src?: string;
  name: string;
  isGroup?: boolean;
  accentColor?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ src, name, isGroup = false, accentColor, size = 'md' }: AvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const sizeClass =
    size === 'sm' ? 'w-9 h-9 text-xs' : size === 'lg' ? 'w-12 h-12 text-base' : 'w-10 h-10 text-sm';

  if (isGroup) {
    return (
      <div
        className={`${sizeClass} rounded-xl bg-blue-500/15 border border-blue-400/25 text-blue-300 flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        <Users className="w-4 h-4" />
      </div>
    );
  }

  if (!src || imgFailed) {
    const colorClass = accentColor || 'bg-slate-700/80 border-white/10 text-slate-200';
    return (
      <div
        className={`${sizeClass} rounded-xl border font-semibold flex items-center justify-center shrink-0 ${colorClass}`}
        aria-label={name}
      >
        {name.slice(0, 1)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} 프로필 사진`}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${sizeClass} rounded-xl object-cover border border-white/10 shrink-0 bg-slate-800`}
    />
  );
}
