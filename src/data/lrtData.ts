export interface PhotoItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'thi-sat' | 'cong-truong' | 'canh-quan' | 'apec';
  categoryLabel: string;
  aspect: 'wide' | 'standard' | 'pano';
}

export interface ComparisonPair {
  id: string;
  label: string;
  subtitle: string;
  beforeSrc: string;
  beforeLabel: string;
  beforeNote: string;
  afterSrc: string;
  afterLabel: string;
  afterNote: string;
}

export interface RouteStop {
  id: string;
  index: number;
  name: string;
  role: string;
  km: number;
  minute: number;
  elevation: 'surface' | 'elevated' | 'underground';
  elevationLabel: string;
  color: string;
  detail: string;
}

export interface ApecProject {
  id: string;
  name: string;
  investor: string;
  progress: number;
  secondaryLabel?: string;
  secondaryProgress?: number;
  color: string;
  summary: string;
}

export const PALETTE = {
  turq: '#42AE85',
  lime: '#98C44C',
  yellow: '#FFCC00',
  orange: '#E1674C',
  purple: '#AB69CE',
  sky: '#24A4D3',
} as const;

export const MEDIA = {
  renderPerspective: '/assets/aistudio/Phoi_canh_DT975__1__f1470ff2.png',
  renderTopDown: '/assets/aistudio/Phoi_canh_DT975__7__a0caca3a.png',
  realPerspective: '/assets/aistudio/5.cong-truong-LRT__1__3e080f89.jpg',
  realTopDown: '/assets/aistudio/7.cong-truong-LRT__1__83efc152.jpg',
  compareVertical: '/assets/aistudio/anh_ghep_so_sanh_c8215337.jpg',
  compareHorizontal: '/assets/aistudio/anh_ghep_so_sanh__1__5dcc1da7.jpg',
  inspectionWalk: '/assets/aistudio/TBT__Chu_tich_nuoc_To_Lam_thi_sat__2__6ec7cf6f.jpg',
  inspectionGifts: '/assets/aistudio/TBT__Chu_tich_nuoc_To_Lam_thi_sat__1__51d041dd.jpg',
  constructionTunnel: '/assets/aistudio/Tuyen_LRT_Phu_Quoc__5__0a47f3cd.jpg',
  constructionTransition: '/assets/aistudio/Tuyen_LRT_Phu_Quoc__3__d2e47660.jpg',
  workersGrassTrack: '/assets/aistudio/Tuyen_LRT_Phu_Quoc__4__51c549db.jpg',
  closeupRailsGrass: '/assets/aistudio/Tuyen_LRT_Phu_Quoc__1__e8d48214.jpg',
  dt975Corridor: '/assets/aistudio/Tuyen_DT975_b3a4a9f3.jpg',
  apecComplexDusk: '/assets/aistudio/Cum_du_an_APEC_Phu_Quoc_3b2536c4.jpg',
} as const;

export const HERO_METRICS = [
  {
    value: '17,59 km',
    label: 'Chiều dài đường đôi',
    detail: '6 nhà ga · 1 depot dọc ĐT.975',
    accent: PALETTE.turq,
  },
  {
    value: '~9.000 tỷ',
    label: 'Tổng mức đầu tư BOT',
    detail: '70% Nhà nước · 30% Sun Group',
    accent: PALETTE.orange,
  },
  {
    value: '20 phút',
    label: 'Thời gian di chuyển',
    detail: 'Sân bay Phú Quốc → Khu APEC',
    accent: PALETTE.sky,
  },
  {
    value: '31/10/2027',
    label: 'Dự kiến vận hành',
    detail: 'Tốc độ thiết kế 70–100 km/h',
    accent: PALETTE.purple,
  },
];

