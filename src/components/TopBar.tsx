import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface TopBarProps {
  onOpenGallery: () => void;
}

const NAV_LINKS = [
  { href: '#thi-sat', label: 'Thị sát' },
  { href: '#dien-mao', label: 'So sánh diện mạo' },
  { href: '#lo-trinh', label: 'Lộ trình 17,59 km' },
  { href: '#tien-do', label: 'Tiến độ & Vốn' },
  { href: '#apec-2027', label: 'Cụm APEC 2027' },
];

export function TopBar({ onOpenGallery }: TopBarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAF8]/95 backdrop-blur-md border-b border-[#E5E7E4]">
      {/* Multi-tone palette reading progress hairline */}
      <div className="h-[3px] w-full bg-[#ECEEEB] overflow-hidden" aria-hidden="true">
        <div
          className="h-full origin-left transition-transform duration-100 ease-out"
          style={{
            transform: `scaleX(${scrollProgress / 100})`,
            background:
              'linear-gradient(90deg, #42AE85 0%, #98C44C 22%, #FFCC00 44%, #E1674C 64%, #AB69CE 82%, #24A4D3 100%)',
          }}
        />
      </div>

      {/* Strict 3-zone Top Bar Contract */}
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-lg md:text-xl font-bold tracking-tight text-[#17191A] whitespace-nowrap shrink-0"
        >
          LRT Phú Quốc
        </a>

        {/* Zone 2: 5 Single-line text navigation links */}
        <nav
          aria-label="Điều hướng chuyên mục"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A5054]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 border-b border-transparent hover:text-[#17191A] hover:border-[#42AE85] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenGallery}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs md:text-sm font-semibold text-white bg-[#17191A] hover:bg-[#42AE85] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Xem 14 ảnh thực địa
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Đóng danh mục' : 'Mở danh mục'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#17191A] hover:bg-[#ECEEEB] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5E7E4] bg-[#FAFAF8] px-5 py-4">
          <nav aria-label="Danh mục di động" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-sm font-medium text-[#2C3135] hover:text-[#42AE85] border-b border-[#ECEEEB] last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenGallery();
              }}
              className="mt-3 w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#17191A] hover:bg-[#42AE85] rounded-md transition-colors cursor-pointer"
            >
              Xem 14 ảnh thực địa
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
