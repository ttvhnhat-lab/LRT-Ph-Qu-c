import { useState } from 'react';
import { APEC_PROJECTS, MEDIA, PALETTE } from '../data/lrtData';
import { EditorialImage } from './EditorialImage';

interface ApecEcosystemSectionProps {
  onExpandImage: (src: string) => void;
}

export function ApecEcosystemSection({ onExpandImage }: ApecEcosystemSectionProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(APEC_PROJECTS[0].id);
  const selectedProject =
    APEC_PROJECTS.find((p) => p.id === selectedProjectId) ?? APEC_PROJECTS[0];

  return (
    <section id="apec-2027" className="py-16 md:py-24 bg-[#121619] text-[#F2F4F3]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold text-[#FFCC00] tracking-wide">
              05 · Toàn cảnh đại công trường APEC 2027 tại Phú Quốc
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl font-semibold text-white leading-tight">
              Hơn 186.000 tỷ đồng kiến tạo diện mạo mới cho đảo Ngọc
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm text-[#B8C0C4] leading-relaxed">
              Bên cạnh LRT, loạt công trình trọng điểm phục vụ Tuần lễ Cấp cao APEC 2027 đang cấp
              tập về đích, trong đó khoảng 80% tổng vốn thuộc các dự án do Tập đoàn Sun Group làm
              nhà đầu tư.
            </p>
          </div>
        </div>

        {/* Full-Width Twilight Panorama of APEC Complex */}
        <figure className="space-y-3">
          <EditorialImage
            src={MEDIA.apecComplexDusk}
            alt="Cụm công trình Trung tâm Hội nghị và Triển lãm APEC Phú Quốc về đêm bên vịnh Nam Đảo"
            containerClassName="w-full aspect-[16/9] rounded-lg border border-white/10"
            onExpand={() => onExpandImage(MEDIA.apecComplexDusk)}
          />
          <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9AA4AA]">
            <span className="font-serif italic">
              Ảnh toàn cảnh cụm công trình Trung tâm Hội nghị và Triển lãm APEC bên vịnh Nam Đảo Phú Quốc — đạt 79,3% tiến độ.
            </span>
            <span className="font-mono tabular-nums text-[#24A4D3] shrink-0">
              Nhấp ảnh để phóng to
            </span>
          </figcaption>
        </figure>

        {/* Interactive Comparative Matrix + 186,000 tỷ Capital Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Flagship Projects Progress Comparison */}
          <div className="lg:col-span-7 bg-[#1A2024] border border-white/10 rounded-lg p-6 md:p-8 space-y-6">
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-white/10">
              <h3 className="font-serif text-xl md:text-2xl font-semibold text-white">
                Tiến độ loạt công trình trọng điểm APEC 2027
              </h3>
              <span className="text-xs text-[#9AA4AA]">Chọn dự án để xem chi tiết</span>
            </div>

            <div className="space-y-4">
              {APEC_PROJECTS.map((project) => {
                const isSelected = project.id === selectedProjectId;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProjectId(project.id)}
                    className={`w-full text-left p-4 rounded-md border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#222A2F] border-white/30'
                        : 'bg-transparent border-white/8 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <div className="text-sm font-semibold text-white">{project.name}</div>
                        <div className="text-xs text-[#9AA4AA] mt-0.5">{project.investor}</div>
                      </div>
                      <div className="font-mono text-lg font-semibold tabular-nums shrink-0" style={{ color: project.color }}>
                        {project.progress.toFixed(2).replace('.', ',')}%
                      </div>
                    </div>

                    <div className="mt-3 h-2.5 w-full rounded-sm bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-sm transition-all duration-500"
                        style={{
                          width: `${project.progress}%`,
                          backgroundColor: project.color,
                        }}
                      />
                    </div>

                    {project.secondaryProgress !== undefined && (
                      <div className="mt-2 flex items-center justify-between text-xs text-[#B8C0C4]">
                        <span>{project.secondaryLabel}</span>
                        <span className="font-mono tabular-nums text-[#FFCC00]">
                          {project.secondaryProgress.toFixed(2).replace('.', ',')}%
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Detail Footer for Selected Project */}
            <div className="pt-4 border-t border-white/10 text-xs md:text-sm text-[#D2D8DB] leading-relaxed">
              <span className="font-semibold text-white">{selectedProject.name}: </span>
              {selectedProject.summary}
            </div>
          </div>

          {/* Right: >186,000 tỷ đồng Capital Scale Breakdown */}
          <div className="lg:col-span-5 bg-[#1A2024] border border-white/10 rounded-lg p-6 md:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="pb-4 border-b border-white/10">
                <p className="text-xs font-semibold text-[#E1674C]">Tổng lực đầu tư hạ tầng APEC 2027</p>
                <div className="mt-2 font-mono text-3xl md:text-4xl font-semibold text-white tabular-nums tracking-tight">
                  &gt;186.000 <span className="text-base font-sans font-normal text-[#9AA4AA]">tỷ đồng</span>
                </div>
              </div>

              {/* 80 / 20 Visual Proportion Bar */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-[#E1674C]">Các dự án Sun Group đầu tư (~80%)</span>
                  <span className="text-[#24A4D3]">Dự án khác (~20%)</span>
                </div>
                <div className="h-5 w-full rounded-sm overflow-hidden flex gap-1 bg-white/10">
                  <div
                    className="h-full flex items-center justify-center font-mono text-[11px] font-semibold text-white"
                    style={{ width: '80%', backgroundColor: PALETTE.orange }}
                  >
                    80%
                  </div>
                  <div
                    className="h-full flex items-center justify-center font-mono text-[11px] font-semibold text-white"
                    style={{ width: '20%', backgroundColor: PALETTE.sky }}
                  >
                    20%
                  </div>
                </div>
              </div>

              {/* Key Highlights List */}
              <dl className="divide-y divide-white/10 text-sm">
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#B8C0C4]">Nhà ga VIP · Cảng HKQT Phú Quốc</dt>
                  <dd className="font-mono font-semibold text-[#42AE85] tabular-nums">99,85%</dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#B8C0C4]">Nhà ga T2 · Cảng HKQT Phú Quốc</dt>
                  <dd className="font-mono font-semibold text-[#24A4D3] tabular-nums">84,45%</dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#B8C0C4]">Trung tâm Hội nghị & Triển lãm APEC</dt>
                  <dd className="font-mono font-semibold text-[#AB69CE] tabular-nums">79,30%</dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#B8C0C4]">Tuyến LRT Phú Quốc (BOT)</dt>
                  <dd className="font-mono font-semibold text-[#FFCC00] tabular-nums">~9.000 tỷ</dd>
                </div>
              </dl>
            </div>

            <p className="text-xs text-[#9AA4AA] leading-relaxed pt-4 border-t border-white/10">
              Hệ sinh thái hạ tầng đồng bộ từ hàng không, đường sắt đô thị nhẹ đến trung tâm hội nghị
              quốc tế đặt nền móng đưa Phú Quốc trở thành cực tăng trưởng du lịch và kinh tế biển tầm
              khu vực.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
