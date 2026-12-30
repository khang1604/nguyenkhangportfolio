export interface LocalizedItem {
  vi: string;
  en: string;
}

export type ProjectGroup = 'real-world' | 'coursework';

export interface ProjectItem {
  id: string;
  code: string;
  group: ProjectGroup;
  title: string;
  subtitle: LocalizedItem;
  category: string;
  statusStamp: LocalizedItem;
  description: LocalizedItem;
  architecture: LocalizedItem;
  keyPoints: LocalizedItem[];
  tags: string[];
  demoUrl?: string;
  downloadUrl?: string;
  githubUrl?: string;
  isPrivate?: boolean;
  metrics: LocalizedItem;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'doanhoi',
    code: 'RW-01',
    group: 'real-world',
    title: 'Cổng Thông Tin Đoàn - Hội HUTECH',
    subtitle: {
      vi: 'doanhoihutech.vn',
      en: 'doanhoihutech.vn',
    },
    category: 'WEB APP',
    statusStamp: {
      vi: 'Vận hành',
      en: 'Production',
    },
    description: {
      vi: 'Trang thông tin điện tử và quản lý hoạt động của Đoàn Thanh niên – Hội Sinh viên Trường Đại học Công nghệ TP.HCM (HUTECH). Hệ thống phục vụ đăng tải tin tức, văn bản và thông tin sự kiện cho sinh viên.',
      en: 'Web portal and activity management system for the Youth Union and Student Association of HUTECH University. It publishes news, documents, and event information for students.',
    },
    architecture: {
      vi: 'Ứng dụng xây dựng bằng Next.js kết hợp Mantine UI, hỗ trợ hiển thị trên cả máy tính và điện thoại. Dữ liệu bài viết, văn bản và thông tin hoạt động được lưu trữ trên MongoDB. Hình ảnh và tài liệu đính kèm được tải lên và phân phối qua Cloudinary.',
      en: 'Built with Next.js and Mantine UI for desktop and mobile browsers. Articles, documents, and activity records are stored in MongoDB, while images and media files are hosted and served through Cloudinary.',
    },
    keyPoints: [
      {
        vi: 'Đăng tải tin tức, thông báo, văn bản hướng dẫn và lịch trình sự kiện phong trào',
        en: 'Publishes news, announcements, guidelines, and student event schedules',
      },
      {
        vi: 'Trang quản trị nội dung (CMS) dành cho ban biên tập cập nhật bài viết và biểu mẫu',
        en: 'Content management interface for editors to update articles and forms',
      },
      {
        vi: 'Đã bàn giao và đang vận hành thực tế tại địa chỉ doanhoihutech.vn',
        en: 'Handed over and currently operating at doanhoihutech.vn',
      },
    ],
    tags: ['Next.js', 'Mantine UI', 'MongoDB', 'Cloudinary'],
    demoUrl: 'https://doanhoihutech.vn/',
    isPrivate: true,
    metrics: {
      vi: 'Đang vận hành • doanhoihutech.vn',
      en: 'In production • doanhoihutech.vn',
    },
  },
  {
    id: 'playmusic',
    code: 'RW-02',
    group: 'real-world',
    title: 'PlayMusic Pro',
    subtitle: {
      vi: 'Phần mềm phát nhạc sự kiện và Soundboard',
      en: 'Event audio playback and soundboard software',
    },
    category: 'DESKTOP APP',
    statusStamp: {
      vi: 'Web & v2.2.2',
      en: 'Web & v2.2.2',
    },
    description: {
      vi: 'Phần mềm phát âm thanh và soundboard phục vụ kỹ thuật viên âm thanh chạy nhạc sự kiện, hội nghị và sân khấu trên Windows, Ubuntu Linux và trình duyệt web. Hỗ trợ gán phím tắt, cắt điểm vào/ra và đóng gói kịch bản thành một tệp duy nhất.',
      en: 'Audio playback and soundboard software for running live event, conference, and stage cues on Windows, Ubuntu Linux, and web browsers. Supports hotkey assignment, cue trimming, and single-file show packaging.',
    },
    architecture: {
      vi: 'Xây dựng bằng Tauri v2, Rust, React 19 và TypeScript. Âm thanh được xử lý qua Web Audio API và lưu bản sao cục bộ an toàn khi nạp nhạc. Cột đo âm lượng Stereo L/R vẽ bằng Canvas 2D và tự dừng khi không phát nhạc. Phần mềm có bản dùng thử trên web và bộ cài v2.2.2 cho Windows và Ubuntu Linux.',
      en: 'Built with Tauri v2, Rust, React 19, and TypeScript. Audio playback uses the Web Audio API with local copies kept intact while running. Stereo L/R level meters render on 2D Canvas and pause when idle. Ships as a live web version alongside v2.2.2 installers for Windows and Ubuntu Linux.',
    },
    keyPoints: [
      {
        vi: 'Bảng 10 ô phím số mặc định tự mở rộng lên tới 45 ô khi nạp thêm nhạc, hỗ trợ kéo thả đổi vị trí và 8 màu phân loại',
        en: 'Default 10-slot numeric grid that expands up to 45 slots when loading more tracks, with drag-and-drop reordering and 8 color labels',
      },
      {
        vi: 'Chế độ phát Đa âm hoặc Độc quyền tự giảm âm lượng bài cũ, cắt điểm Cue In và Cue Out, kèm phát nối tiếp theo danh sách',
        en: 'Supports Polyphonic and Exclusive fade-out playback modes, Cue In and Cue Out trim points, and sequential playlist playback',
      },
      {
        vi: 'Đóng gói toàn bộ danh sách và tệp âm thanh thành một tệp .pmshow duy nhất để mang sang máy khác mở chạy ngay',
        en: 'Bundles the entire cue sheet and audio files into a single .pmshow file for portable playback on another machine',
      },
    ],
    tags: ['Tauri v2', 'Rust', 'React 19', 'TypeScript', 'Web Audio API', 'Canvas 2D'],
    demoUrl: 'https://playmusic-ten-beryl.vercel.app',
    downloadUrl: 'https://github.com/khang1604/playmusic/releases/tag/v2.2.2',
    githubUrl: 'https://github.com/khang1604/playmusic',
    metrics: {
      vi: 'Tauri v2 & Rust • v2.2.2 • Web & Desktop',
      en: 'Tauri v2 & Rust • v2.2.2 • Web & Desktop',
    },
  },
  {
    id: 'mycloud',
    code: 'RW-03',
    group: 'real-world',
    title: 'MyCloud',
    subtitle: {
      vi: 'Lưu trữ đám mây kiểu chat và kho mật khẩu trên Google Drive',
      en: 'Chat-style cloud storage and password vault on Google Drive',
    },
    category: 'WEB APP',
    statusStamp: {
      vi: 'Trực tuyến',
      en: 'Live',
    },
    description: {
      vi: 'Ứng dụng web cá nhân lưu trữ ghi chú, hình ảnh, tệp tin và mật khẩu trực tiếp trên Google Drive của người dùng với giao diện nhắn tin nhiều kênh gọn nhẹ. Dữ liệu nhạy cảm được mã hóa ngay tại trình duyệt trước khi tải lên.',
      en: 'Personal web workspace for storing notes, images, files, and passwords directly on the user’s Google Drive through a multi-channel chat interface. Sensitive data is encrypted in the browser before upload.',
    },
    architecture: {
      vi: 'Xây dựng bằng React 19, TypeScript, Vite và Tailwind CSS v4 kết hợp các API xác thực OAuth chạy trên Vercel. Tệp dung lượng lớn được tải trực tiếp từ trình duyệt lên Google Drive qua cơ chế resumable upload theo từng khối 8MB. Kho mật khẩu và kênh riêng tư mã hóa bằng AES-256-GCM với khóa dẫn xuất PBKDF2-SHA256 ngay phía máy khách.',
      en: 'Built with React 19, TypeScript, Vite, and Tailwind CSS v4 alongside Vercel serverless OAuth endpoints. Large files upload directly from the browser to Google Drive using 8MB resumable chunks. The password vault and locked channels are encrypted client-side with AES-256-GCM and PBKDF2-SHA256 key derivation.',
    },
    keyPoints: [
      {
        vi: 'Tổ chức ghi chú và tệp theo nhiều kênh chat, hỗ trợ dán ảnh, ghi âm giọng nói, xem trước tệp và khối mã nguồn',
        en: 'Organizes notes and files across chat channels with image paste, voice notes, file previews, and code blocks',
      },
      {
        vi: 'Tải tệp dung lượng lớn theo cơ chế resumable kèm tạm dừng, tiếp tục và theo dõi, dọn dẹp dung lượng theo từng kênh',
        en: 'Resumable large-file uploads with pause and resume controls plus per-channel storage usage inspection and cleanup',
      },
      {
        vi: 'Kho mật khẩu và kênh khóa mã hóa đầu cuối bằng AES-256-GCM phía trình duyệt, tự động khóa khi không thao tác',
        en: 'Client-side AES-256-GCM encrypted password vault and locked channels with automatic inactivity lock',
      },
    ],
    tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Google Drive API', 'AES-256-GCM', 'Vitest'],
    demoUrl: 'https://mycloud-teal-rho.vercel.app',
    githubUrl: 'https://github.com/khang1604/mycloud',
    metrics: {
      vi: 'React 19 & Google Drive API • Mã hóa phía trình duyệt',
      en: 'React 19 & Google Drive API • Client-side encryption',
    },
  },
  {
    id: 'multiagents',
    code: 'RW-04',
    group: 'real-world',
    title: 'Multi Agents',
    subtitle: {
      vi: 'Công cụ điều phối các AI CLI lập trình',
      en: 'CLI orchestrator for coding AI tools',
    },
    category: 'CLI TOOL',
    statusStamp: {
      vi: 'Mã nguồn mở',
      en: 'Open Source',
    },
    description: {
      vi: 'Công cụ dòng lệnh phối hợp các AI CLI (Antigravity, Codex, Claude Code, Copilot) để lập kế hoạch, viết mã, chạy kiểm thử và xem lại thay đổi ngay trên máy cục bộ.',
      en: 'Command-line tool that coordinates coding CLIs (Antigravity, Codex, Claude Code, Copilot) for planning, coding, running tests, and reviewing changes locally.',
    },
    architecture: {
      vi: 'Viết bằng thư viện chuẩn Python 3.11+ và Git. Mỗi tác vụ được tách ra chạy trong một Git worktree tạm thời để không ảnh hưởng đến nhánh code đang làm việc. Khi agent viết mã xong, công cụ tự chạy lệnh test của dự án rồi mới hiển thị bản so sánh (diff) để người dùng chọn nhận toàn bộ hoặc từng file. Hỗ trợ lưu trạng thái để chạy tiếp khi bị ngắt giữa chừng.',
      en: 'Written using the Python 3.11+ standard library and Git. Each task runs inside a temporary Git worktree so active working files remain untouched. After coding finishes, the tool runs the project test command and presents a diff for accepting all changes or individual files. Saves checkpoints to resume interrupted tasks.',
    },
    keyPoints: [
      {
        vi: 'Giao việc trực tiếp từ terminal bằng lệnh ma "yêu cầu" và theo dõi tiến độ theo thời gian thực',
        en: 'Dispatches tasks from the terminal via `ma "task"` and follows progress in real time',
      },
      {
        vi: 'Tự chạy kiểm thử trong Git worktree riêng và cho phép xem trước thay đổi (ma review, ma diff) trước khi áp dụng',
        en: 'Runs project tests in an isolated Git worktree and lets users preview diffs before applying changes',
      },
      {
        vi: 'Tích hợp với VS Code qua lệnh ma open, Copilot Chat @hub và giao thức MCP',
        en: 'Integrates with VS Code via `ma open`, Copilot Chat `@hub`, and an MCP server',
      },
    ],
    tags: ['Python 3.11', 'Git Worktrees', 'MCP Protocol', 'VS Code Extension'],
    githubUrl: 'https://github.com/khang1604/multi_agents',
    metrics: {
      vi: 'Python & Git Worktree • Chạy cục bộ',
      en: 'Python & Git Worktree • Local execution',
    },
  },
  {
    id: 'portfolio',
    code: 'RW-05',
    group: 'real-world',
    title: 'NguyenKhangPortfolio',
    subtitle: {
      vi: 'Trang web giới thiệu dự án cá nhân',
      en: 'Personal developer portfolio website',
    },
    category: 'WEB APP',
    statusStamp: {
      vi: 'Trực tuyến',
      en: 'Live',
    },
    description: {
      vi: 'Trang web cá nhân tổng hợp thông tin kỹ năng, các dự án đã làm và liên hệ trực tiếp, hỗ trợ chuyển đổi giao diện sáng/tối và tiếng Việt/tiếng Anh.',
      en: 'Personal website summarizing skills, completed projects, and direct contact access, with light/dark theme switching and Vietnamese/English language support.',
    },
    architecture: {
      vi: 'Xây dựng bằng Next.js 15 App Router, React 19 và Tailwind CSS v4. Trang web cấu hình các HTTP security headers (HSTS, X-Frame-Options, Permissions-Policy) và tạo mã nonce riêng cho mỗi request trong Middleware để áp dụng Content-Security-Policy.',
      en: 'Built with Next.js 15 App Router, React 19, and Tailwind CSS v4. Configures HTTP security headers (HSTS, X-Frame-Options, Permissions-Policy) and generates a per-request nonce in Middleware for Content-Security-Policy.',
    },
    keyPoints: [
      {
        vi: 'Chuyển đổi giao diện Sáng / Tối và ngôn ngữ Tiếng Việt / Tiếng Anh, tự lưu lựa chọn trong trình duyệt',
        en: 'Switches between Light / Dark themes and Vietnamese / English languages, saving preferences in the browser',
      },
      {
        vi: 'Hiển thị tương thích trên cả màn hình máy tính và điện thoại với menu thu gọn',
        en: 'Adapts layout across desktop and mobile screens with a collapsible navigation menu',
      },
      {
        vi: 'Cấu hình các header bảo mật HTTP và nonce CSP trên từng request trong Middleware',
        en: 'Configures standard HTTP security headers and per-request CSP nonces in Middleware',
      },
    ],
    tags: ['Next.js 15', 'React 19', 'Tailwind CSS', 'TypeScript'],
    demoUrl: 'https://nguyenkhang.is-a.dev',
    githubUrl: 'https://github.com/khang1604/nguyenkhangportfolio',
    metrics: {
      vi: 'Next.js 15 & Tailwind CSS • Sáng / Tối',
      en: 'Next.js 15 & Tailwind CSS • Light / Dark',
    },
  },
  {
    id: 'ecc',
    code: 'CW-01',
    group: 'coursework',
    title: 'ECC-E2EE-Chat',
    subtitle: {
      vi: 'Hệ thống nhắn tin mã hóa đầu cuối và chữ ký số ECC',
      en: 'End-to-end encrypted chat and ECC digital signatures',
    },
    category: 'WEB APP',
    statusStamp: {
      vi: 'Trực tuyến',
      en: 'Live',
    },
    description: {
      vi: 'Đồ án ứng dụng mật mã đường cong Elliptic trong truyền tin mã hóa đầu cuối và chữ ký số. Khóa bí mật, quá trình mã hóa và xác thực chữ ký chạy hoàn toàn tại trình duyệt trong khi máy chủ chỉ trung chuyển bản mã.',
      en: 'Coursework project applying Elliptic Curve Cryptography to end-to-end encrypted messaging and digital signatures. Private keys, encryption, and signature verification run entirely in the browser while the server relays ciphertext only.',
    },
    architecture: {
      vi: 'Ứng dụng web xây dựng bằng Next.js 15, React 19, TypeScript và bộ thư viện mật mã @noble kết hợp Neon Postgres và SSE Realtime. Phía trình duyệt lưu khóa riêng trong IndexedDB có bọc khóa bảo vệ, thực hiện thỏa thuận khóa ECDH hoặc X25519, dẫn xuất HKDF-SHA256, mã hóa AES-256-GCM hoặc ChaCha20-Poly1305 và ký số ECDSA hoặc Ed25519. Đi kèm phòng lab Python minh họa toán học ECC và kiểm thử tương thích OpenSSL.',
      en: 'Built with Next.js 15, React 19, TypeScript, and the @noble cryptography libraries backed by Neon Postgres and SSE Realtime. The browser stores keys in IndexedDB with wrapping protection, runs ECDH or X25519 key agreement, HKDF-SHA256 key derivation, AES-256-GCM or ChaCha20-Poly1305 AEAD, and ECDSA or Ed25519 signatures. Includes a Python lab for ECC math and OpenSSL interoperability tests.',
    },
    keyPoints: [
      {
        vi: 'Chuyển đổi trực tiếp giữa hai bộ thuật toán Curve25519 và NIST P-256 ngay trên giao diện nhắn tin',
        en: 'Switches directly between Curve25519 and NIST P-256 cryptographic suites inside the chat interface',
      },
      {
        vi: 'Xác thực khóa công khai qua mã 60 chữ số kèm QR, kiểm tra phát hiện sửa bản mã và giả mạo khóa tại trình duyệt',
        en: 'Public key verification via 60-digit safety numbers and QR codes, with client-side tamper and key-forgery verification tools',
      },
      {
        vi: 'Máy chủ chỉ xác thực phiên bằng JWT Cookie HttpOnly, phân phối gói Prekey trên Neon Postgres và đẩy gói bản mã thời gian thực',
        en: 'Server handles HttpOnly JWT session auth, distributes Prekey bundles from Neon Postgres, and streams ciphertext over SSE',
      },
    ],
    tags: ['Next.js 15', 'TypeScript', 'Curve25519', 'NIST P-256', 'Neon Postgres', 'SSE', 'Vitest', 'Python'],
    demoUrl: 'https://ecc-rose.vercel.app',
    githubUrl: 'https://github.com/khang1604/ecc',
    metrics: {
      vi: 'Next.js 15 & ECC • Curve25519 / NIST P-256',
      en: 'Next.js 15 & ECC • Curve25519 / NIST P-256',
    },
  },
  {
    id: 'timemanager',
    code: 'CW-02',
    group: 'coursework',
    title: 'TimeManager AI',
    subtitle: {
      vi: 'Trợ lý xếp lịch học – ca làm việc và dự báo quá tải',
      en: 'Study and work shift scheduling with overload prediction',
    },
    category: 'AI / WEB APP',
    statusStamp: {
      vi: 'Trực tuyến',
      en: 'Live',
    },
    description: {
      vi: 'Đồ án môn Trí tuệ Nhân tạo hỗ trợ sinh viên tự động xếp lịch học, ca làm việc và cảnh báo nguy cơ quá tải. Hệ thống kết hợp thuật toán đồ thị, suy diễn tri thức, lập trình ràng buộc và học máy có giải thích.',
      en: 'Artificial Intelligence coursework assistant that automates study and work-shift scheduling and warns about overload risk. Combines graph algorithms, rule-based reasoning, constraint programming, and explainable machine learning.',
    },
    architecture: {
      vi: 'Lõi thuật toán viết bằng Python gồm bộ trích xuất lịch từ văn bản và ảnh bảng phân ca, đồ thị xung đột kèm tô màu tham lam, mạng ngữ nghĩa với suy diễn tiến, bộ giải tối ưu OR-Tools CP-SAT và mô hình XGBoost kết hợp SHAP giải thích nguyên nhân quá tải. Giao diện web triển khai trên Vercel kết nối API xử lý lịch và Neon Postgres.',
      en: 'Core Python pipeline includes text and schedule-image parsers, conflict graphs with greedy coloring, semantic networks with forward chaining, an OR-Tools CP-SAT optimizer, and an XGBoost model with SHAP explanations for overload risk. Deployed on Vercel with a web interface, scheduling API, and Neon Postgres.',
    },
    keyPoints: [
      {
        vi: 'Nhận lịch học và ca làm từ văn bản tự nhiên hoặc tải ảnh bảng phân ca lên để tự động chuẩn hóa khung giờ',
        en: 'Parses study classes and work shifts from natural text or uploaded shift-table images into structured time slots',
      },
      {
        vi: 'Phát hiện trùng lịch, kiểm tra thời gian di chuyển giữa các cơ sở và tự động sắp xếp lại bằng OR-Tools CP-SAT',
        en: 'Detects schedule conflicts, checks inter-campus travel time, and optimizes assignments using OR-Tools CP-SAT',
      },
      {
        vi: 'Dự báo mức độ quá tải theo tuần bằng XGBoost và hiển thị các yếu tố tác động chính thông qua SHAP',
        en: 'Predicts weekly workload overload risk with XGBoost and explains contributing factors through SHAP',
      },
    ],
    tags: ['Python', 'OR-Tools CP-SAT', 'XGBoost', 'SHAP', 'Pydantic', 'Neon Postgres', 'Vercel'],
    demoUrl: 'https://timemanagerai.vercel.app',
    githubUrl: 'https://github.com/khang1604/TimeManagerAI',
    metrics: {
      vi: 'Python • CP-SAT & XGBoost',
      en: 'Python • CP-SAT & XGBoost',
    },
  },
  {
    id: 'inventory',
    code: 'CW-03',
    group: 'coursework',
    title: 'VioWare — Smart Inventory Manager',
    subtitle: {
      vi: 'Phần mềm quản lý kho',
      en: 'Multi-warehouse desktop application',
    },
    category: 'DESKTOP APP',
    statusStamp: {
      vi: 'Bộ cài v1.0.5',
      en: 'v1.0.5',
    },
    description: {
      vi: 'Đồ án quản lý kho xây dựng bằng C# và Windows Forms, phục vụ theo dõi hàng hóa tại nhiều kho. Hệ thống kết nối SQL Server, quản lý quy trình nhập/xuất và ghi nhận lịch sử thay đổi tồn kho.',
      en: 'Warehouse management application built with C# and Windows Forms for tracking goods across multiple warehouses. Connects to SQL Server, manages receipt/issue workflows, and records stock history.',
    },
    architecture: {
      vi: 'Ứng dụng sử dụng .NET 10, Windows Forms, AntdUI, SQL Server, Entity Framework Core và ADO.NET. Mã nguồn tách thành các phần giao diện (UI), xử lý nghiệp vụ và phân quyền (Business), truy cập dữ liệu (Data) và tiện ích dùng chung (Common). Chỉ phiếu hoàn tất mới cập nhật tồn kho; việc lưu phiếu, thay đổi tồn và ghi lịch sử được thực hiện trong cùng giao dịch. Bộ cài Windows x64 được đóng gói bằng Inno Setup kèm .NET runtime.',
      en: 'Uses .NET 10, Windows Forms, AntdUI, SQL Server, Entity Framework Core, and ADO.NET. Separated into UI, Business, Data, and Common layers. Only completed slips update stock balances; saving slips, changing stock, and logging history run in the same transaction. Packaged as a Windows x64 installer with Inno Setup.',
    },
    keyPoints: [
      {
        vi: 'Quản lý sản phẩm, danh mục, nhà cung cấp, kho và theo dõi tồn theo từng sản phẩm–kho',
        en: 'Manages products, categories, suppliers, warehouses, and per-warehouse stock levels',
      },
      {
        vi: 'Lập phiếu nhập/xuất, gửi duyệt, duyệt, từ chối, hủy, hoàn tất phiếu và chuyển hàng giữa hai kho',
        en: 'Creates receipt/issue slips through submission, approval, rejection, cancellation, completion, and stock transfers',
      },
      {
        vi: 'Cảnh báo hết hàng, sắp hết, vượt mức tồn; xuất báo cáo Excel bằng ClosedXML và in phiếu A4 PDF bằng QuestPDF',
        en: 'Alerts on out-of-stock, low-stock, and over-capacity items; exports Excel via ClosedXML and prints A4 PDF slips with QuestPDF',
      },
    ],
    tags: ['.NET 10', 'C#', 'SQL Server', 'EF Core', 'WinForms', 'AntdUI', 'QuestPDF', 'Inno Setup'],
    downloadUrl: 'https://github.com/khang1604/SmartInventoryManager/releases/tag/v1.0.5',
    githubUrl: 'https://github.com/khang1604/SmartInventoryManager',
    metrics: {
      vi: '.NET 10 & WinForms • Quản lý đa kho',
      en: '.NET 10 & WinForms • Multi-warehouse',
    },
  },
];