export const COMPARISON_PAIRS: ComparisonPair[] = [
  {
    id: 'perspective',
    label: 'Góc nhìn dọc tuyến ĐT.975',
    subtitle: 'Dải phân cách giữa trục ĐT.975 — từ thảm cỏ xanh vừa hoàn thiện đến đại lộ hoa giấy rực rỡ.',
    beforeSrc: MEDIA.realPerspective,
    beforeLabel: 'Thực tế công trường · 12/2026',
    beforeNote: 'Đường ray đôi đã lắp đặt trên thảm cỏ xanh cùng hàng rào lan can trắng và dải hoa giấy mới trồng.',
    afterSrc: MEDIA.renderPerspective,
    afterLabel: 'Phối cảnh hoàn thiện · APEC 2027',
    afterNote: 'Đoàn tàu điện nhẹ năng lượng sạch lướt giữa thảm cỏ và hai dải hoa giấy rực sắc trên trục đa phương thức.',
  },
  {
    id: 'aerial',
    label: 'Góc nhìn từ trên cao (Flycam)',
    subtitle: 'Mặt cắt hình học tuyến LRT chạy chính giữa dải phân cách trục giao thông huyết mạch Nam Đảo.',
    beforeSrc: MEDIA.realTopDown,
    beforeLabel: 'Ảnh flycam thực tế · 12/2026',
    beforeNote: 'Hai làn ray song song phủ cỏ xanh mướt, lan can bảo vệ đồng bộ và hệ thống cột điện dọc tuyến.',
    afterSrc: MEDIA.renderTopDown,
    afterLabel: 'Phối cảnh mặt bằng tổng thể',
    afterNote: 'Hoàn thiện cây xanh bóng mát, làn xe cơ giới hai bên và dải cảnh quan hoa giấy đặc trưng đảo Ngọc.',
  },
];

export const ROUTE_SEGMENTS = [
  {
    id: 'surface',
    label: 'Đi trên mặt đất',
    km: 14.81,
    share: 84.2,
    color: PALETTE.turq,
    description: 'Chạy dọc dải phân cách giữa ĐT.975, phủ thảm cỏ xanh và trồng dải hoa giấy hai bên đường ray.',
  },
  {
    id: 'elevated',
    label: 'Đi trên cao',
    km: 0.78,
    share: 4.4,
    color: PALETTE.sky,
    description: 'Đoạn cầu cạn vượt nút giao thông trọng điểm, đảm bảo tách luồng an toàn và giữ tốc độ thiết kế 70–100 km/h.',
  },
  {
    id: 'underground',
    label: 'Đi ngầm',
    km: 2.0,
    share: 11.4,
    color: PALETTE.purple,
    description: 'Đoạn hầm ngầm xuyên qua khu lõi Trung tâm Hội nghị – Triển lãm APEC, tối ưu không gian cảnh quan sự kiện.',
  },
];

export const ROUTE_STOPS: RouteStop[] = [
  {
    id: 'ga-1',
    index: 1,
    name: 'Ga 1 · Cảng HKQT Phú Quốc',
    role: 'Điểm khởi hành · Kết nối Nhà ga T2 & VIP',
    km: 0,
    minute: 0,
    elevation: 'surface',
    elevationLabel: 'Mặt đất',
    color: PALETTE.sky,
    detail: 'Cửa ngõ đón lãnh đạo các nền kinh tế, đại biểu và du khách quốc tế từ sân bay trực tiếp lên tuyến LRT.',
  },
  {
    id: 'depot',
    index: 0,
    name: 'Khu Depot kỹ thuật',
    role: 'Bảo dưỡng · Sạc năng lượng sạch',
    km: 2.6,
    minute: 3,
    elevation: 'surface',
    elevationLabel: 'Mặt đất',
    color: PALETTE.lime,
    detail: 'Trung tâm vận hành, đỗ tàu và bảo trì cho quy mô 6–10 đoàn tàu giai đoạn 1 và tối đa 14 đoàn tàu chạy điện.',
  },
  {
    id: 'ga-2',
    index: 2,
    name: 'Ga 2 · Đầu trục ĐT.975',
    role: 'Dải phân cách xanh · Hành lang cỏ & hoa giấy',
    km: 5.4,
    minute: 6,
    elevation: 'surface',
    elevationLabel: 'Mặt đất',
    color: PALETTE.turq,
    detail: 'Đoạn tuyến chạy giữa dải phân cách trục ĐT.975 với thảm cỏ xanh phủ bên ray và dải hoa giấy đa sắc màu.',
  },
  {
    id: 'ga-3',
    index: 3,
    name: 'Ga 3 · Trung tâm trục ĐT.975',
    role: 'Phân đoạn mặt đất dài 14,81 km',
    km: 9.2,
    minute: 10,
    elevation: 'surface',
    elevationLabel: 'Mặt đất',
    color: PALETTE.turq,
    detail: 'Khu vực đạt tốc độ hành trình ổn định 70–100 km/h trên đường đôi dài khoảng 17,59 km.',
  },
  {
    id: 'ga-4',
    index: 4,
    name: 'Ga 4 · Nút giao trên cao',
    role: 'Đoạn cầu cạn 0,78 km',
    km: 12.8,
    minute: 14,
    elevation: 'elevated',
    elevationLabel: 'Trên cao (0,78 km)',
    color: PALETTE.sky,
    detail: 'Cầu cạn vượt giao cắt huyết mạch phía Nam Đảo, kết nối thông suốt với mạng lưới giao thông đa phương thức.',
  },
  {
    id: 'ga-5',
    index: 5,
    name: 'Ga 5 · Cửa hầm khu lõi APEC',
    role: 'Chuyển tiếp vào đoạn ngầm 2 km',
    km: 15.59,
    minute: 17,
    elevation: 'underground',
    elevationLabel: 'Đi ngầm (2,0 km)',
    color: PALETTE.purple,
    detail: 'Đoàn tàu hạ cốt đi ngầm dài khoảng 2 km để giữ trọn không gian kiến trúc và cảnh quan mặt đất khu tổ chức APEC.',
  },
  {
    id: 'ga-6',
    index: 6,
    name: 'Ga 6 · Trung tâm Hội nghị – Triển lãm APEC',
    role: 'Điểm đến Nam Đảo · Tổng hành trình ~20 phút',
    km: 17.59,
    minute: 20,
    elevation: 'underground',
    elevationLabel: 'Đi ngầm (Khu lõi APEC)',
    color: PALETTE.orange,
    detail: 'Kết nối trực tiếp khu lõi tổ chức Tuần lễ Cấp cao APEC 2027 bên vịnh Nam Đảo chỉ sau khoảng 20 phút từ sân bay.',
  },
];

