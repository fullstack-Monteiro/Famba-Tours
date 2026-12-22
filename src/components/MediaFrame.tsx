import { useState } from 'react';
import { Compass } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  label?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  label,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#132B27] via-[#265640] to-[#3E7F5B] flex flex-col items-center justify-center text-white/85 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-7 h-7 mb-2 opacity-75" strokeWidth={1.5} />
        {label ? <span className="text-sm font-medium tracking-wide">{label}</span> : null}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E8EFED] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
