import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { COMPARISON_PAIRS } from '../data/lrtData';

interface BeforeAfterSliderProps {
  onExpandImage: (src: string) => void;
}

export function BeforeAfterSlider({ onExpandImage }: BeforeAfterSliderProps) {
  const [activePairId, setActivePairId] = useState<string>(COMPARISON_PAIRS[0].id);
  const [position, setPosition] = useState<number>(50);
  const [dragging, setDragging] = useState<boolean>(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const pair = COMPARISON_PAIRS.find((p) => p.id === activePairId) ?? COMPARISON_PAIRS[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(98, Math.max(2, rawPct));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(2, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(98, p + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(5);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(95);
    }
  };

  return (
    <div className="space-y-6">
      {/* Angle Selector + Quick Jump Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Chọn góc nhìn so sánh"
          className="inline-flex items-center p-1 rounded-lg bg-[#ECEEEB] self-start"
        >
          {COMPARISON_PAIRS.map((item) => {
            const active = item.id === activePairId;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActivePairId(item.id);
                  setPosition(50);
                }}
                className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#17191A] shadow-xs'
                    : 'text-[#52585D] hover:text-[#17191A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs font-medium">
          <span className="text-[#646B70] hidden sm:inline">Chuyển nhanh:</span>
          <button
            type="button"
            onClick={() => setPosition(92)}
            className="px-3 py-1.5 rounded-md border border-[#DCE0DC] bg-white hover:border-[#42AE85] text-[#17191A] transition-colors whitespace-nowrap cursor-pointer"
          >
            Thực tế 12/2026
          </button>
          <button
            type="button"
            onClick={() => setPosition(50)}
            className="px-3 py-1.5 rounded-md border border-[#DCE0DC] bg-white hover:border-[#24A4D3] text-[#17191A] transition-colors whitespace-nowrap cursor-pointer"
          >
            50 / 50
          </button>
          <button
            type="button"
            onClick={() => setPosition(8)}
            className="px-3 py-1.5 rounded-md border border-[#DCE0DC] bg-white hover:border-[#AB69CE] text-[#17191A] transition-colors whitespace-nowrap cursor-pointer"
          >
            Phối cảnh hoàn thiện
          </button>
        </div>
      </div>

      {/* Interactive Comparison Viewport */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        role="slider"
        tabIndex={0}
        aria-label={`Thanh kéo so sánh ${pair.label}`}
        aria-valuemin={2}
        aria-valuemax={98}
        aria-valuenow={Math.round(position)}
        className="relative w-full aspect-[16/10] md:aspect-[16/9] rounded-lg overflow-hidden select-none touch-none cursor-ew-resize bg-[#17191A] border border-[#DCE0DC]"
      >
        {/* Base Layer: Future Completed Render (Right Side) */}
        <img
          src={pair.afterSrc}
          alt={pair.afterLabel}
          referrerPolicy="no-referrer"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Clipped Layer: Current Real Construction Photo (Left Side) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={pair.beforeSrc}
            alt={pair.beforeLabel}
            referrerPolicy="no-referrer"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Measured Corner Labels */}
        <div className="pointer-events-none absolute top-4 left-4 z-10 px-3 py-1.5 rounded bg-[#101314]/78 backdrop-blur-sm text-white text-xs font-semibold">
          {pair.beforeLabel}
        </div>
        <div className="pointer-events-none absolute top-4 right-4 z-10 px-3 py-1.5 rounded bg-[#101314]/78 backdrop-blur-sm text-white text-xs font-semibold">
          {pair.afterLabel}
        </div>

        {/* Vertical Divider Line & Tactile Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-white z-20 shadow-[0_0_12px_rgba(0,0,0,0.45)]"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#17191A] shadow-lg border-2 border-[#42AE85] flex items-center justify-center">
            <MoveHorizontal className="w-5 h-5 text-[#17191A]" />
          </div>
        </div>

        {/* Subtle Bottom Drag Hint */}
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-10 px-3 py-1 rounded bg-[#101314]/70 text-white/90 text-xs font-medium whitespace-nowrap">
          Kéo sang trái hoặc phải để so sánh trực tiếp
        </div>
      </div>

      {/* Dual Caption Breakdown with Direct Lightbox Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <div className="flex flex-col justify-between gap-2 pb-4 border-b border-[#E5E7E4]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#42AE85]">
              <span>Bên trái · Thực tế công trường</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-[#646B70]">12/2026</span>
            </div>
            <p className="mt-1.5 text-sm text-[#3E4448] leading-relaxed">{pair.beforeNote}</p>
          </div>
          <button
            type="button"
            onClick={() => onExpandImage(pair.beforeSrc)}
            className="self-start text-xs font-semibold text-[#17191A] hover:text-[#42AE85] underline underline-offset-4 transition-colors cursor-pointer"
          >
            Xem toàn màn hình ảnh thực tế
          </button>
        </div>

        <div className="flex flex-col justify-between gap-2 pb-4 border-b border-[#E5E7E4]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#AB69CE]">
              <span>Bên phải · Phối cảnh hoàn thiện</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-[#646B70]">APEC 2027</span>
            </div>
            <p className="mt-1.5 text-sm text-[#3E4448] leading-relaxed">{pair.afterNote}</p>
          </div>
          <button
            type="button"
            onClick={() => onExpandImage(pair.afterSrc)}
            className="self-start text-xs font-semibold text-[#17191A] hover:text-[#AB69CE] underline underline-offset-4 transition-colors cursor-pointer"
          >
            Xem toàn màn hình ảnh phối cảnh
          </button>
        </div>
      </div>
    </div>
  );
}