export const LRT_PROGRESS_BARS = [
  {
    id: 'plan',
    label: 'Tiến độ dự án theo kế hoạch',
    sublabel: 'Phản ánh tổng thể từ thủ tục đầu tư, GPMB, thiết kế đến triển khai',
    value: 58.0,
    displayValue: '58%',
    color: PALETTE.turq,
  },
  {
    id: 'rails',
    label: 'Lắp đặt đường ray đơn toàn tuyến',
    sublabel: 'Đạt khoảng 20 km trên tổng khối lượng 35 km ray đơn tính đến đầu tháng 12/2026',
    value: 57.14,
    displayValue: '20 / 35 km',
    color: PALETTE.sky,
  },
  {
    id: 'construction',
    label: 'Khối lượng thi công thực tế',
    sublabel: 'Nền đường, nhà ga, cầu, hầm, đường ray và hoàn thiện cảnh quan',
    value: 36.43,
    displayValue: '36,43%',
    color: PALETTE.lime,
  },
];

export const GREEN_ROADMAP = [
  {
    year: '12/2026',
    title: 'Định hình diện mạo cảnh quan & 20 km ray đơn',
    description:
      'Hàng nghìn kỹ sư, công nhân đồng loạt hoàn thiện nền đường, nhà ga, cầu, hầm; phủ thảm cỏ xanh và trồng dải hoa giấy hai bên ray dọc ĐT.975.',
    color: PALETTE.turq,
  },
  {
    year: '31/10/2027',
    title: 'Đưa tuyến LRT Phú Quốc vào vận hành',
    description:
      'Giai đoạn 1 dự kiến vận hành 6–10 đoàn tàu năng lượng sạch (quy mô tối đa 14 đoàn tàu), đưa đón người dân và quan khách APEC 2027 chỉ trong ~20 phút.',
    color: PALETTE.orange,
  },
  {
    year: 'Trước 2030',
    title: '100% vận tải công cộng chạy điện & năng lượng sạch',
    description:
      'Theo định hướng của tỉnh An Giang, Phú Quốc tiên phong áp dụng chính sách ưu đãi hạ tầng đô thị xanh, chuyển đổi toàn bộ phương tiện công cộng sang năng lượng sạch.',
    color: PALETTE.lime,
  },
];

