/* =====================================================================
   data.js – DỮ LIỆU HOẠT ĐỘNG & CLB CỦA PICK YOUR PACE
   Cách 1 (dễ nhất): mở admin.html, thêm/sửa/xóa bằng form, rồi bấm "Tải data.js"
                     ở tab Dữ liệu và thay file này.
   Cách 2: sửa tay trực tiếp ở đây (mỗi hoạt động là một khối { ... }).
           - date: ngày diễn ra, dạng 'YYYY-MM-DD'      - deadline: dạng 'DD/MM/YYYY'
           - Sau khi sửa tay, đổi updatedAt thành thời điểm hiện tại (hoặc bấm "Xóa bản
             chỉnh sửa trên trình duyệt" ở admin.html) để trình duyệt dùng dữ liệu mới.
   ===================================================================== */
const PYP_DEFAULT_DATA = {
  updatedAt: '2026-11-28T00:00:00.000Z',
  skills: [
    'Public Speaking', 'Giải Case', 'Excel & Phân tích dữ liệu',
    'Thiết kế (Canva/Figma)', 'Tiếng Anh giao tiếp', 'Quản lý dự án',
    'Content Marketing', 'Tài chính doanh nghiệp', 'Làm việc nhóm',
    'Thể thao & Thể lực'
  ],
  domains: [
    'Marketing & Truyền thông', 'Tài chính & Chứng khoán',
    'Logistics & Chuỗi cung ứng', 'Kinh doanh & Giải Case',
    'Học thuật & NCKH', 'Tình nguyện & Cộng đồng',
    'Thể thao & Sức khỏe', 'Văn hóa & Nghệ thuật',
    'Ngoại ngữ & Hội nhập', 'Công nghệ & Đổi mới sáng tạo'
  ],
  events: [
    {
      id: 'ev1',
      title: 'Cuộc thi Giải Case Kinh doanh: BUSINESS CHALLENGES 2026',
      org: 'CLB Kinh doanh & Tiếng Anh (BEC - FTU HCMC)',
      clubCode: 'BEC',
      type: 'Cuộc thi',
      domain: 'Kinh doanh & Giải Case',
      goalTags: ['case'],
      skills: ['Giải Case', 'Public Speaking', 'Tiếng Anh giao tiếp'],
      targetAudience: 'Sinh viên Năm 1 – Năm 3 toàn trường đam mê phân tích kinh doanh',
      benefits: 'Cọ xát đề bài doanh nghiệp thật, mentoring 1-1 từ chuyên gia MNCs, +8 ĐRL',
      hoursPerWeek: 4,
      workloadLabel: 'Trung bình – Nặng (4h/tuần)',
      deadline: '02/12/2026',
      date: '2026-12-04',
      scheduleTime: '18:00 - 21:00 (Vòng Training 1)',
      fanpageUrl: 'https://facebook.com',
      timeline: [
        '02/12: Đóng đơn đăng ký đội thi (3 thành viên)',
        '04/12: Workshop giải mã đề bài & Framework phân tích Case',
        '12/12: Vòng loại sơ khảo (Nộp Proposal 10 slides)',
        '20/12: Chung kết & Pitching trước Ban giám khảo'
      ],
      bookletPages: [
        'TRANG 1/3 — TỔNG QUAN CUỘC THI: Business Challenges là sân chơi giải Business Case thường niên quy mô lớn nhất do BEC tổ chức tại FTU HCMC.',
        'TRANG 2/3 — CƠ CẤU GIẢI THƯỞNG & QUYỀN LỢI: Tổng giá trị giải thưởng 50 triệu đồng + Suất thực tập Fast-track tại tập đoàn đa quốc gia.',
        'TRANG 3/3 — TIÊU CHÍ ĐÁNH GIÁ: Tư duy logic (35%), Tính thực thi của giải pháp (35%), Kỹ năng trình bày & Phản biện tiếng Anh (30%).'
      ]
    },
    {
      id: 'ev2',
      title: 'Workshop: DATA ANALYTICS FOR BEGINNERS IN MARKETING',
      org: 'CLB Truyền thông & Marketing (FTU Zone)',
      clubCode: 'FTU Zone',
      type: 'Workshop',
      domain: 'Marketing & Truyền thông',
      goalTags: ['network'],
      skills: ['Excel & Phân tích dữ liệu', 'Content Marketing'],
      targetAudience: 'Tân sinh viên K64, K63 muốn ứng dụng dữ liệu vào chiến dịch Marketing',
      benefits: 'Thực hành trực tiếp trên bộ dữ liệu thật, nhận E-Certificate & +4 ĐRL',
      hoursPerWeek: 2,
      workloadLabel: 'Nhẹ — 1 buổi duy nhất (2h)',
      deadline: '01/12/2026',
      date: '2026-12-03',
      scheduleTime: '18:00 - 20:00 (Hội trường B)',
      fanpageUrl: 'https://facebook.com',
      timeline: [
        '18:00 - 18:15: Check-in & Giao lưu đầu giờ',
        '18:15 - 19:15: Diễn giả chia sẻ tư duy đọc chỉ số Marketing',
        '19:15 - 20:00: Thực hành mini-case & Q&A nhận quà'
      ],
      bookletPages: [
        'TRANG 1/2 — NỘI DUNG CHÍNH: Hướng dẫn đọc hiểu các chỉ số đo lường hiệu quả chiến dịch (CTR, Conversion Rate, ROI) bằng Excel.',
        'TRANG 2/2 — DIỄN GIẢ KHÁCH MỜI: Chị Lê Minh Thư — Senior Brand Executive (Cựu sinh viên K58 FTU HCMC).'
      ]
    },
    {
      id: 'ev3',
      title: 'Talkshow: SUPPLY CHAIN & LOGISTICS TRONG KỶ NGUYÊN XANH',
      org: 'CLB Logistics & Chuỗi cung ứng (LSC - FTU HCMC)',
      clubCode: 'LSC',
      type: 'Talkshow',
      domain: 'Logistics & Chuỗi cung ứng',
      goalTags: ['network'],
      skills: ['Quản lý dự án', 'Tiếng Anh giao tiếp'],
      targetAudience: 'Sinh viên quan tâm ngành Xuất nhập khẩu, Vận tải & Chuỗi cung ứng',
      benefits: 'Gặp gỡ quản lý cấp cao từ các hãng tàu quốc tế, mở rộng network, +4 ĐRL',
      hoursPerWeek: 2,
      workloadLabel: 'Nhẹ — 1 buổi duy nhất (2h)',
      deadline: '04/12/2026',
      date: '2026-12-07',
      scheduleTime: '08:30 - 11:00 (Hội trường A)',
      fanpageUrl: 'https://facebook.com',
      timeline: [
        '08:30 - 09:00: Đón khách & Tham quan gian hàng doanh nghiệp',
        '09:00 - 10:15: Tọa đàm xu hướng Green Logistics tại Việt Nam',
        '10:15 - 11:00: Networking tự do cùng diễn giả'
      ],
      bookletPages: [
        'TRANG 1/2 — GIỚI THIỆU CHƯƠNG TRÌNH: Cập nhật bức tranh chuyển đổi xanh trong vận hành chuỗi cung ứng toàn cầu.',
        'TRANG 2/2 — LƯU Ý THAM DỰ: Trang phục lịch sự (Smart Casual), mang theo thẻ sinh viên để tích điểm rèn luyện.'
      ]
    },
    {
      id: 'ev4',
      title: 'Cuộc thi Phân tích Đầu tư: STOCK BATTLE 2026',
      org: 'CLB Chứng khoán (FSC - FTU HCMC)',
      clubCode: 'FSC',
      type: 'Cuộc thi',
      domain: 'Tài chính & Chứng khoán',
      goalTags: ['case'],
      skills: ['Excel & Phân tích dữ liệu', 'Tài chính doanh nghiệp'],
      targetAudience: 'Sinh viên yêu thích đầu tư tài chính, định giá cổ phiếu',
      benefits: 'Trải nghiệm đầu tư giả lập trên sàn thật, học phân tích báo cáo tài chính, +8 ĐRL',
      hoursPerWeek: 4,
      workloadLabel: 'Trung bình – Nặng (4h/tuần)',
      deadline: '05/12/2026',
      date: '2026-12-06',
      scheduleTime: '13:30 - 16:30 (Vòng Phỏng vấn đội)',
      fanpageUrl: 'https://facebook.com',
      timeline: [
        '05/12: Hạn chót mở tài khoản giao dịch mô phỏng',
        '06/12: Training kỹ thuật đọc biểu đồ & định giá cơ bản',
        '08/12 - 22/12: 2 tuần giao dịch thực tế trên sàn giả lập'
      ],
      bookletPages: [
        'TRANG 1/2 — THỂ LỆ STOCK BATTLE: Mỗi thí sinh được cấp vốn ảo 500 triệu VNĐ để giao dịch theo biến động thị trường thực.',
        'TRANG 2/2 — HỖ TRỢ TỪ FSC: Có đội ngũ Mentor hướng dẫn từ con số 0 cho sinh viên chưa từng đầu tư.'
      ]
    },
    {
      id: 'ev5',
      title: 'Tuyển Cộng tác viên Ban Sự kiện & Đối ngoại (Đợt bổ sung)',
      org: 'CLB Kế toán – Kiểm toán (BAC - FTU HCMC)',
      clubCode: 'BAC',
      type: 'Tuyển CLB',
      domain: 'Tài chính & Chứng khoán',
      goalTags: ['clb'],
      skills: ['Quản lý dự án', 'Public Speaking', 'Làm việc nhóm'],
      targetAudience: 'Sinh viên K64, K63 năng động muốn rèn kỹ năng tổ chức sự kiện',
      benefits: 'Trở thành thành viên chính thức của CLB học thuật hàng đầu, rèn tác phong chuyên nghiệp',
      hoursPerWeek: 5,
      workloadLabel: 'Nặng — Cam kết dài hạn (5h/tuần)',
      deadline: '03/12/2026',
      date: '2026-12-05',
      scheduleTime: '18:30 - 20:30 (Phỏng vấn trực tiếp)',
      fanpageUrl: 'https://facebook.com',
      timeline: [
        '03/12: Đóng đơn đăng ký CV online',
        '05/12: Vòng Phỏng vấn trực tiếp tại cơ sở II',
        '08/12: Công bố kết quả & Onboarding thành viên mới'
      ],
      bookletPages: [
        'TRANG 1/2 — VỀ BAN SỰ KIỆN & ĐỐI NGOẠI BAC: Trực tiếp vận hành các cuộc thi học thuật quy mô toàn thành phố.',
        'TRANG 2/2 — QUYỀN LỢI CTV: Được đào tạo bài bản từ kỹ năng viết proposal, làm việc với nhà tài trợ đến điều phối sân khấu.'
      ]
    },
    {
      id: 'ev6',
      title: 'Workshop: PUBLIC SPEAKING & PITCHING TỰ TIN TRƯỚC ĐÁM ĐÔNG',
      org: 'Đội Công tác Xã hội & Kỹ năng mềm FTU HCMC',
      clubCode: 'Đội CTXH',
      type: 'Workshop',
      domain: 'Tình nguyện & Cộng đồng',
      goalTags: ['drl'],
      skills: ['Public Speaking', 'Làm việc nhóm'],
      targetAudience: 'Tất cả sinh viên muốn cải thiện sự tự tin khi thuyết trình nhóm',
      benefits: 'Thực hành sửa giọng nói, ngôn ngữ hình thể tại chỗ, +5 ĐRL',
      hoursPerWeek: 2,
      workloadLabel: 'Nhẹ — 1 buổi duy nhất (2h)',
      deadline: '05/12/2026',
      date: '2026-12-07',
      scheduleTime: '14:00 - 16:30 (Phòng B204)',
      fanpageUrl: 'https://facebook.com',
      timeline: [
        '14:00 - 14:45: Vượt qua nỗi sợ sân khấu & cấu trúc bài nói 3 phút',
        '14:45 - 16:00: Chia nhóm thực hành Pitching ngẫu hứng',
        '16:00 - 16:30: Nhận xét cá nhân từ huấn luyện viên'
      ],
      bookletPages: [
        'TRANG 1/1 — WORKSHOP THỰC CHIẾN: Giới hạn 50 sinh viên đăng ký sớm nhất để đảm bảo ai cũng được lên sân khấu thực hành.'
      ]
    },
    {
      id: 'ev7',
      title: 'Giải cầu lông nội bộ FBT’26 – Phân hiệu FTU HCMC',
      org: 'CLB Cầu lông FTU HCMC (FTU HCMC Badminton Team)',
      clubCode: 'FBT',
      type: 'Cuộc thi',
      domain: 'Thể thao & Sức khỏe',
      goalTags: ['network'],
      skills: ['Thể thao & Thể lực'],
      targetAudience: 'Sinh viên Phân hiệu Trường ĐH Ngoại thương tại TP.HCM (giải nội bộ)',
      benefits: 'Thi đấu giao lưu, rèn luyện sức khỏe và kết nối cộng đồng cầu lông FTU HCMC',
      hoursPerWeek: 4,
      workloadLabel: 'Trung bình — 1 buổi thi đấu (4h)',
      deadline: '03/12/2026',
      date: '2026-12-06',
      scheduleTime: '08:00 - 12:00 (Địa điểm theo thông báo của BTC)',
      fanpageUrl: 'https://www.facebook.com/ftu2badmintonteam/posts/fbt-26-ch%C3%ADnh-th%E1%BB%A9c-m%E1%BB%9F-%C4%91%C6%A1n-gi%E1%BA%A3i-c%E1%BA%A7u-l%C3%B4ng-n%E1%BB%99i-b%E1%BB%99-ph%C3%A2n-hi%E1%BB%87u-tr%C6%B0%E1%BB%9Dng-%C4%91%E1%BA%A1i-h%E1%BB%8Dc-ngo%E1%BA%A1i-th%C6%B0/1593940392761190/',
      timeline: [
        'Mở đơn đăng ký giải cầu lông nội bộ FBT’26 (theo bài đăng của đội)',
        '03/12: Hạn đăng ký (tạm tính, đối chiếu bài đăng gốc)',
        '06/12: Ngày thi đấu 08:00 - 12:00 (tạm tính, đối chiếu bài đăng gốc)'
      ],
      bookletPages: [
        'TRANG 1/1 — THÔNG TIN GIẢI: FBT’26 là giải cầu lông nội bộ do CLB Cầu lông FTU HCMC tổ chức dành cho sinh viên Phân hiệu. Hạn đăng ký, lịch thi đấu và thể thức đang là số tạm tính, vui lòng đối chiếu bài đăng gốc trên Fanpage trước khi đăng ký.'
      ]
    }
  ],
  clubs: [
    {
      code: 'BEC',
      name: 'CLB Kinh doanh & Tiếng Anh (Business & English Club)',
      category: 'Học thuật • Kinh doanh & Tiếng Anh',
      desc: 'CLB học thuật lâu đời với môi trường sử dụng tiếng Anh năng động, chuyên tổ chức các cuộc thi giải Business Case.',
      departments: 'Ban Chuyên môn, Ban Truyền thông, Ban Đối ngoại, Ban Nhân sự - Sự kiện',
      signatureEvents: 'Business Challenges, BEC Speaking Contest, Chuỗi Training Case'
    },
    {
      code: 'FSC',
      name: 'CLB Chứng khoán (FTU Securities Club)',
      category: 'Học thuật • Tài chính & Đầu tư',
      desc: 'Nơi kết nối sinh viên đam mê thị trường tài chính, chứng khoán, phân tích đầu tư và quản trị danh mục.',
      departments: 'Ban Nghiên cứu & Phân tích, Ban Truyền thông, Ban Đối ngoại, Ban Tổ chức',
      signatureEvents: 'Stock Battle, Bản tin tài chính tuần, Hội thảo Đầu tư thực chiến'
    },
    {
      code: 'LSC',
      name: 'CLB Logistics & Quản lý chuỗi cung ứng',
      category: 'Học thuật • Logistics & Supply Chain',
      desc: 'Cầu nối giữa sinh viên Ngoại thương với các doanh nghiệp xuất nhập khẩu, cảng biển và chuỗi cung ứng.',
      departments: 'Ban Học thuật, Ban Sự kiện, Ban Truyền thông, Ban Quan hệ doanh nghiệp',
      signatureEvents: 'Logistics Talent, Field-trip thực tế cảng & kho vận'
    },
    {
      code: 'FTU Zone',
      name: 'CLB Truyền thông & Marketing FTU Zone',
      category: 'Chuyên môn • Truyền thông & Sáng tạo',
      desc: 'Kênh truyền thông sinh viên năng động, nơi rèn luyện tư duy sáng tạo nội dung, thiết kế, quay dựng và tổ chức chiến dịch.',
      departments: 'Ban Nội dung (Content), Ban Thiết kế (Design), Ban Media, Ban Đối ngoại',
      signatureEvents: 'Chiến dịch chào đón Tân sinh viên, Workshop Creative & Branding'
    },
    {
      code: 'BAC',
      name: 'CLB Kế toán – Kiểm toán (Business Accounting Club)',
      category: 'Học thuật • Kế toán – Kiểm toán – Tài chính',
      desc: 'Đơn vị chuyên môn uy tín kết nối sinh viên với khối doanh nghiệp Big4 và các hiệp hội nghề nghiệp quốc tế (ACCA, ICAEW).',
      departments: 'Ban Chuyên môn, Ban Sự kiện, Ban Truyền thông, Ban Đối ngoại',
      signatureEvents: 'Wiser than Yesterday, Audit & Accounting Career Fair'
    },
    {
      code: 'Đội CTXH',
      name: 'Đội Công tác Xã hội FTU HCMC',
      category: 'Tình nguyện • Cộng đồng & Kỹ năng',
      desc: 'Môi trường giàu tình cảm, rèn luyện tinh thần trách nhiệm cộng đồng thông qua các chiến dịch thiện nguyện lớn.',
      departments: 'Ban Tổ chức, Ban Truyền thông, Ban Hậu cần, Ban Văn nghệ',
      signatureEvents: 'Chiến dịch Xuân Tình Nguyện, Mùa Hè Xanh, Trung Thu Cho Em'
    },
    {
      code: 'FBT',
      name: 'CLB Cầu lông FTU HCMC (FTU HCMC Badminton Team)',
      category: 'Thể thao • Cầu lông',
      desc: 'Đội cầu lông của Phân hiệu Trường ĐH Ngoại thương tại TP.HCM, tổ chức các giải đấu cầu lông nội bộ và giải mở rộng cho sinh viên.',
      departments: 'Xem cơ cấu ban chuyên môn trên Fanpage của đội',
      signatureEvents: 'FOBT 2026 (FTU HCMC Open Badminton Tournament, 23–24/05/2026), FBT’26 – giải cầu lông nội bộ'
    }
  ]
};
