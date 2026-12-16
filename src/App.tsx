import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { RouteSimulator } from './components/RouteSimulator';
import { ProgressAndGreenVision } from './components/ProgressAndGreenVision';
import { ApecEcosystemSection } from './components/ApecEcosystemSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { EditorialImage } from './components/EditorialImage';
import { MEDIA } from './data/lrtData';

export default function App() {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [inspectionTab, setInspectionTab] = useState<'walk' | 'gifts'>('walk');

  const scrollToGallery = () => {
    const el = document.getElementById('thu-vien');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#17191A]">
      <TopBar onOpenGallery={scrollToGallery} />

      <main>
        {/* Hero + 4-Column Key Specs Strip */}
        <HeroSection onExpandImage={setLightboxSrc} />

        {/* Chapter 1: Dấu ấn chuyến thị sát & Công trường thần tốc */}
        <section id="thi-sat" className="py-16 md:py-24 bg-[#FAFAF8]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-14">
            {/* Asymmetric Editorial Reading Canvas (65% Essay / 35% Curatorial Margin Notes) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-8 space-y-6 max-w-2xl">
                <p className="text-xs font-semibold text-[#E1674C] tracking-wide">
                  01 · Dấu ấn chuyến thị sát cuối tháng 11/2026
                </p>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#17191A] leading-tight">
                  “Băng băng” định hình diện mạo trên đại công trường hướng tới APEC 2027
                </h2>

                <p className="editorial-dropcap text-base md:text-[1.0625rem] text-[#2C3135] leading-[1.8]">
                  Trong chuyến công tác tại Phú Quốc cuối tháng 11/2026, Tổng Bí thư, Chủ tịch nước
                  Tô Lâm và đoàn công tác Trung ương đã trực tiếp khảo sát tuyến tàu điện nhẹ (LRT)
                  Phú Quốc cùng một số công trình trọng điểm khác phục vụ APEC 2027.
                </p>

                <p className="text-base md:text-[1.0625rem] text-[#2C3135] leading-[1.8]">
                  Trên công trường, hàng nghìn kỹ sư và công nhân đang tranh thủ từng khoảng thời
                  gian thời tiết thuận lợi để hoàn thiện đồng loạt các hạng mục: nền đường, nhà ga,
                  cầu, hầm và lắp đặt hệ thống đường ray. Theo báo cáo của tỉnh An Giang, tiến độ
                  dự án theo kế hoạch đã đạt <strong className="font-semibold text-[#17191A]">58%</strong>{' '}
                  (phản ánh tổng thể quá trình triển khai từ thủ tục đầu tư, giải phóng mặt bằng,
                  thiết kế…), trong khi khối lượng thi công thực tế đạt{' '}
                  <strong className="font-semibold text-[#17191A]">36,43%</strong>. Dự án dự kiến
                  đưa vào vận hành ngày <strong className="font-semibold text-[#17191A]">31/10/2027</strong>.
                </p>
              </div>

              {/* Margin Sidebar: Archival Facts */}
              <aside className="lg:col-span-4 lg:pt-12 space-y-6 border-t lg:border-t-0 lg:border-l border-[#E5E7E4] pt-6 lg:pl-8">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-[#42AE85]">Mốc lắp đặt đường ray</div>
                  <div className="font-mono text-2xl font-semibold text-[#17191A] tabular-nums">
                    20 / 35 km
                  </div>
                  <p className="text-xs text-[#52585D] leading-relaxed">
                    Tính đến đầu tháng 12/2026, dự án đã lắp đặt khoảng 20 km trên tổng khối lượng
                    35 km ray đơn của toàn tuyến.
                  </p>
                </div>

                <div className="pt-5 border-t border-[#ECEEEB] space-y-1.5">
                  <div className="text-xs font-semibold text-[#24A4D3]">Chuyển biến sau gần 1 năm</div>
                  <p className="text-xs text-[#52585D] leading-relaxed">
                    Sự xuất hiện của thảm cỏ xanh, dải hoa giấy và hàng rào lan can dọc tuyến mang
                    lại diện mạo khác biệt, giúp hình dung rõ nét tuyến giao thông hiện đại đón
                    người dân và quan khách quốc tế.
                  </p>
                </div>
              </aside>
            </div>

            {/* Interactive Inspection Photo Stage */}
            <div className="bg-white border border-[#E5E7E4] rounded-lg p-5 md:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-[#646B70]">
                    Tư liệu thực địa · Cuối tháng 11/2026
                  </div>
                  <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#17191A]">
                    Tổng Bí thư, Chủ tịch nước Tô Lâm khảo sát tuyến LRT Phú Quốc
                  </h3>
                </div>

                <div
                  role="tablist"
                  aria-label="Chọn ảnh chuyến thị sát"
                  className="inline-flex p-1 rounded-lg bg-[#ECEEEB] self-start"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={inspectionTab === 'walk'}
                    onClick={() => setInspectionTab('walk')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      inspectionTab === 'walk'
                        ? 'bg-white text-[#17191A] shadow-xs'
                        : 'text-[#52585D] hover:text-[#17191A]'
                    }`}
                  >
                    Khảo sát công trường
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={inspectionTab === 'gifts'}
                    onClick={() => setInspectionTab('gifts')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      inspectionTab === 'gifts'
                        ? 'bg-white text-[#17191A] shadow-xs'
                        : 'text-[#52585D] hover:text-[#17191A]'
                    }`}
                  >
                    Tặng quà kỹ sư, công nhân
                  </button>
                </div>
              </div>

              <EditorialImage
                src={inspectionTab === 'walk' ? MEDIA.inspectionWalk : MEDIA.inspectionGifts}
                alt={
                  inspectionTab === 'walk'
                    ? 'Tổng Bí thư, Chủ tịch nước Tô Lâm thị sát công trường tuyến đường sắt nhẹ LRT Phú Quốc'
                    : 'Tổng Bí thư, Chủ tịch nước Tô Lâm thăm hỏi và tặng quà đội ngũ kỹ sư, công nhân thi công LRT Phú Quốc'
                }
                containerClassName="w-full aspect-[16/10] md:aspect-[16/9] rounded-md"
                onExpand={() =>
                  setLightboxSrc(
                    inspectionTab === 'walk' ? MEDIA.inspectionWalk : MEDIA.inspectionGifts
                  )
                }
              />

              <p className="text-xs md:text-sm font-serif italic text-[#52585D]">
                {inspectionTab === 'walk'
                  ? 'Hình 1 — Tổng Bí thư, Chủ tịch nước Tô Lâm cùng đoàn công tác Trung ương kiểm tra thực tế tiến độ triển khai tuyến LRT Phú Quốc do Tổng công ty Đường sắt Việt Nam (VNR) cùng các đơn vị thi công.'
                  : 'Hình 2 — Tổng Bí thư, Chủ tịch nước Tô Lâm ân cần thăm hỏi, trao quà động viên các kỹ sư và công nhân trên công trường tuyến đường sắt nhẹ phục vụ APEC 2027.'}
              </p>
            </div>

            {/* Dual Construction Frontline Spread */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <figure className="flex flex-col gap-3">
                <EditorialImage
                  src={MEDIA.constructionTransition}
                  alt="Đoạn giao thoa giữa đường ray đã phủ cỏ xanh và công trường lắp ray LRT Phú Quốc"
                  containerClassName="aspect-[16/10] rounded-md border border-[#E5E7E4]"
                  onExpand={() => setLightboxSrc(MEDIA.constructionTransition)}
                />
                <figcaption className="text-xs font-serif italic text-[#52585D] leading-relaxed">
                  Hình 3 — Khoảnh khắc chuyển tiếp ấn tượng trên công trường: phía trước là thảm cỏ
                  xanh và lan can trắng vừa thành hình, phía sau là các giàn cẩu vàng hối hả lao lắp
                  đường ray.
                </figcaption>
              </figure>

              <figure className="flex flex-col gap-3">
                <EditorialImage
                  src={MEDIA.constructionTunnel}
                  alt="Kỹ sư và công nhân thi công hạng mục hầm và đường ray tuyến LRT Phú Quốc"
                  containerClassName="aspect-[16/10] rounded-md border border-[#E5E7E4]"
                  onExpand={() => setLightboxSrc(MEDIA.constructionTunnel)}
                />
                <figcaption className="text-xs font-serif italic text-[#52585D] leading-relaxed">
                  Hình 4 — Hàng nghìn kỹ sư, công nhân tập trung thi công cửa hầm, nền đường và lắp
                  đặt đồng bộ đường ray trên công trường LRT Phú Quốc.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Chapter 2: Interactive Before / After Transformation on ĐT.975 */}
        <section id="dien-mao" className="py-16 md:py-24 bg-white border-t border-[#E5E7E4]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-semibold text-[#AB69CE] tracking-wide">
                  02 · Tương tác Trước & Sau · Cảnh quan trên trục ĐT.975
                </p>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#17191A] leading-tight">
                  Thảm cỏ xanh bên đường ray và dải hoa giấy đa sắc định hình trục giao thông mẫu mực
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm md:text-base text-[#3E4448] leading-relaxed">
                  Bên cạnh hạ tầng kỹ thuật, LRT Phú Quốc đang bước vào giai đoạn hoàn thiện cảnh
                  quan. Thảm cỏ xanh được phủ êm bên đường ray, những dải hoa giấy nhiều sắc màu bắt
                  đầu được trồng dọc hai bên tạo điểm nhấn cho trục đa phương thức ĐT.975.
                </p>
              </div>
            </div>

            {/* Draggable Comparison Slider */}
            <BeforeAfterSlider onExpandImage={setLightboxSrc} />

            {/* 3-Photo Curatorial Detail Triptych */}
            <div className="pt-6 border-t border-[#ECEEEB] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-[#17191A]">
                  Cận cảnh hoàn thiện thảm cỏ, lan can và hành lang ray thép
                </h3>
                <span className="text-xs text-[#646B70]">Nhấp từng khung hình để phóng to</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <figure className="space-y-2.5">
                  <EditorialImage
                    src={MEDIA.workersGrassTrack}
                    alt="Công nhân chăm chút hoàn thiện thảm cỏ xanh giữa đường ray đôi LRT Phú Quốc"
                    containerClassName="aspect-[4/3] rounded-md border border-[#E5E7E4]"
                    onExpand={() => setLightboxSrc(MEDIA.workersGrassTrack)}
                  />
                  <figcaption className="text-xs text-[#52585D] leading-relaxed">
                    <span className="font-semibold text-[#17191A]">Phủ xanh dải ray · </span>
                    Công nhân tỉ mỉ hoàn thiện thảm cỏ dọc hai làn ray thép, giảm tiếng ồn và hạ
                    nhiệt đô thị đảo Ngọc.
                  </figcaption>
                </figure>

                <figure className="space-y-2.5">
                  <EditorialImage
                    src={MEDIA.closeupRailsGrass}
                    alt="Chi tiết đường ray thép, thảm cỏ xanh, lan can trắng và khóm hoa giấy dọc tuyến LRT"
                    containerClassName="aspect-[4/3] rounded-md border border-[#E5E7E4]"
                    onExpand={() => setLightboxSrc(MEDIA.closeupRailsGrass)}
                  />
                  <figcaption className="text-xs text-[#52585D] leading-relaxed">
                    <span className="font-semibold text-[#17191A]">Lan can & hoa giấy · </span>
                    Hàng rào uốn vòm trắng đồng bộ kết hợp dải hoa giấy tạo bản sắc cảnh quan riêng
                    biệt cho trục ĐT.975.
                  </figcaption>
                </figure>

                <figure className="space-y-2.5">
                  <EditorialImage
                    src={MEDIA.dt975Corridor}
                    alt="Hành lang ĐT.975 tập kết hàng loạt đường ray thép sẵn sàng lắp đặt"
                    containerClassName="aspect-[4/3] rounded-md border border-[#E5E7E4]"
                    onExpand={() => setLightboxSrc(MEDIA.dt975Corridor)}
                  />
                  <figcaption className="text-xs text-[#52585D] leading-relaxed">
                    <span className="font-semibold text-[#17191A]">Trục ĐT.975 thẳng tắp · </span>
                    Ray thép tập kết dọc dải phân cách giữa, nối thông suốt từ Cảng HKQT Phú Quốc về
                    Nam Đảo.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 3: Interactive 17.59 km Route & Train Journey Simulator */}
        <section id="lo-trinh" className="py-16 md:py-24 bg-[#F4F6F4] border-t border-[#E5E7E4]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-10">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold text-[#24A4D3] tracking-wide">
                03 · Trải nghiệm tuyến đường sắt nhẹ 17,59 km
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#17191A] leading-tight">
                Kết nối đa phương thức: 14,81 km mặt đất, 0,78 km trên cao và 2 km đi ngầm
              </h2>
              <p className="text-sm md:text-base text-[#3E4448] leading-relaxed">
                Tuyến LRT Phú Quốc được quy hoạch và xây dựng chạy dọc theo dải phân cách giữa của
                trục đường ĐT.975, gồm 6 nhà ga và 1 depot với tốc độ thiết kế 70–100 km/h. Khi hoàn
                thành, hành trình từ Cảng hàng không quốc tế Phú Quốc đến khu vực tổ chức hội nghị
                APEC phía Nam Đảo chỉ mất khoảng 20 phút.
              </p>
            </div>

            <RouteSimulator />
          </div>
        </section>

        {/* Chapter 4: Progress Telemetry, BOT Funding, Green 2030 Roadmap & Leadership Quotes */}
        <ProgressAndGreenVision />

        {/* Chapter 5: >186,000 tỷ APEC 2027 Ecosystem */}
        <ApecEcosystemSection onExpandImage={setLightboxSrc} />

        {/* Chapter 6: Complete 14-Photo Archive & Lightbox */}
        <PhotoGallerySection
          lightboxSrc={lightboxSrc}
          onOpenLightbox={setLightboxSrc}
          onCloseLightbox={() => setLightboxSrc(null)}
        />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="bg-white border-t border-[#E5E7E4] py-10">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-serif text-lg font-bold text-[#17191A]">
              LRT Phú Quốc · APEC 2027
            </div>
            <p className="text-xs text-[#646B70] max-w-md leading-relaxed">
              Chuyên trang tương tác tổng hợp diện mạo mới, thông số kỹ thuật và tiến độ tuyến tàu
              điện nhẹ LRT Phú Quốc dọc trục ĐT.975 cùng cụm công trình phục vụ APEC 2027.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#52585D]">
            <a href="#top" className="hover:text-[#17191A] transition-colors">
              Lên đầu trang
            </a>
            <a href="#dien-mao" className="hover:text-[#17191A] transition-colors">
              So sánh diện mạo
            </a>
            <a href="#lo-trinh" className="hover:text-[#17191A] transition-colors">
              Mô phỏng 17,59 km
            </a>
            <a href="#apec-2027" className="hover:text-[#17191A] transition-colors">
              Cụm APEC 2027
            </a>
          </div>
        </div>

        {/* Subtle 6-color brand signature bar */}
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 mt-8">
          <div className="grid grid-cols-6 h-1 rounded-xs overflow-hidden" aria-hidden="true">
            <div className="bg-[#42AE85]" />
            <div className="bg-[#98C44C]" />
            <div className="bg-[#FFCC00]" />
            <div className="bg-[#E1674C]" />
            <div className="bg-[#AB69CE]" />
            <div className="bg-[#24A4D3]" />
          </div>
        </div>
      </footer>
    </div>
  );
}