export const APEC_PROJECTS: ApecProject[] = [
  {
    id: 'vip-terminal',
    name: 'Nhà ga VIP · Cảng HKQT Phú Quốc',
    investor: 'Tập đoàn Sun Group',
    progress: 99.85,
    color: PALETTE.turq,
    summary: 'Gần như hoàn tất toàn bộ hạng mục đón tiếp nguyên thủ và đoàn cấp cao quốc tế dự APEC 2027.',
  },
  {
    id: 't2-terminal',
    name: 'Nhà ga hành khách T2 · Cảng HKQT Phú Quốc',
    investor: 'Tập đoàn Sun Group',
    progress: 84.45,
    color: PALETTE.sky,
    summary: 'Nâng cấp năng lực tiếp nhận hành khách quốc tế, kết nối đồng bộ đầu tuyến LRT Phú Quốc.',
  },
  {
    id: 'apec-center',
    name: 'Trung tâm Hội nghị và Triển lãm APEC',
    investor: 'Tập đoàn Sun Group',
    progress: 79.3,
    color: PALETTE.purple,
    summary: 'Công trình biểu tượng bên bờ biển Nam Đảo, nơi tuyến LRT đi ngầm 2 km xuyên qua khu lõi.',
  },
  {
    id: 'lrt-line',
    name: 'Tuyến tàu điện nhẹ LRT Phú Quốc (~9.000 tỷ đồng)',
    investor: 'BOT · 70% Nhà nước / 30% Sun Group',
    progress: 58.0,
    secondaryLabel: 'Thi công thực tế',
    secondaryProgress: 36.43,
    color: PALETTE.lime,
    summary: 'Dự kiến vận hành 31/10/2027; tiến độ tổng thể theo kế hoạch đạt 58%, thi công thực tế đạt 36,43%.',
  },
];

