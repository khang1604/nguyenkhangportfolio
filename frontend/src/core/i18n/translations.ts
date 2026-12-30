export type Language = 'vi' | 'en';

export interface TranslationDictionary {
  nav: {
    skipToContent: string;
    about: string;
    skills: string;
    projects: string;
    coursework: string;
    contact: string;
    themeLight: string;
    themeDark: string;
    langSwitch: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    routeTag: string;
    name: string;
    role: string;
    bio: string;
    emailBtn: string;
    githubBtn: string;
    overviewTitle: string;
    realWorldStat: string;
    courseworkStat: string;
    stubHeader: string;
    quickContact: string;
    courseworkQuick: string;
    ledgerTitle: string;
    colCode: string;
    colProject: string;
    colStack: string;
    colStatus: string;
    locationLabel: string;
    locationValue: string;
  };
  skills: {
    title: string;
    subtitle: string;
    frontend: string;
    backend: string;
    database: string;
    architecture: string;
  };
  projects: {
    realWorldTitle: string;
    realWorldSubtitle: string;
    realWorldCount: string;
    courseworkTitle: string;
    courseworkSubtitle: string;
    courseworkCount: string;
    viewDetails: string;
    architectureTitle: string;
    featuresTitle: string;
    close: string;
    liveDemo: string;
    download: string;
    sourceCode: string;
    privateRepo: string;
  };
  contact: {
    title: string;
    subtitle: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    sendEmail: string;
    githubLabel: string;
    locationLabel: string;
    locationValue: string;
  };
  footer: {
    rights: string;
    backToTop: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  vi: {
    nav: {
      skipToContent: 'Chuyển tới nội dung chính',
      about: 'Giới thiệu',
      skills: 'Kỹ năng',
      projects: 'Dự án thực tế',
      coursework: 'Đồ án môn học',
      contact: 'Liên hệ',
      themeLight: 'Giao diện Sáng',
      themeDark: 'Giao diện Tối',
      langSwitch: 'Chuyển sang English',
      openMenu: 'Mở danh mục điều hướng',
      closeMenu: 'Đóng danh mục điều hướng',
    },
    hero: {
      routeTag: 'TP. HCM → WEB · DESKTOP · AI',
      name: 'Nguyễn Khang',
      role: 'Software Developer',
      bio: 'Tôi xây dựng ứng dụng web, phần mềm desktop đa nền tảng và công cụ dòng lệnh. Các sản phẩm tập trung vào tổ chức mã nguồn rõ ràng, xử lý dữ liệu an toàn và phục vụ nhu cầu vận hành thực tế.',
      emailBtn: 'Gửi email',
      githubBtn: 'GitHub',
      overviewTitle: 'Tổng quan danh mục',
      realWorldStat: 'Dự án thực tế',
      courseworkStat: 'Đồ án công khai',
      stubHeader: 'Liên hệ & Đồ án',
      quickContact: 'Liên hệ nhanh',
      courseworkQuick: 'Đồ án công khai',
      ledgerTitle: 'Danh mục dự án thực tế',
      colCode: 'Mã',
      colProject: 'Dự án',
      colStack: 'Công nghệ',
      colStatus: 'Trạng thái',
      locationLabel: 'Địa điểm',
      locationValue: 'TP. Hồ Chí Minh, Việt Nam',
    },
    skills: {
      title: 'Công nghệ và công cụ sử dụng',
      subtitle: 'Các ngôn ngữ, framework, cơ sở dữ liệu và công cụ dùng trực tiếp trong các dự án trên.',
      frontend: 'Giao diện & Desktop',
      backend: 'Backend & Xử lý',
      database: 'Cơ sở dữ liệu & Đóng gói',
      architecture: 'Tổ chức mã & Công cụ',
    },
    projects: {
      realWorldTitle: 'Dự án thực tế',
      realWorldSubtitle: 'Các sản phẩm web, phần mềm desktop và công cụ xây dựng cho nhu cầu vận hành và sử dụng thực tế.',
      realWorldCount: '5 sản phẩm',
      courseworkTitle: 'Đồ án môn học',
      courseworkSubtitle: 'Các đồ án chuyên ngành có mã nguồn công khai trong lĩnh vực bảo mật, trí tuệ nhân tạo và kỹ thuật phần mềm.',
      courseworkCount: '3 đồ án',
      viewDetails: 'Xem chi tiết',
      architectureTitle: 'Công nghệ và tổ chức mã nguồn',
      featuresTitle: 'Chức năng chính',
      close: 'Đóng',
      liveDemo: 'Mở liên kết',
      download: 'Tải bộ cài',
      sourceCode: 'Mã nguồn GitHub',
      privateRepo: 'Mã nguồn riêng tư',
    },
    contact: {
      title: 'Liên hệ trực tiếp',
      subtitle: 'Trao đổi về cơ hội kỹ sư phần mềm, thực tập hoặc các dự án trong danh mục.',
      emailLabel: 'Email',
      copyEmail: 'Sao chép email',
      copiedEmail: 'Đã sao chép',
      sendEmail: 'Gửi email',
      githubLabel: 'Mã nguồn GitHub',
      locationLabel: 'Địa điểm',
      locationValue: 'TP. Hồ Chí Minh, Việt Nam',
    },
    footer: {
      rights: 'Nguyễn Khang.',
      backToTop: 'Về đầu trang',
    },
  },
  en: {
    nav: {
      skipToContent: 'Skip to main content',
      about: 'Overview',
      skills: 'Skills',
      projects: 'Real-World',
      coursework: 'Coursework',
      contact: 'Contact',
      themeLight: 'Light Theme',
      themeDark: 'Dark Theme',
      langSwitch: 'Switch to Vietnamese',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      routeTag: 'HCMC → WEB · DESKTOP · AI',
      name: 'Nguyen Khang',
      role: 'Software Developer',
      bio: 'I build web applications, cross-platform desktop software, and command-line tools. My work focuses on clear code structure, safe data handling, and reliable real-world operation.',
      emailBtn: 'Send email',
      githubBtn: 'GitHub',
      overviewTitle: 'Portfolio Overview',
      realWorldStat: 'Real-World',
      courseworkStat: 'Public Coursework',
      stubHeader: 'Contact & Coursework',
      quickContact: 'Quick Contact',
      courseworkQuick: 'Public Coursework',
      ledgerTitle: 'Real-World Project Index',
      colCode: 'Code',
      colProject: 'Project',
      colStack: 'Stack',
      colStatus: 'Status',
      locationLabel: 'Location',
      locationValue: 'Ho Chi Minh City, Vietnam',
    },
    skills: {
      title: 'Technologies & Tools',
      subtitle: 'Languages, frameworks, databases, and tooling used directly across the projects above.',
      frontend: 'Frontend & Desktop',
      backend: 'Backend & Logic',
      database: 'Database & Packaging',
      architecture: 'Architecture & Tooling',
    },
    projects: {
      realWorldTitle: 'Real-World Projects',
      realWorldSubtitle: 'Web applications, desktop software, and developer tools built for production and practical use.',
      realWorldCount: '5 shipped',
      courseworkTitle: 'Coursework Projects',
      courseworkSubtitle: 'Public university coursework projects spanning cryptography, artificial intelligence, and software engineering.',
      courseworkCount: '3 public',
      viewDetails: 'View details',
      architectureTitle: 'Technology and code structure',
      featuresTitle: 'Main features',
      close: 'Close',
      liveDemo: 'Open link',
      download: 'Download',
      sourceCode: 'GitHub Repository',
      privateRepo: 'Private repository',
    },
    contact: {
      title: 'Direct Contact',
      subtitle: 'Reach out regarding software engineering roles, interviews, or any listed project.',
      emailLabel: 'Email',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      sendEmail: 'Send email',
      githubLabel: 'GitHub Profile',
      locationLabel: 'Location',
      locationValue: 'Ho Chi Minh City, Vietnam',
    },
    footer: {
      rights: 'Nguyen Khang.',
      backToTop: 'Back to top',
    },
  },
};
