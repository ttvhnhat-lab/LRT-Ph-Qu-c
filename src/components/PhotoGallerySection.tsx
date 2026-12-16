import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PHOTO_ARCHIVE, type PhotoItem } from '../data/lrtData';
import { EditorialImage } from './EditorialImage';

interface PhotoGallerySectionProps {
  lightboxSrc: string | null;
  onOpenLightbox: (src: string) => void;
  onCloseLightbox: () => void;
}

const FILTERS: { id: 'all' | PhotoItem['category']; label: string }[] = [
  { id: 'all', label: 'Tất cả (14)' },
  { id: 'thi-sat', label: 'Chuyến thị sát' },
  { id: 'cong-truong', label: 'Công trường' },
  { id: 'canh-quan', label: 'Cảnh quan & Phối cảnh' },
  { id: 'apec', label: 'Cụm APEC 2027' },
];

export function PhotoGallerySection({
  lightboxSrc,
  onOpenLightbox,
  onCloseLightbox,
}: PhotoGallerySectionProps) {
  const [filter, setFilter] = useState<'all' | PhotoItem['category']>('all');

  const visiblePhotos =
    filter === 'all' ? PHOTO_ARCHIVE : PHOTO_ARCHIVE.filter((item) => item.category === filter);

  const activeLightboxIndex = lightboxSrc
    ? PHOTO_ARCHIVE.findIndex((p) => p.src === lightboxSrc)
    : -1;
  const activePhoto = activeLightboxIndex >= 0 ? PHOTO_ARCHIVE[activeLightboxIndex] : null;

  const goPrev = () => {
    if (activeLightboxIndex < 0) return;
    const prevIdx = (activeLightboxIndex - 1 + PHOTO_ARCHIVE.length) % PHOTO_ARCHIVE.length;
    onOpenLightbox(PHOTO_ARCHIVE[prevIdx].src);
  };

  const goNext = () => {
    if (activeLightboxIndex < 0) return;
    const nextIdx = (activeLightboxIndex + 1) % PHOTO_ARCHIVE.length;
    onOpenLightbox(PHOTO_ARCHIVE[nextIdx].src);
  };

  useEffect(() => {
    if (!lightboxSrc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <>
      <section id="thu-vien" className="py-16 md:py-24 bg-[#FAFAF8] border-t border-[#E5E7E4]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-10">
          {/* Header & Category Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#AB69CE] tracking-wide">
                06 · Hồ sơ hình ảnh thực địa & phối cảnh
              </p>
              <h2 className="mt-2 font-serif text-3xl md:text-4xl font-semibold text-[#17191A]">
                Trọn bộ 14 tư liệu ảnh tuyến LRT Phú Quốc
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Lọc thư viện ảnh theo chủ đề"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#ECEEEB] self-start"
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#17191A] shadow-xs'
                        : 'text-[#52585D] hover:text-[#17191A]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Curated Responsive Editorial Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePhotos.map((photo, idx) => (
              <figure key={photo.id} className="flex flex-col gap-2.5">
                <EditorialImage
                  src={photo.src}
                  alt={photo.title}
                  containerClassName="aspect-[16/10] rounded-md border border-[#E5E7E4]"
                  onExpand={() => onOpenLightbox(photo.src)}
                />
                <figcaption className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#646B70]">
                    <span className="font-mono tabular-nums">
                      Ảnh {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{photo.categoryLabel}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#17191A] leading-snug">
                    {photo.title}
                  </div>
                  <p className="text-xs text-[#52585D] leading-relaxed line-clamp-2">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Accessible Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#0D1012]/95 backdrop-blur-sm flex flex-col justify-between p-4 md:p-8"
          onClick={onCloseLightbox}
        >
          {/* Top Bar */}
          <div
            className="max-w-[1200px] w-full mx-auto flex items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs md:text-sm text-white/80">
              <span className="font-mono tabular-nums font-semibold text-[#FFCC00]">
                {String(activeLightboxIndex + 1).padStart(2, '0')} / {PHOTO_ARCHIVE.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activePhoto.categoryLabel}</span>
            </div>

            <button
              type="button"
              onClick={onCloseLightbox}
              aria-label="Đóng trình xem ảnh"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image Stage with Prev/Next Controls */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Ảnh trước"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors mr-4 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] max-w-full object-contain rounded-md shadow-2xl"
            />

            <button
              type="button"
              onClick={goNext}
              aria-label="Ảnh tiếp theo"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors ml-4 shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Caption & Mobile Nav */}
          <div
            className="max-w-3xl w-full mx-auto text-center space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-lg md:text-xl font-semibold text-white">
              {activePhoto.title}
            </h3>
            <p className="text-xs md:text-sm text-white/80 leading-relaxed">
              {activePhoto.caption}
            </p>
            <div className="flex sm:hidden items-center justify-center gap-4 pt-1">
              <button
                type="button"
                onClick={goPrev}
                className="px-4 py-2 text-xs font-semibold text-white bg-white/15 rounded-md"
              >
                Ảnh trước
              </button>
              <button
                type="button"
                onClick={goNext}
                className="px-4 py-2 text-xs font-semibold text-white bg-white/15 rounded-md"
              >
                Ảnh tiếp
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
