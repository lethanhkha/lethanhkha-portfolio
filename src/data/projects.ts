import type { ProjectItem } from './portfolio';

// Summaries follow the local project docs; planned features are not release claims.
export const PROJECTS: ProjectItem[] = [
  {
    id: 'oruva', index: '01', name: 'Oruva', year: '2026', status: 'finishing',
    statusLabel: { en: 'NEARING COMPLETION', vi: 'ĐANG HOÀN THIỆN' },
    role: { en: 'Full-stack Developer', vi: 'Lập trình viên Full-stack' },
    category: { en: 'Personal Habit Tracker PWA', vi: 'Ứng dụng Theo dõi Thói quen PWA' },
    tagline: {
      en: 'A personal habit tracker with flexible check-ins, schedule-aware streaks, and activity heatmaps. Currently being finalized.',
      vi: 'Ứng dụng theo dõi thói quen với check-in linh hoạt, tính chuỗi theo lịch và heatmap tiến độ. Hiện đang hoàn thiện.',
    },
    summary: {
      en: 'Oruva helps turn daily habits into a routine you can follow and review. It supports yes/no and measurable habits, daily check-ins, streak history, and weekly or monthly insights. The app is installable as a PWA; work is focused on completing the next release.',
      vi: 'Oruva giúp duy trì và nhìn lại thói quen hằng ngày. Ứng dụng hỗ trợ thói quen đánh dấu hoặc đo lường, check-in theo ngày, lịch sử chuỗi và thống kê tuần/tháng. Có thể cài đặt dưới dạng PWA; dự án đang tập trung hoàn thiện phiên bản tiếp theo.',
    },
    highlights: {
      en: ['Boolean and measurable habits with flexible weekly schedules.', 'Schedule-aware streaks, activity heatmaps, and progress insights.', 'A React PWA backed by a Hono API, shared validation, and PostgreSQL.'],
      vi: ['Thói quen đánh dấu hoặc định lượng với lịch lặp linh hoạt theo tuần.', 'Tính chuỗi theo lịch, heatmap hoạt động và thống kê tiến độ.', 'React PWA kết nối API Hono, validation dùng chung và PostgreSQL.'],
    },
    architectureNote: {
      en: 'A TypeScript monorepo with shared logic, a React client, and a Hono server. Data is stored in PostgreSQL through Drizzle ORM.',
      vi: 'Monorepo TypeScript gồm logic dùng chung, client React và server Hono. Dữ liệu lưu trong PostgreSQL qua Drizzle ORM.',
    },
    stack: ['React 19', 'TypeScript', 'Hono', 'PostgreSQL', 'Drizzle ORM', 'PWA'],
    liveUrl: 'https://oruva.lethanhkha.id.vn',
    githubUrl: 'https://github.com/lethanhkha/oruva',
    screenshots: [{ src: '/projects/oruva.webp', srcSet: '/projects/oruva-640.webp 640w, /projects/oruva.webp 1280w', alt: { en: 'Oruva public sign-in page and introduction to the habit tracker', vi: 'Trang đăng nhập công khai Oruva và giới thiệu ứng dụng theo dõi thói quen' } }],
    previewLabels: ['REACT PWA', 'HONO API', 'POSTGRESQL'],
    accentHex: '#2DD4BF',
  },
  {
    id: 'solva', index: '02', name: 'Solva', year: '2026', status: 'finishing',
    statusLabel: { en: 'NEARING COMPLETION', vi: 'ĐANG HOÀN THIỆN' },
    role: { en: 'Full-stack Developer', vi: 'Lập trình viên Full-stack' },
    category: { en: 'Minimalist Task & Project Manager', vi: 'Quản lý Công việc & Dự án Cá nhân' },
    tagline: {
      en: 'A minimalist task and project workspace with keyboard-first Quick Add, AI note splitting, and calm focus views. Currently being finalized.',
      vi: 'Ứng dụng quản lý công việc và dự án tối giản với Quick Add, tách ghi chú AI và các góc nhìn tập trung. Hiện đang hoàn thiện.',
    },
    summary: {
      en: 'Solva organizes personal tasks and projects across Inbox, Today, Upcoming, and Completed views. It pairs keyboard-first workflows (Quick Add, Command Palette, P1-P4 priorities, drag-and-drop) with Vietnamese AI note-to-task splitting and optimistic UI with 5-second undo.',
      vi: 'Solva sắp xếp công việc và dự án cá nhân qua 4 góc nhìn Inbox, Hôm nay, Sắp tới và Đã hoàn thành. Ứng dụng kết hợp thao tác bàn phím (Quick Add, Command Palette, ưu tiên P1-P4, kéo-thả) với tách ghi chú tiếng Việt bằng AI và Optimistic UI kèm hoàn tác 5 giây.',
    },
    highlights: {
      en: ['Four smart views (Inbox, Today, Upcoming, Completed) and sectioned projects with progress bars.', 'Keyboard-first Quick Add, AI note-to-tasks splitting, Command Palette, P1-P4 priorities, and drag-and-drop.', 'HttpOnly session cookie auth, strict per-user isolation, and optimistic UI with 5-second undo.'],
      vi: ['4 góc nhìn thông minh (Inbox, Hôm nay, Sắp tới, Đã hoàn thành) và dự án chia phân mục kèm thanh tiến độ.', 'Quick Add theo ngữ cảnh, tách ghi chú AI, Command Palette, lọc ưu tiên P1-P4 và kéo-thả sắp xếp.', 'Xác thực Session Cookie HttpOnly, cô lập dữ liệu theo người dùng và Optimistic UI hoàn tác 5 giây.'],
    },
    architectureNote: {
      en: 'A TypeScript monorepo (@solva/shared, @solva/server, @solva/client) using React 19, TanStack Query, Hono, Zod, PostgreSQL with Drizzle ORM, and Alpine Docker CI/CD.',
      vi: 'Monorepo TypeScript (@solva/shared, @solva/server, @solva/client) gồm React 19, TanStack Query, Hono, Zod, PostgreSQL với Drizzle ORM và CI/CD Docker Alpine.',
    },
    stack: ['React 19', 'TypeScript', 'Hono', 'PostgreSQL', 'Drizzle ORM', 'TanStack Query'],
    liveUrl: 'https://solva.lethanhkha.id.vn',
    githubUrl: 'https://github.com/lethanhkha/solva',
    screenshots: [{ src: '/projects/solva.webp', srcSet: '/projects/solva-640.webp 640w, /projects/solva.webp 1280w', alt: { en: 'Solva public sign-in page and minimalist task workspace overview', vi: 'Trang đăng nhập công khai Solva và giới thiệu không gian quản lý công việc' } }],
    previewLabels: ['REACT 19', 'HONO API', 'POSTGRESQL'],
    accentHex: '#3B82F6',
  },
  {
    id: 'grada', index: '03', name: 'Grada', year: '2026', status: 'finishing',
    statusLabel: { en: 'NEARING COMPLETION', vi: 'ĐANG HOÀN THIỆN' },
    role: { en: 'Full-stack Developer', vi: 'Lập trình viên Full-stack' },
    category: { en: 'Online Exam & Practice Platform', vi: 'Nền tảng Luyện tập & Thi Trực tuyến' },
    tagline: {
      en: 'An editorial-paper online exam and practice platform with an OMR exam room, red-pen essay grading, and immutable exam revisions. Currently being finalized.',
      vi: 'Nền tảng luyện tập và thi trực tuyến phong cách giấy thi học thuật với phòng thi OMR, chấm tự luận bút đỏ và phiên bản đề bất biến. Hiện đang hoàn thiện.',
    },
    summary: {
      en: 'Grada supports teachers, students, and admins in an editorial-paper exam workflow. Teachers manage classes, 4-type KaTeX question banks, immutable ExamRevisions, red-pen essay grading, and CSV exports; students take exams in a focused OMR room with server timing and autosave.',
      vi: 'Grada hỗ trợ trọn luồng cho giảng viên, học sinh và quản trị viên. Giảng viên quản lý lớp, ngân hàng câu hỏi 4 loại có KaTeX, đề thi ExamRevision bất biến, chấm tự luận bút đỏ và xuất CSV; học sinh làm bài trong phòng thi OMR có đồng hồ server và tự lưu.',
    },
    highlights: {
      en: ['Teacher workspace with class invite codes, 4-type KaTeX question bank, immutable ExamRevision, red-pen essay grading, and CSV export.', 'Student OMR exam room with server timer, 30s and per-question autosave, localStorage fallback, and automatic objective grading.', 'Better Auth with email/Google OAuth, Redis rate limiting, and an admin console with AuditLog.'],
      vi: ['Không gian giảng viên với mã mời lớp, ngân hàng câu hỏi 4 loại hỗ trợ KaTeX, ExamRevision bất biến, chấm tự luận bút đỏ và xuất CSV.', 'Phòng thi OMR cho học sinh với đồng hồ server, tự lưu mỗi 30 giây/khi đổi câu, lưu tạm localStorage và tự chấm trắc nghiệm.', 'Xác thực Better Auth (email & Google OAuth), giới hạn tần suất bằng Redis và trang quản trị AuditLog.'],
    },
    architectureNote: {
      en: 'Built with Next.js 15 App Router (standalone) and TypeScript, backed by PostgreSQL with Prisma ORM, Redis, Better Auth, Resend, and Docker.',
      vi: 'Xây dựng bằng Next.js 15 App Router (standalone) và TypeScript, kết hợp PostgreSQL với Prisma ORM, Redis, Better Auth, Resend và Docker.',
    },
    stack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'Redis', 'Better Auth'],
    liveUrl: 'https://grada.lethanhkha.id.vn',
    githubUrl: 'https://github.com/lethanhkha/grava',
    screenshots: [{ src: '/projects/grada.webp', srcSet: '/projects/grada-640.webp 640w, /projects/grada.webp 1280w', alt: { en: 'Grada public sign-in page and editorial online exam platform overview', vi: 'Trang đăng nhập công khai Grada và giới thiệu nền tảng thi trực tuyến' } }],
    previewLabels: ['NEXT.JS 15', 'PRISMA ORM', 'POSTGRESQL'],
    accentHex: '#2A9D8F',
  },
  {
    id: 'tideway', index: '04', name: 'Tideway', year: '2026', status: 'planned',
    statusLabel: { en: 'IN PLANNING', vi: 'ĐANG LÊN KẾ HOẠCH' },
    role: { en: 'Full-stack Developer', vi: 'Lập trình viên Full-stack' },
    category: { en: 'Personal Finance & Multi-Wallet App', vi: 'Quản lý Tài chính Cá nhân & Đa ví' },
    tagline: {
      en: 'A planned finance app for tracking multiple wallets, income, expenses, transfers, and monthly budgets in one place.',
      vi: 'Dự án quản lý nhiều ví, thu chi, chuyển tiền nội bộ và ngân sách tháng trong cùng một ứng dụng.',
    },
    summary: {
      en: 'Tideway is being planned as a personal finance workspace. Its core scope covers multiple wallets, a transaction ledger, internal transfers, category budgets, and cash-flow views. Product requirements and architecture are drafted; implementation and a public demo will be added when ready.',
      vi: 'Tideway đang được chuẩn bị như một không gian quản lý tài chính cá nhân. Phạm vi chính gồm nhiều ví, sổ giao dịch, chuyển tiền nội bộ, ngân sách theo danh mục và tổng quan dòng tiền. Hiện đã có đặc tả sản phẩm và kiến trúc; phần triển khai và bản chạy sẽ cập nhật khi sẵn sàng.',
    },
    highlights: {
      en: ['Planned: multiple wallets and an income, expense, and transfer ledger.', 'Planned: category budgets and cash-flow reporting.', 'Design focus: decimal arithmetic and database transactions for balance consistency.'],
      vi: ['Dự kiến quản lý đa ví và sổ thu, chi, chuyển tiền nội bộ.', 'Dự kiến có ngân sách theo danh mục và báo cáo dòng tiền.', 'Định hướng dùng số học thập phân và giao dịch cơ sở dữ liệu để giữ số dư nhất quán.'],
    },
    architectureNote: {
      en: 'The architecture proposes React and TypeScript on the client, Hono on Node.js, and PostgreSQL with Drizzle ORM and decimal.js. These are planned technology choices.',
      vi: 'Kiến trúc dự kiến dùng React và TypeScript ở client, Hono trên Node.js, PostgreSQL với Drizzle ORM và decimal.js. Đây là các lựa chọn công nghệ trong tài liệu thiết kế.',
    },
    stack: ['React', 'TypeScript', 'Hono', 'PostgreSQL', 'Drizzle ORM', 'decimal.js'],
    previewLabels: ['MULTI-WALLET', 'TRANSACTIONS', 'BUDGETS'],
    accentHex: '#22D3EE',
  },
  {
    id: 'daybreak', index: '05', name: 'Daybreak', year: '2026', status: 'planned',
    statusLabel: { en: 'IN PLANNING', vi: 'ĐANG LÊN KẾ HOẠCH' },
    role: { en: 'Full-stack Developer', vi: 'Lập trình viên Full-stack' },
    category: { en: 'Time-blocking & Personal Planning', vi: 'Time-blocking & Lập kế hoạch Cá nhân' },
    tagline: {
      en: 'A planned workspace bringing tasks, Kanban, weekly time-blocking, and reminders into a single daily plan.',
      vi: 'Dự án kết hợp công việc, Kanban, time-blocking theo tuần và nhắc nhở thành một kế hoạch hằng ngày.',
    },
    summary: {
      en: 'Daybreak is designed to connect a to-do list with the time available to act on it. Planned views include task lists, Kanban, a weekly planner, time blocks, and reminders. The project currently has product and architecture documents; implementation details and a demo will follow later.',
      vi: 'Daybreak hướng tới việc nối danh sách cần làm với quỹ thời gian thực tế. Các phần dự kiến gồm danh sách việc, Kanban, kế hoạch tuần, khối thời gian và nhắc nhở. Hiện dự án có tài liệu sản phẩm và kiến trúc; chi tiết triển khai và bản chạy sẽ bổ sung sau.',
    },
    highlights: {
      en: ['Planned: task lists, subtasks, Kanban, and a weekly planner.', 'Planned: drag-and-drop time blocks for daily or weekly planning.', 'Planned: reminders and a focused Today overview.'],
      vi: ['Dự kiến có danh sách việc, việc con, Kanban và kế hoạch tuần.', 'Dự kiến kéo thả công việc vào các khối thời gian theo ngày hoặc tuần.', 'Dự kiến có nhắc nhở và màn hình tổng quan Hôm nay.'],
    },
    architectureNote: {
      en: 'The proposed stack uses a React TypeScript client, a Hono API, PostgreSQL with Drizzle ORM, and Redis for reminder-related processing. Implementation is pending.',
      vi: 'Stack dự kiến gồm client React TypeScript, API Hono, PostgreSQL với Drizzle ORM và Redis cho xử lý liên quan đến nhắc nhở. Phần triển khai chưa hoàn thành.',
    },
    stack: ['React', 'TypeScript', 'Hono', 'PostgreSQL', 'Drizzle ORM', 'Redis'],
    previewLabels: ['TASKS', 'TIME BLOCKS', 'REMINDERS'],
    accentHex: '#67E8F9',
  },
];
