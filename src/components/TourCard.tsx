import type { ReactNode } from 'react';
import { MapPin } from 'lucide-react';
import { MediaFrame } from './MediaFrame';

interface TourCardProps {
  image: string;
  imageAlt: string;
  title: string;
  metaRight?: string;
  location: string;
  ratingBadge?: ReactNode;
  description: string;
  priceLabel: string;
  priceSub?: string;
  actionLabel?: string;
  onAction: () => void;
}

export function TourCard({
  image,
  imageAlt,
  title,
  metaRight,
  location,
  ratingBadge,
  description,
  priceLabel,
  priceSub,
  actionLabel = 'Ver mais',
  onAction,
}: TourCardProps) {
  return (
    <article
      onClick={onAction}
      className="group cursor-pointer flex flex-col bg-white rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 border border-[#E2EAE6] shadow-[0_6px_20px_-14px_rgba(19,43,39,0.18)] hover:shadow-[0_12px_28px_-14px_rgba(19,43,39,0.22)] hover:border-[#BFD1C9] transition-[box-shadow,border-color] duration-200 min-w-0"
    >
      <MediaFrame
        src={image}
        alt={imageAlt}
        label={title}
        className="w-full aspect-[16/10] rounded-lg sm:rounded-xl"
        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />

      <div className="pt-2.5 sm:pt-3.5 flex-1 flex flex-col min-w-0">
        <div className="flex items-start justify-between gap-1.5 sm:gap-2">
          <h3 className="font-display text-[13px] sm:text-base font-medium leading-snug text-[#132B27] group-hover:text-[#3E7F5B] transition-colors break-words line-clamp-2">
            {title}
          </h3>
          {metaRight && (
            <span className="text-[10px] sm:text-xs font-medium text-[#4B5F5A] whitespace-nowrap shrink-0 mt-0.5 tabular-nums">
              {metaRight}
            </span>
          )}
        </div>

        <div className="mt-1 flex items-center gap-1 text-[11px] sm:text-xs text-[#4B5F5A]">
          <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#3E7F5B] shrink-0" strokeWidth={1.75} />
          <span className="truncate">{location}</span>
        </div>

        {ratingBadge && <div className="mt-1.5">{ratingBadge}</div>}

        <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs text-[#4B5F5A] leading-relaxed line-clamp-2">
          {description}
        </p>

        <div className="mt-auto pt-2.5 sm:pt-3.5">
          <div className="pt-2.5 sm:pt-3 border-t border-[#EBF0EE] flex flex-col items-stretch gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <div className="min-w-0">
              <span className="text-[11px] sm:text-[13px] font-semibold text-[#132B27] whitespace-nowrap">
                {priceLabel}
              </span>
              {priceSub && (
                <span className="ml-1 text-[10px] sm:text-xs text-[#4B5F5A] whitespace-nowrap">
                  {priceSub}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAction();
              }}
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#3E7F5B] text-white text-[11px] sm:text-xs font-semibold hover:bg-[#316649] transition-colors whitespace-nowrap shrink-0 text-center"
            >
              {actionLabel}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
