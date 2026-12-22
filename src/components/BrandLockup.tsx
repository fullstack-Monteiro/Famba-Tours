import { COMPANY } from '../data/fambaData';

interface BrandLockupProps {
  size?: 'sm' | 'lg';
  pill?: boolean;
}

export function BrandLockup({ size = 'sm', pill = false }: BrandLockupProps) {
  const isLarge = size === 'lg';

  return (
    <span
      className={`inline-flex items-center shrink-0 max-w-full transition-colors duration-200 ${
        isLarge ? 'gap-2.5 sm:gap-3.5' : 'gap-2 sm:gap-2.5'
      } ${
        pill
          ? isLarge
            ? 'bg-white rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3 shadow-md'
            : 'bg-white/95 backdrop-blur-sm rounded-full pl-1 pr-3 sm:pr-4 py-1 shadow-md'
          : ''
      }`}
    >
      <span
        className={`inline-flex items-center justify-center rounded-full overflow-hidden bg-white shrink-0 ring-1 ring-black/10 ${
          isLarge
            ? 'w-11 h-11 sm:w-16 sm:h-16'
            : 'w-8 h-8 min-[380px]:w-9 min-[380px]:h-9 sm:w-10 sm:h-10'
        }`}
      >
        <img
          src={COMPANY.logo}
          alt="Logo Famba Tours"
          className="w-full h-full object-cover scale-[1.09]"
        />
      </span>

      <span className="flex flex-col items-start leading-none text-left min-w-0">
        <span
          className={`font-display font-bold tracking-[0.02em] uppercase whitespace-nowrap ${
            isLarge
              ? 'text-[19px] sm:text-[26px]'
              : 'text-[14px] min-[380px]:text-[16px] sm:text-[18px]'
          }`}
        >
          <span className="text-[#0C5A2C]">Famba</span>{' '}
          <span className="text-[#0B4CA8]">Tours</span>
        </span>
        <span
          className={`font-semibold uppercase whitespace-nowrap ${
            isLarge
              ? 'text-[7.5px] sm:text-[10px] tracking-[0.11em] sm:tracking-[0.14em] mt-1 sm:mt-1.5'
              : 'text-[6.2px] min-[380px]:text-[7px] sm:text-[8px] tracking-[0.1em] sm:tracking-[0.13em] mt-0.5'
          }`}
        >
          <span className="text-[#B31E2D]">Tourism</span>{' '}
          <span className="text-[#0C5A2C]">and</span>{' '}
          <span className="text-[#0B4CA8]">Culture</span>{' '}
          <span className="text-[#0A8CA8]">Agency</span>
        </span>
      </span>
    </span>
  );
}
