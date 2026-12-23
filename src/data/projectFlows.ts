import type { LocalizedText, ProjectId } from './portfolio';

export interface ProjectFlowStep {
  id: string;
  title: LocalizedText;
  technology: string;
  detail: LocalizedText;
}

export const PROJECT_FLOWS: Partial<Record<ProjectId, ProjectFlowStep[]>> = {
  oruva: [
    { id: 'check-in', title: { en: 'Check in', vi: 'Check-in' }, technology: 'React PWA · Optimistic UI', detail: { en: 'The interface responds immediately to a habit check-in. Optimistic updates keep the interaction responsive and can roll back when the API reports an error.', vi: 'Giao diện phản hồi ngay khi check-in thói quen. Cập nhật lạc quan giúp thao tác nhanh và có thể hoàn tác khi API báo lỗi.' } },
    { id: 'streak', title: { en: 'Evaluate streak', vi: 'Tính chuỗi ngày' }, technology: 'Hono · Shared validation & streak logic', detail: { en: 'Shared validation and streak logic connect the client and API. Target snapshots preserve the meaning of past progress when a habit’s schedule or goal changes.', vi: 'Validation và logic tính chuỗi được dùng chung giữa client và API. Snapshot mục tiêu giữ ý nghĩa của tiến độ cũ khi lịch hoặc mục tiêu thói quen thay đổi.' } },
    { id: 'persistence', title: { en: 'Save progress', vi: 'Lưu tiến độ' }, technology: 'PostgreSQL · Drizzle', detail: { en: 'The API persists progress in PostgreSQL. The saved records support the activity heatmap and the habit history displayed in the PWA.', vi: 'API lưu tiến độ vào PostgreSQL. Các bản ghi là cơ sở cho heatmap hoạt động và lịch sử thói quen hiển thị trong PWA.' } },
  ],
  solva: [
    { id: 'capture', title: { en: 'Capture quickly', vi: 'Ghi việc nhanh' }, technology: 'React 19 · TanStack Query · Optimistic UI', detail: { en: 'Quick Add and the Command Palette let users capture tasks from the keyboard. Each change renders immediately through optimistic UI and can be rolled back within 5 seconds.', vi: 'Quick Add và Command Palette giúp thêm việc nhanh bằng bàn phím. Mỗi thay đổi hiển thị ngay bằng Optimistic UI và có thể hoàn tác trong 5 giây.' } },
    { id: 'organize', title: { en: 'Organize with AI', vi: 'Sắp xếp với AI' }, technology: 'Hono · Zod · Vietnamese AI splitting', detail: { en: 'Notes are split into actionable tasks with Vietnamese AI assistance. Priorities P1-P4, drag-and-drop ordering, and smart views keep work organized across sections and projects.', vi: 'Ghi chú được tách thành các việc cần làm với hỗ trợ AI tiếng Việt. Ưu tiên P1-P4, kéo-thả sắp xếp và các góc nhìn thông minh giữ công việc gọn gàng theo phân mục và dự án.' } },
    { id: 'persist', title: { en: 'Persist securely', vi: 'Lưu trữ an toàn' }, technology: 'Hono · PostgreSQL · Drizzle ORM', detail: { en: 'HttpOnly session cookies authenticate requests while strict per-user isolation protects every task and project. Data is stored in PostgreSQL through Drizzle ORM inside a TypeScript monorepo.', vi: 'Session cookie HttpOnly xác thực yêu cầu, đồng thời cô lập dữ liệu theo người dùng bảo vệ từng công việc và dự án. Dữ liệu lưu trong PostgreSQL qua Drizzle ORM trong monorepo TypeScript.' } },
  ],
  grada: [
    { id: 'author', title: { en: 'Author exams', vi: 'Soạn đề thi' }, technology: 'Next.js 15 · KaTeX · Prisma ORM', detail: { en: 'Teachers build 4-type KaTeX question banks and assemble exams as immutable ExamRevisions, so published papers keep a stable version for every class.', vi: 'Giảng viên xây dựng ngân hàng câu hỏi 4 loại có KaTeX và tạo đề thi dưới dạng ExamRevision bất biến, giữ phiên bản ổn định cho từng lớp.' } },
    { id: 'sit', title: { en: 'Take exams', vi: 'Làm bài thi' }, technology: 'OMR exam room · Server timer · Autosave', detail: { en: 'Students enter a focused OMR exam room with server-side timing. Answers autosave every 30 seconds and on question changes with localStorage fallback, while objective questions are graded automatically.', vi: 'Học sinh vào phòng thi OMR tập trung với đồng hồ phía server. Bài làm tự lưu mỗi 30 giây và khi đổi câu, có dự phòng localStorage, còn câu trắc nghiệm được chấm tự động.' } },
    { id: 'grade', title: { en: 'Grade and review', vi: 'Chấm và tổng kết' }, technology: 'Better Auth · Redis · CSV export', detail: { en: 'Teachers grade essays with red-pen annotations and export results as CSV. Better Auth secures email and Google OAuth sessions, Redis limits request rates, and AuditLog records admin actions.', vi: 'Giảng viên chấm tự luận bằng bút đỏ và xuất kết quả CSV. Better Auth bảo vệ phiên đăng nhập email và Google OAuth, Redis giới hạn tần suất yêu cầu và AuditLog ghi lại thao tác quản trị.' } },
  ],
};
