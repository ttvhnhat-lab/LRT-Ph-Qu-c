import { useState } from 'react';
import { GREEN_ROADMAP, LRT_PROGRESS_BARS, PALETTE } from '../data/lrtData';

export function ProgressAndGreenVision() {
  const [selectedCapital, setSelectedCapital] = useState<'all' | 'state' | 'sungroup'>('all');
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState<number>(1);

  const milestone = GREEN_ROADMAP[activeMilestoneIdx];

  return (
    <section id="tien-do" className="py-16 md:py-24 bg-[#FAFAF8] border-t border-[#E5E7E4]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-16">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#42AE85] tracking-wide">
            04 · Tiến độ, cơ cấu vốn BOT & Tầm nhìn giao thông xanh
          </p>
          <h2 className="mt-2 font-serif text-3xl md:text-4xl font-semibold text-[#17191A] leading-tight">
            Nhịp tăng tốc trên công trường và lộ trình 100% vận tải công cộng xanh trước năm 2030
          </h2>
        </div>

        {/* Two-Column Interactive Data Grid: Progress + BOT Capital */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Engineering Progress Telemetry */}
          <div className="lg:col-span-7 bg-white border border-[#E5E7E4] rounded-lg p-6 md:p-8 flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#ECEEEB]">
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-[#17191A]">
                  Tiến độ triển khai tuyến LRT Phú Quốc
                </h3>
                <span className="font-mono text-xs text-[#646B70] tabular-nums">
                  Mốc báo cáo: Đầu tháng 12/2026
                </span>
              </div>

              <div className="mt-6 space-y-7">
                {LRT_PROGRESS_BARS.map((bar) => (
                  <div key={bar.id} className="space-y-2">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-sm font-semibold text-[#17191A]">{bar.label}</span>
                      <span
                        className="font-mono text-lg font-semibold tabular-nums shrink-0"
                        style={{ color: bar.color }}
                      >
                        {bar.displayValue}
                      </span>
                    </div>

                    <div className="h-3 w-full rounded-sm bg-[#F0F2EF] overflow-hidden">
                      <div
                        className="h-full rounded-sm transition-transform duration-700 origin-left"
                        style={{
                          width: `${bar.value}%`,
                          backgroundColor: bar.color,
                        }}
                      />
                    </div>

                    <p className="text-xs text-[#646B70] leading-relaxed">{bar.sublabel}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-[#ECEEEB] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#52585D]">
              <span>Mục tiêu hoàn thành & đưa vào vận hành thương mại</span>
              <span className="font-mono text-sm font-semibold text-[#17191A] tabular-nums">
                Ngày 31/10/2027
              </span>
            </div>
          </div>

          {/* Right: Interactive BOT Investment Structure (~9.000 tỷ đồng) */}
          <div className="lg:col-span-5 bg-white border border-[#E5E7E4] rounded-lg p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="pb-4 border-b border-[#ECEEEB]">
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-[#17191A]">
                  Cơ cấu nguồn vốn BOT
                </h3>
                <p className="mt-1 text-xs text-[#646B70]">
                  Tổng mức đầu tư gần 9.000 tỷ đồng · Nhấp để xem tỷ trọng từng nguồn
                </p>
              </div>

              {/* Interactive Donut / Ring Chart */}
              <div className="flex items-center justify-center py-2">
                <div className="relative w-48 h-48">
                  <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90" role="img" aria-label="Cơ cấu vốn BOT 70% vốn Nhà nước và 30% Tập đoàn Sun Group">
                    <circle
                      cx="90"
                      cy="90"
                      r="68"
                      fill="none"
                      stroke="#F0F2EF"
                      strokeWidth="20"
                    />
                    {/* State 70% */}
                    <circle
                      cx="90"
                      cy="90"
                      r="68"
                      fill="none"
                      stroke={PALETTE.sky}
                      strokeWidth={selectedCapital === 'state' ? 24 : 20}
                      strokeDasharray={`${2 * Math.PI * 68 * 0.7} ${2 * Math.PI * 68}`}
                      strokeDashoffset="0"
                      opacity={selectedCapital === 'sungroup' ? 0.3 : 1}
                      className="transition-all duration-200 cursor-pointer"
                      onClick={() =>
                        setSelectedCapital((c) => (c === 'state' ? 'all' : 'state'))
                      }
                    />
                    {/* Sun Group 30% */}
                    <circle
                      cx="90"
                      cy="90"
                      r="68"
                      fill="none"
                      stroke={PALETTE.orange}
                      strokeWidth={selectedCapital === 'sungroup' ? 24 : 20}
                      strokeDasharray={`${2 * Math.PI * 68 * 0.3} ${2 * Math.PI * 68}`}
                      strokeDashoffset={`${-2 * Math.PI * 68 * 0.7}`}
                      opacity={selectedCapital === 'state' ? 0.3 : 1}
                      className="transition-all duration-200 cursor-pointer"
                      onClick={() =>
                        setSelectedCapital((c) => (c === 'sungroup' ? 'all' : 'sungroup'))
                      }
                    />
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
                    <span className="font-mono text-2xl font-semibold text-[#17191A] tabular-nums">
                      {selectedCapital === 'all'
                        ? '~9.000'
                        : selectedCapital === 'state'
                          ? '70%'
                          : '30%'}
                    </span>
                    <span className="text-[11px] font-medium text-[#646B70] mt-0.5">
                      {selectedCapital === 'all'
                        ? 'tỷ đồng (BOT)'
                        : selectedCapital === 'state'
                          ? 'Vốn Nhà nước'
                          : 'Tập đoàn Sun Group'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Breakdown Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCapital((c) => (c === 'state' ? 'all' : 'state'))}
                  className={`text-left p-3.5 rounded-md border transition-colors cursor-pointer ${
                    selectedCapital === 'state'
                      ? 'border-[#24A4D3] bg-[#24A4D3]/8'
                      : 'border-[#ECEEEB] bg-[#FAFAF8] hover:border-[#24A4D3]/60'
                  }`}
                >
                  <div className="text-xs font-semibold text-[#24A4D3]">Vốn Nhà nước</div>
                  <div className="mt-1 font-mono text-xl font-semibold text-[#17191A] tabular-nums">
                    70%
                  </div>
                  <div className="text-[11px] text-[#646B70] mt-0.5">~6.300 tỷ đồng</div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedCapital((c) => (c === 'sungroup' ? 'all' : 'sungroup'))
                  }
                  className={`text-left p-3.5 rounded-md border transition-colors cursor-pointer ${
                    selectedCapital === 'sungroup'
                      ? 'border-[#E1674C] bg-[#E1674C]/8'
                      : 'border-[#ECEEEB] bg-[#FAFAF8] hover:border-[#E1674C]/60'
                  }`}
                >
                  <div className="text-xs font-semibold text-[#E1674C]">Tập đoàn Sun Group</div>
                  <div className="mt-1 font-mono text-xl font-semibold text-[#17191A] tabular-nums">
                    30%
                  </div>
                  <div className="text-[11px] text-[#646B70] mt-0.5">~2.700 tỷ đồng</div>
                </button>
              </div>
            </div>

            <p className="text-xs text-[#52585D] leading-relaxed pt-4 border-t border-[#ECEEEB]">
              Hình thức đối tác công tư BOT tạo đòn bẩy triển khai thần tốc hệ thống giao thông công
              cộng hiện đại đầu tiên của đặc khu du lịch Phú Quốc.
            </p>
          </div>
        </div>

        {/* Interactive Green Mobility Roadmap (2026 -> 2027 -> 2030) */}
        <div className="bg-white border border-[#E5E7E4] rounded-lg p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#ECEEEB]">
            <div>
              <p className="text-xs font-semibold text-[#98C44C]">
                Định hướng xanh hóa giao thông đảo Ngọc · Tỉnh An Giang
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#17191A]">
                Lộ trình chuyển đổi năng lượng sạch đến năm 2030
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Chọn mốc thời gian lộ trình giao thông xanh"
              className="inline-flex items-center p-1 rounded-lg bg-[#ECEEEB] self-start"
            >
              {GREEN_ROADMAP.map((item, idx) => (
                <button
                  key={item.year}
                  role="tab"
                  type="button"
                  aria-selected={activeMilestoneIdx === idx}
                  onClick={() => setActiveMilestoneIdx(idx)}
                  className={`px-3.5 py-1.5 text-xs font-mono font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeMilestoneIdx === idx
                      ? 'bg-white text-[#17191A] shadow-xs'
                      : 'text-[#52585D] hover:text-[#17191A]'
                  }`}
                >
                  {item.year}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GREEN_ROADMAP.map((item, idx) => {
              const isActive = idx === activeMilestoneIdx;
              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setActiveMilestoneIdx(idx)}
                  className={`text-left p-5 rounded-md border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FAFAF8] border-[#17191A]'
                      : 'bg-white border-[#ECEEEB] hover:border-[#CFD5D1]'
                  }`}
                >
                  <div
                    className="h-1 w-12 rounded-xs mb-3"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <div className="font-mono text-sm font-semibold text-[#17191A] tabular-nums">
                    {item.year}
                  </div>
                  <h4 className="mt-1.5 text-base font-semibold text-[#17191A] leading-snug">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs md:text-sm text-[#52585D] leading-relaxed">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#ECEEEB] text-xs md:text-sm text-[#3E4448]">
            <span className="font-semibold text-[#17191A]">Trọng tâm giai đoạn {milestone.year}: </span>
            {milestone.description}
          </div>
        </div>

        {/* Editorial Pull Quotes — Chỉ đạo của Tổng Bí thư, Chủ tịch nước Tô Lâm */}
        <div className="py-10 md:py-14 border-y border-[#DCE0DC] space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold text-[#646B70] tracking-wide">
              Chỉ đạo tại chuyến thị sát cuối tháng 11/2026 · Tổng Bí thư, Chủ tịch nước Tô Lâm
            </p>
            <blockquote className="mt-6 font-serif italic text-2xl sm:text-3xl md:text-[2.15rem] text-[#17191A] leading-[1.35]">
              “Coi thiên nhiên, sinh thái, văn hóa của Phú Quốc là tài sản chiến lược không thể thay
              thế.”
            </blockquote>
            <p className="mt-4 text-sm text-[#52585D] max-w-xl mx-auto leading-relaxed">
              Tổng Bí thư gợi mở lộ trình tiến tới sử dụng phương tiện nhiên liệu sạch nhằm giữ gìn
              môi trường, thu hút du khách, đồng thời yêu cầu đưa tiêu chuẩn xanh vào quy hoạch và
              tiêu chí lựa chọn dự án.
            </p>
          </div>

          <div className="max-w-2xl mx-auto border-t border-[#ECEEEB] pt-10 text-center">
            <blockquote className="font-serif italic text-xl sm:text-2xl text-[#2C3135] leading-[1.45]">
              “Trước mắt, các công trình này phục vụ APEC. Nhưng về lâu dài, chúng sẽ là nền tảng để
              phát triển Phú Quốc. Trong thời gian tới, nơi đây sẽ trở thành một cực phát triển rất
              tốt của Việt Nam.”
            </blockquote>
            <p className="mt-4 text-xs font-semibold text-[#42AE85]">
              Tổng Bí thư, Chủ tịch nước Tô Lâm
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
