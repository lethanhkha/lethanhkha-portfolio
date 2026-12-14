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
};
