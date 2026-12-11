export type Language = 'vi' | 'en';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'web';
  categoryLabel: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  metrics: { label: LocalizedText; value: string }[];
  tech: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
  year: string;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  period: LocalizedText;
  location: LocalizedText;
  type: 'work' | 'education';
  summary: LocalizedText;
  highlights: { vi: string[]; en: string[] };
  stack: string[];
}

export interface TechItem {
  name: string;
  category: 'languages' | 'web_sys' | 'office';
  level: LocalizedText;
  accent: string;
}

export interface CertificationItem {
  title: LocalizedText;
  subtitle: LocalizedText;
  badge: LocalizedText;
  accent: string;
}

/**
 * TRUNG TÂM DỮ LIỆU CÁ NHÂN (Edit thông tin của bạn tại đây)
 * Chỉ cần chỉnh sửa file này là toàn bộ website sẽ tự động cập nhật cả Tiếng Việt và Tiếng Anh.
 */
export const profileData = {
  personal: {
    name: 'Trần Đức Chính',
    shortName: 'Đức Chính',
    handle: '@ducchinh.dev',
    avatar: '/images/avatar.png',
    email: 'tdchinh04@gmail.com',
    location: {
      vi: 'TP. Cần Thơ, Việt Nam',
      en: 'Can Tho City, Vietnam',
    },
    timezone: 'Asia/Ho_Chi_Minh',
    availability: {
      isOpen: true,
      vi: 'Sẵn sàng cho cơ hội Kỹ sư An toàn Thông tin',
      en: 'Open to Information Security Opportunities',
    },
    roles: {
      vi: [
        'Kỹ sư An toàn Thông tin',
        'Kỹ sư Công nghệ Thông tin',
        'Thiết kế Web & Quản lý Hệ thống',
      ],
      en: [
        'Information Security Engineer',
        'Information Technology Engineer',
        'Web & System Administration',
      ],
    },
    headline: {
      vi: 'Kỹ sư An toàn Thông tin & Xây dựng, Vận hành Hệ thống Web.',
      en: 'Information Security Engineer & Web System Builder.',
    },
    subheadline: {
      vi: 'Tốt nghiệp Kỹ sư Công nghệ Thông tin tại Đại học Công nghệ Kỹ thuật Vĩnh Long (VLUTE), định hướng An toàn Thông tin cùng kỹ năng lập trình, thiết kế website, deploy và bảo trì hệ thống.',
      en: 'Graduated as an Information Technology Engineer from VLUTE, focused on Information Security alongside programming, web design, deployment, and system maintenance.',
    },
    cvUrl: '#contact',
    socials: {
      facebook: 'https://www.facebook.com/hnihccud',
      tiktok: 'https://www.tiktok.com/@hnihc_cud',
    },
  },

  nav: {
    about: { vi: 'Giới thiệu', en: 'About' },
    skills: { vi: 'Năng lực', en: 'Skills' },
    projects: { vi: 'Dự án', en: 'Projects' },
    experience: { vi: 'Hành trình', en: 'Journey' },
    contact: { vi: 'Liên hệ', en: 'Contact' },
  },

  hero: {
    ctaPrimary: { vi: 'Xem dự án', en: 'View Projects' },
    ctaSecondary: { vi: 'Liên hệ', en: 'Contact Me' },
    ctaCopyEmail: { vi: 'Sao chép Email', en: 'Copy Email' },
    copiedNotice: { vi: 'Đã sao chép email vào bộ nhớ tạm!', en: 'Email copied to clipboard!' },
    scrollHint: { vi: 'Cuộn xuống để khám phá', en: 'Scroll to explore' },
  },

  about: {
    sectionLabel: { vi: '01 / GIỚI THIỆU', en: '01 / OVERVIEW' },
    sectionTitle: { vi: 'Tổng quan về bản thân', en: 'About Me' },
    bioTitle: {
      vi: 'Nền tảng Kỹ sư CNTT & Định hướng An toàn Thông tin',
      en: 'IT Engineering Foundation & Information Security Focus',
    },
    bioText: {
      vi: 'Tốt nghiệp Kỹ sư Công nghệ Thông tin tại Đại học Công nghệ Kỹ thuật Vĩnh Long (VLUTE). Có nền tảng về thiết kế hệ thống mạng, lập trình (C++, Java, C#, Python, HTML), thiết kế website, deploy/up host, bảo trì và quản lý hệ thống.',
      en: 'Graduated in Information Technology Engineering from VLUTE. Experienced in network system design, programming (C++, Java, C#, Python, HTML), web design, hosting deployment, and system maintenance.',
    },
    stats: [
      { value: '2026', label: { vi: 'Tốt nghiệp Kỹ sư CNTT', en: 'IT Engineer Graduate' } },
      { value: 'VLUTE', label: { vi: 'ĐH CNKT Vĩnh Long', en: 'VLUTE University' } },
      { value: 'B1', label: { vi: 'Chứng chỉ Tiếng Anh', en: 'English Level' } },
    ],
    focusCard: {
      title: { vi: 'Chuyên môn chính', en: 'Core Focus' },
      items: {
        vi: [
          'An toàn Thông tin & Thiết kế hệ thống mạng',
          'Thiết kế Website, Deploy & Up Host',
          'Bảo trì và quản lý vận hành hệ thống',
        ],
        en: [
          'Information Security & Network System Design',
          'Website Design, Deployment & Hosting',
          'System Maintenance & Administration',
        ],
      },
    },
    philosophyCard: {
      title: { vi: 'Mục tiêu nghề nghiệp', en: 'Career Goal' },
      quote: {
        vi: '"Áp dụng kiến thức Kỹ sư An toàn Thông tin và kỹ năng xây dựng, quản trị hệ thống để đóng góp giá trị thực tế, bền vững cho doanh nghiệp."',
        en: '"Applying Information Security engineering and system management skills to deliver reliable, practical value."',
      },
    },
    terminal: {
      title: 'ducchinh@profile:~',
      commands: [
        {
          cmd: 'whoami',
          output: {
            vi: 'Trần Đức Chính — Kỹ sư An toàn Thông tin | Tốt nghiệp Kỹ sư CNTT tại VLUTE (2022–2026).',
            en: 'Tran Duc Chinh — Information Security Engineer | IT Engineering Graduate from VLUTE (2022–2026).',
          },
        },
        {
          cmd: 'cat skills.txt',
          output: {
            vi: 'C++, Java, C#, Python, HTML | Thiết kế Web, Deploy & Bảo trì hệ thống | Word, PowerPoint, Excel.',
            en: 'C++, Java, C#, Python, HTML | Web Design, Deploy & System Maintenance | Word, PowerPoint, Excel.',
          },
        },
        {
          cmd: 'cat certs.txt',
          output: {
            vi: 'Thiết kế hệ thống mạng • Ứng dụng CNTT Cơ Bản • Anh văn trình độ B1.',
            en: 'Network System Design • Basic IT Application • English B1.',
          },
        },
      ],
    },
  },

  skills: {
    sectionLabel: { vi: '02 / NĂNG LỰC CHUYÊN MÔN', en: '02 / COMPETENCIES' },
    sectionTitle: { vi: 'Kỹ năng & Chứng chỉ', en: 'Skills & Certifications' },
    sectionDesc: {
      vi: 'Tổng hợp ngôn ngữ lập trình, kỹ năng thiết kế web – vận hành hệ thống, tin học văn phòng và các chứng chỉ đã đạt được.',
      en: 'Programming languages, web & system operations, office productivity tools, and earned certifications.',
    },
    categories: [
      { id: 'all', label: { vi: 'Tất cả', en: 'All' } },
      { id: 'languages', label: { vi: 'Ngôn ngữ lập trình', en: 'Languages' } },
      { id: 'web_sys', label: { vi: 'Web, Deploy & Hệ thống', en: 'Web & Systems' } },
      { id: 'office', label: { vi: 'Tin học văn phòng', en: 'Office Suite' } },
    ] as const,
    items: [
      { name: 'C++', category: 'languages', level: { vi: 'Đã học & sử dụng', en: 'Practical' }, accent: 'from-blue-500/20 to-indigo-500/20' },
      { name: 'Java', category: 'languages', level: { vi: 'Đã học & sử dụng', en: 'Practical' }, accent: 'from-orange-500/20 to-rose-500/20' },
      { name: 'C#', category: 'languages', level: { vi: 'Đã học & sử dụng', en: 'Practical' }, accent: 'from-violet-500/20 to-purple-500/20' },
      { name: 'Python', category: 'languages', level: { vi: 'Đã học & sử dụng', en: 'Practical' }, accent: 'from-cyan-500/20 to-blue-500/20' },
      { name: 'HTML', category: 'languages', level: { vi: 'Thành thạo', en: 'Proficient' }, accent: 'from-amber-500/20 to-orange-500/20' },
      { name: 'Thiết kế Website', category: 'web_sys', level: { vi: 'Thực hành tốt', en: 'Proficient' }, accent: 'from-indigo-500/20 to-cyan-500/20' },
      { name: 'Deploy & Up Host', category: 'web_sys', level: { vi: 'Thực hành tốt', en: 'Proficient' }, accent: 'from-emerald-500/20 to-teal-500/20' },
      { name: 'Bảo trì & Quản lý hệ thống', category: 'web_sys', level: { vi: 'Chuyên môn', en: 'Core' }, accent: 'from-sky-500/20 to-blue-600/20' },
      { name: 'Thiết kế Hệ thống mạng', category: 'web_sys', level: { vi: 'Chứng chỉ nghề', en: 'Certified' }, accent: 'from-teal-500/20 to-cyan-500/20' },
      { name: 'Microsoft Word', category: 'office', level: { vi: 'Thành thạo', en: 'Proficient' }, accent: 'from-blue-600/20 to-sky-500/20' },
      { name: 'Microsoft PowerPoint', category: 'office', level: { vi: 'Thành thạo', en: 'Proficient' }, accent: 'from-orange-500/20 to-amber-500/20' },
      { name: 'Microsoft Excel', category: 'office', level: { vi: 'Thành thạo', en: 'Proficient' }, accent: 'from-emerald-600/20 to-green-500/20' },
    ] as TechItem[],
    certificationsTitle: {
      vi: 'Chứng chỉ & Trình độ Ngoại ngữ',
      en: 'Certifications & Language Level',
    },
    certifications: [
      {
        title: {
          vi: 'Chứng chỉ Kỹ năng nghề Thiết kế Hệ thống mạng',
          en: 'Vocational Certificate in Network System Design',
        },
        subtitle: {
          vi: 'Chứng nhận năng lực thiết kế và triển khai hệ thống mạng.',
          en: 'Certified competency in network system design and setup.',
        },
        badge: { vi: 'Chứng chỉ nghề', en: 'Vocational Cert' },
        accent: 'from-cyan-500/20 to-indigo-500/20',
      },
      {
        title: {
          vi: 'Chứng chỉ Ứng dụng CNTT Cơ Bản',
          en: 'Basic IT Application Certificate (UDCNTT)',
        },
        subtitle: {
          vi: 'Sử dụng thành thạo Microsoft Word, PowerPoint và Excel trong công việc.',
          en: 'Proficient in Microsoft Word, PowerPoint, and Excel.',
        },
        badge: { vi: 'UDCNTT Cơ Bản', en: 'Basic IT' },
        accent: 'from-emerald-500/20 to-teal-500/20',
      },
      {
        title: {
          vi: 'Chứng chỉ Anh Văn tương đương trình độ B1',
          en: 'English Certificate Equivalent to B1',
        },
        subtitle: {
          vi: 'Đáp ứng khả năng đọc hiểu tài liệu và giao tiếp tiếng Anh trình độ B1.',
          en: 'B1 level English for reading technical documents and communication.',
        },
        badge: { vi: 'Trình độ B1', en: 'B1 Level' },
        accent: 'from-violet-500/20 to-indigo-500/20',
      },
    ] as CertificationItem[],
  },

  projects: {
    sectionLabel: { vi: '03 / DỰ ÁN ĐÃ THỰC HIỆN', en: '03 / PROJECTS' },
    sectionTitle: { vi: 'Sản phẩm Website đã làm', en: 'Web Projects Built' },
    sectionDesc: {
      vi: 'Những trang web thực tế đã tự thiết kế, triển khai (deploy/up host) và hoàn thiện trong quá trình học tập.',
      en: 'Websites designed, deployed, and maintained during my studies.',
    },
    filters: [
      { id: 'all', label: { vi: 'Tất cả', en: 'All' } },
    ] as const,
    viewDetails: { vi: 'Xem chi tiết', en: 'Details' },
    liveDemo: { vi: 'Truy cập Web', en: 'Visit Site' },
    sourceCode: { vi: 'Mã nguồn', en: 'Source Code' },
    modalLabels: {
      problem: { vi: 'Mục tiêu xây dựng', en: 'Project Goal' },
      solution: { vi: 'Chức năng & Triển khai', en: 'Features & Deployment' },
      impact: { vi: 'Điểm nổi bật', en: 'Highlights' },
      techUsed: { vi: 'Kỹ thuật sử dụng', en: 'Technologies' },
    },
    items: [
      {
        id: 'bep-1979',
        title: 'Bếp 1979 — Đặt đồ ăn Online',
        category: 'web',
        categoryLabel: { vi: 'Website Bán hàng', en: 'E-Commerce Web' },
        year: '2025',
        featured: true,
        tagline: {
          vi: 'Website đặt đồ ăn trực tuyến với tìm kiếm món, Flash Sale đếm ngược, Giỏ hàng, Đăng nhập/Đăng ký, Voucher và chuyển đổi Sáng/Tối — Việt/Anh.',
          en: 'Online food ordering website with search, Flash Sale countdown, Cart, Auth, Vouchers, and Dark/Light + VI/EN toggles.',
        },
        description: {
          vi: 'Trang web bán đồ ăn thực hiện trong thời gian đi học, hoàn thiện đầy đủ giao diện, luồng đặt món (Đồ ăn, Nước uống, Bánh kẹo, Kem, Giỏ hàng, Lịch sử đơn, Phản hồi, Voucher) và đã được deploy trực tuyến lên Cloudflare Pages.',
          en: 'A food ordering website built during university, featuring full ordering flows (menu categories, cart, order history, feedback, vouchers) and deployed live on Cloudflare Pages.',
        },
        problem: {
          vi: 'Xây dựng một trang web đặt đồ ăn hoàn chỉnh, dễ sử dụng trên giao diện hiện đại với đầy đủ các mục tìm kiếm, khuyến mãi Flash Sale và quản lý giỏ hàng.',
          en: 'Building a complete, user-friendly food ordering website with search, Flash Sale promotions, and cart management.',
        },
        solution: {
          vi: 'Thiết kế giao diện tối/sáng linh hoạt, hỗ trợ song ngữ Việt - Anh, tích hợp thanh tìm kiếm, giỏ hàng, form đăng nhập/đăng ký và up host trực tuyến tại food-shop-b0p.pages.dev.',
          en: 'Built responsive Dark/Light UI, VI/EN toggle, search, cart, auth flows, and hosted live at food-shop-b0p.pages.dev.',
        },
        metrics: [
          { label: { vi: 'Nền tảng Host', en: 'Hosting' }, value: 'Cloudflare' },
          { label: { vi: 'Giao diện', en: 'Theme' }, value: 'Dark / Light' },
          { label: { vi: 'Ngôn ngữ', en: 'Language' }, value: 'VI / EN' },
        ],
        tech: ['HTML', 'CSS / JS', 'Cloudflare Pages', 'Deploy & Up Host', 'Responsive UI'],
        image: '/images/bep-1979.jpg',
        liveUrl: 'https://food-shop-b0p.pages.dev',
        githubUrl: '',
      },
    ] as ProjectItem[],
  },

  experience: {
    sectionLabel: { vi: '04 / HÀNH TRÌNH & HỌC VẤN', en: '04 / JOURNEY & EDUCATION' },
    sectionTitle: { vi: 'Chặng đường phát triển', en: 'My Journey' },
    items: [
      {
        id: 'journey-1',
        type: 'education',
        role: { vi: 'Học tập & Rèn luyện', en: 'Learning & Personal Growth' },
        company: '2010 — 2022',
        period: { vi: '2010 — 2022', en: '2010 — 2022' },
        location: { vi: 'Việt Nam', en: 'Vietnam' },
        summary: {
          vi: 'Quá trình học tập và rèn luyện kiến thức nền tảng trước khi bước vào đại học.',
          en: 'Period of foundational study and personal discipline before university.',
        },
        highlights: {
          vi: [
            'Hoàn thành chương trình học tập và rèn luyện phổ thông.',
            'Định hướng theo đuổi khối ngành Công nghệ Thông tin.',
          ],
          en: [
            'Completed general education and foundational studies.',
            'Set direction toward Information Technology.',
          ],
        },
        stack: ['Học tập', 'Rèn luyện'],
      },
      {
        id: 'journey-2',
        type: 'education',
        role: {
          vi: 'Học tập tại Đại học Công nghệ Kỹ thuật Vĩnh Long',
          en: 'Studied at Vinh Long University of Technology & Education',
        },
        company: 'Đại học Công nghệ Kỹ thuật Vĩnh Long (VLUTE)',
        period: { vi: '2022 — 2026', en: '2022 — 2026' },
        location: { vi: 'Vĩnh Long, Việt Nam', en: 'Vinh Long, Vietnam' },
        summary: {
          vi: 'Theo học tại Đại học Công nghệ Kỹ thuật Vĩnh Long, trang bị kiến thức lập trình (C++, Java, C#, Python, HTML), thiết kế website, thiết kế hệ thống mạng và An toàn Thông tin.',
          en: 'Studied at VLUTE, gaining skills in programming (C++, Java, C#, Python, HTML), web design, network system design, and Information Security.',
        },
        highlights: {
          vi: [
            'Thực hành thiết kế website, deploy/up host và hoàn thành các đồ án thực tế (như Bếp 1979).',
            'Đạt chứng chỉ Kỹ năng nghề Thiết kế hệ thống mạng, UDCNTT Cơ Bản và Anh văn B1.',
          ],
          en: [
            'Built, deployed, and hosted web projects (such as Bep 1979).',
            'Earned Network System Design, Basic IT Application, and English B1 certificates.',
          ],
        },
        stack: ['VLUTE', 'C++ / Java / C# / Python', 'HTML', 'Thiết kế mạng'],
      },
      {
        id: 'journey-3',
        type: 'work',
        role: {
          vi: 'Nay: Tốt nghiệp Kỹ sư Công nghệ Thông tin',
          en: 'Present: Graduated IT Engineer',
        },
        company: 'Kỹ sư Công nghệ Thông tin • Kỹ sư An toàn Thông tin',
        period: { vi: 'Nay (2026)', en: 'Present (2026)' },
        location: { vi: 'TP. Cần Thơ, Việt Nam', en: 'Can Tho City, Vietnam' },
        summary: {
          vi: 'Đã tốt nghiệp Kỹ sư Công nghệ Thông tin, hướng tới vị trí Kỹ sư An toàn Thông tin, quản lý và bảo trì hệ thống, phát triển và vận hành website.',
          en: 'Graduated as an Information Technology Engineer, focusing on Information Security, system maintenance/administration, and web operations.',
        },
        highlights: {
          vi: [
            'Sẵn sàng tiếp nhận công việc liên quan đến An toàn Thông tin, quản lý & bảo trì hệ thống.',
            'Có thể thiết kế, deploy, up host và vận hành website hoàn chỉnh.',
          ],
          en: [
            'Ready for roles in Information Security, system administration, and maintenance.',
            'Capable of designing, deploying, hosting, and maintaining websites.',
          ],
        },
        stack: ['Kỹ sư CNTT', 'An toàn Thông tin', 'Quản lý hệ thống', 'Deploy & Bảo trì'],
      },
    ] as ExperienceItem[],
  },

  contact: {
    sectionLabel: { vi: '05 / LIÊN HỆ', en: '05 / CONTACT' },
    sectionTitle: { vi: 'Kết nối với tôi', en: 'Get in Touch' },
    sectionDesc: {
      vi: 'Nếu bạn cần trao đổi về cơ hội việc làm, thiết kế website hoặc quản lý, bảo trì hệ thống, hãy liên hệ trực tiếp qua Email hoặc mạng xã hội bên dưới.',
      en: 'Feel free to reach out directly via Email or social channels below for job opportunities, web design, or system maintenance.',
    },
    directTitle: { vi: 'Email trực tiếp', en: 'Direct Email' },
    copyBtn: { vi: 'Sao chép', en: 'Copy' },
    copiedBtn: { vi: 'Đã chép', en: 'Copied' },
  },

  footer: {
    builtWith: {
      vi: 'Trần Đức Chính — Kỹ sư An toàn Thông tin.',
      en: 'Tran Duc Chinh — Information Security Engineer.',
    },
    backToTop: { vi: 'Lên đầu trang', en: 'Back to top' },
  },
};
