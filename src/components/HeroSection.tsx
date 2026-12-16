import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_METRICS, MEDIA } from '../data/lrtData';

interface HeroSectionProps {
  onExpandImage: (src: string) => void;
}

export function HeroSection({ onExpandImage }: HeroSectionProps) {
  const [heroView, setHeroView] = useState<'render' | 'real'>('render');

  const activeImage = heroView === 'render' ? MEDIA.renderPerspective : MEDIA.realPerspective;
  const activeCaption =
    heroView === 'render'
      ? 'Phối cảnh hoàn thiện tuyến LRT chạy dọc dải phân cách trục ĐT.975 giữa thảm cỏ và hoa giấy.'
      : 'Ảnh thực tế tháng 12/2026: đoạn đường ray đôi đã phủ cỏ xanh, lắp lan can trắng dọc ĐT.975.';

  return (
    <section id="top" className="bg-[#FAFAF8]">
      {/* Full-bleed cinematic hero stage */}
      <div className="relative w-full min-h-[600px] lg:min-h-[690px] flex flex-col justify-end overflow-hidden bg-[#141718]">
        {/* Background Media with smooth crossfade */}
        <img
          src={MEDIA.renderPerspective}
          alt="Phối cảnh tuyến tàu điện nhẹ LRT Phú Quốc dọc đại lộ ĐT.975"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            heroView === 'render' ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <img
          src={MEDIA.realPerspective}
          alt="Thực tế công trường tuyến tàu điện nhẹ LRT Phú Quốc tháng 12/2026"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            heroView === 'real' ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Measured readability scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#101314]/92 via-[#101314]/52 to-[#101314]/15"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-5 md:px-8 pt-24 pb-10 md:pb-14">
          {/* Interactive View Switcher inside Hero Canvas */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-white/85 tracking-wide">
              <span>Chuyên đề hạ tầng</span>
              <span aria-hidden="true">·</span>
              <span>APEC 2027 Phú Quốc</span>
              <span aria-hidden="true">·</span>
              <span>Cập nhật tháng 12/2026</span>
            </div>

            <div
              role="group"
              aria-label="Chuyển đổi góc nhìn ảnh nền"
              className="inline-flex items-center p-1 rounded-md bg-[#101314]/70 backdrop-blur-md border border-white/15"
            >
              <button
                type="button"
                onClick={() => setHeroView('render')}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  heroView === 'render'
                    ? 'bg-[#42AE85] text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Phối cảnh ĐT.975
              </button>
              <button
                type="button"
                onClick={() => setHeroView('real')}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  heroView === 'real'
                    ? 'bg-[#98C44C] text-[#101314]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Thực tế công trường
              </button>
            </div>
          </div>

          {/* Editorial Display Headline */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[3.5rem] font-semibold text-white leading-[1.12] tracking-[-0.015em] max-w-4xl">
            Cận cảnh tuyến tàu điện nhẹ gần 9.000 tỷ đồng phục vụ APEC 2027
          </h1>

          {/* Lead Deck */}
          <p className="mt-5 text-base md:text-lg text-white/90 leading-relaxed max-w-2xl font-normal">
            Từ những đoạn đường ray đã lắp đặt đến thảm cỏ xanh và dải hoa giấy hai bên, tuyến tàu
            điện nhẹ (LRT) tại Phú Quốc vừa được Tổng Bí thư, Chủ tịch nước Tô Lâm thị sát đang từng
            bước định hình diện mạo, “băng băng” hướng đến APEC 2027.
          </p>

          {/* Bottom Action & Active Caption Bar */}
          <div className="mt-8 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs md:text-sm text-white/75 max-w-xl">
              {activeCaption}
            </p>
            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onExpandImage(activeImage)}
                className="text-xs font-semibold text-white/85 hover:text-[#FFCC00] underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
              >
                Phóng to ảnh hiện tại
              </button>
              <a
                href="#dien-mao"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs md:text-sm font-semibold text-[#101314] bg-[#FFCC00] hover:bg-[#ffd633] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                So sánh trước & sau
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Anchored Key Metrics Strip */}
      <div className="border-b border-[#E5E7E4] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#ECEEEB]">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <div
                  className="h-1 w-10 mb-3 rounded-xs"
                  style={{ backgroundColor: metric.accent }}
                  aria-hidden="true"
                />
                <dd className="font-mono text-2xl md:text-3xl font-semibold text-[#17191A] tabular-nums tracking-tight">
                  {metric.value}
                </dd>
                <dt className="mt-1 text-sm font-semibold text-[#2C3135]">{metric.label}</dt>
                <p className="mt-1 text-xs text-[#646B70]">{metric.detail}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
