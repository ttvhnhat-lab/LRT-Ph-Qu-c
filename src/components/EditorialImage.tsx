import { useState } from 'react';
import { Maximize2, TrainFront } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  onExpand?: () => void;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  onExpand,
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#EBECE9] ${containerClassName} ${
        onExpand ? 'group cursor-zoom-in' : ''
      }`}
      onClick={onExpand}
      role={onExpand ? 'button' : undefined}
      tabIndex={onExpand ? 0 : undefined}
      aria-label={onExpand ? `Phóng to ảnh: ${alt}` : undefined}
      onKeyDown={
        onExpand
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onExpand();
              }
            }
          : undefined
      }
    >
      {failed ? (
        <div className="flex flex-col items-center justify-center w-full h-full min-h-[220px] p-6 text-center bg-gradient-to-br from-[#42AE85]/15 via-[#24A4D3]/10 to-[#98C44C]/15 text-[#374151]">
          <TrainFront className="w-8 h-8 mb-3 text-[#42AE85]" strokeWidth={1.5} />
          <p className="text-sm font-medium max-w-xs">{alt}</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className={`${className} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            onExpand ? 'group-hover:scale-[1.02]' : ''
          }`}
        />
      )}

      {onExpand && !failed && (
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#17191A]/75 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200"
        >
          <Maximize2 className="w-4 h-4" />
        </span>
      )}
    </div>
  );
}