export const PHOTO_ARCHIVE: PhotoItem[] = [
  {
    id: 'p1',
    src: MEDIA.inspectionWalk,
    title: 'Tổng Bí thư, Chủ tịch nước Tô Lâm thị sát tuyến LRT',
    caption: 'Tổng Bí thư, Chủ tịch nước Tô Lâm cùng đoàn công tác Trung ương khảo sát thực địa công trường tuyến đường sắt nhẹ LRT Phú Quốc cuối tháng 11/2026.',
    category: 'thi-sat',
    categoryLabel: 'Chuyến thị sát',
    aspect: 'standard',
  },
  {
    id: 'p2',
    src: MEDIA.inspectionGifts,
    title: 'Thăm hỏi, động viên kỹ sư và công nhân',
    caption: 'Tổng Bí thư, Chủ tịch nước Tô Lâm trao quà động viên đội ngũ kỹ sư, công nhân đang ngày đêm thi công trên công trường tuyến LRT phục vụ APEC 2027.',
    category: 'thi-sat',
    categoryLabel: 'Chuyến thị sát',
    aspect: 'standard',
  },
  {
    id: 'p3',
    src: MEDIA.constructionTransition,
    title: 'Điểm giao thoa giữa đoạn phủ cỏ và công trường lao ray',
    caption: 'Từ đoạn ray đôi đã phủ cỏ xanh, dựng lan can trắng đến khu vực đang lắp đặt đường ray bằng giàn cẩu vàng phía trước, diện mạo tuyến LRT hiện rõ từng ngày.',
    category: 'cong-truong',
    categoryLabel: 'Công trường',
    aspect: 'standard',
  },
  {
    id: 'p4',
    src: MEDIA.constructionTunnel,
    title: 'Thi công cửa hầm và lao lắp đường ray',
    caption: 'Hàng nghìn kỹ sư và công nhân tranh thủ thời tiết thuận lợi hoàn thiện nền đường, hạng mục hầm và lắp đặt hệ thống đường ray trên tuyến.',
    category: 'cong-truong',
    categoryLabel: 'Công trường',
    aspect: 'standard',
  },
  {
    id: 'p5',
    src: MEDIA.realPerspective,
    title: 'Thảm cỏ xanh và lan can trắng dọc tuyến ĐT.975',
    caption: 'Đoạn tuyến mẫu đã hoàn thiện thảm cỏ xanh bên đường ray, hàng rào lan can trắng và các khóm hoa giấy bắt đầu được trồng dọc hai bên.',
    category: 'canh-quan',
    categoryLabel: 'Cảnh quan & Phối cảnh',
    aspect: 'wide',
  },
  {
    id: 'p6',
    src: MEDIA.workersGrassTrack,
    title: 'Chăm chút từng mét cỏ bên đường ray đôi',
    caption: 'Công nhân kiểm tra và hoàn thiện lớp thảm cỏ xanh giữa các thanh ray thép, tạo nên tuyến tàu điện nhẹ thân thiện với sinh thái đảo Ngọc.',
    category: 'canh-quan',
    categoryLabel: 'Cảnh quan & Phối cảnh',
    aspect: 'standard',
  },
  {
    id: 'p7',
    src: MEDIA.closeupRailsGrass,
    title: 'Cận cảnh đường ray, thảm cỏ và dải hoa giấy',
    caption: 'Chi tiết kỹ thuật mặt cắt ray đặt êm trong thảm cỏ xanh, kết hợp lan can uốn vòm trắng và hàng hoa giấy dọc dải phân cách ĐT.975.',
    category: 'canh-quan',
    categoryLabel: 'Cảnh quan & Phối cảnh',
    aspect: 'standard',
  },
  {
    id: 'p8',
    src: MEDIA.dt975Corridor,
    title: 'Toàn cảnh hành lang ĐT.975 tập kết ray thép',
    caption: 'Hành lang thẳng tắp dài dọc dải phân cách giữa ĐT.975 với hàng loạt bó ray thép tập kết sẵn sàng lắp đặt — tính đến đầu tháng 12/2026 đã hoàn thành khoảng 20/35 km ray đơn.',
    category: 'cong-truong',
    categoryLabel: 'Công trường',
    aspect: 'standard',
  },
  {
    id: 'p9',
    src: MEDIA.realTopDown,
    title: 'Góc nhìn flycam mặt cắt thảm cỏ xanh trên ray',
    caption: 'Nhìn thẳng đứng từ trên cao, dải đường ray đôi phủ cỏ xanh tạo thành trục sinh thái nổi bật giữa lòng đại lộ ĐT.975.',
    category: 'canh-quan',
    categoryLabel: 'Cảnh quan & Phối cảnh',
    aspect: 'wide',
  },
  {
    id: 'p10',
    src: MEDIA.renderPerspective,
    title: 'Phối cảnh hoàn thiện trục đa phương thức ĐT.975',
    caption: 'Khi hoàn thiện, sắc màu hoa giấy, thảm cỏ xanh và đoàn tàu điện nhẹ sẽ trở thành điểm nhấn của trục giao thông từ sân bay Phú Quốc tới trung tâm APEC.',
    category: 'canh-quan',
    categoryLabel: 'Cảnh quan & Phối cảnh',
    aspect: 'wide',
  },
  {
    id: 'p11',
    src: MEDIA.renderTopDown,
    title: 'Phối cảnh mặt bằng đoàn tàu lướt giữa dải hoa giấy',
    caption: 'Góc nhìn từ trên cao phối cảnh đoàn tàu điện nhẹ vận hành bằng năng lượng sạch chạy song song cùng đại lộ rợp bóng cây xanh.',
    category: 'canh-quan',
    categoryLabel: 'Cảnh quan & Phối cảnh',
    aspect: 'pano',
  },
  {
    id: 'p12',
    src: MEDIA.compareVertical,
    title: 'Đối chiếu thực tế và phối cảnh góc nhìn dọc tuyến',
    caption: 'Sự chuyển mình từ công trường giai đoạn hoàn thiện cảnh quan sang hình hài đại lộ giao thông xanh phục vụ APEC 2027.',
    category: 'canh-quan',
    categoryLabel: 'Cảnh quan & Phối cảnh',
    aspect: 'wide',
  },
  {
    id: 'p13',
    src: MEDIA.compareHorizontal,
    title: 'Đối chiếu thực tế và phối cảnh góc nhìn từ trên cao',
    caption: 'So sánh trực diện tỷ lệ hình học giữa mặt bằng thi công thực tế tháng 12/2026 và thiết kế cảnh quan tổng thể trục ĐT.975.',
    category: 'canh-quan',
    categoryLabel: 'Cảnh quan & Phối cảnh',
    aspect: 'wide',
  },
  {
    id: 'p14',
    src: MEDIA.apecComplexDusk,
    title: 'Cụm công trình Trung tâm Hội nghị & Triển lãm APEC về đêm',
    caption: 'Toàn cảnh cụm công trình trọng điểm APEC 2027 bên vịnh Nam Đảo — nơi Trung tâm Hội nghị và Triển lãm APEC đã đạt 79,3% tiến độ.',
    category: 'apec',
    categoryLabel: 'Cụm APEC 2027',
    aspect: 'wide',
  },
];
