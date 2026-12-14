import type { LocalizedText } from './portfolio';

export type ArchitectureLayer = 'ui' | 'api' | 'data';

export const ARCHITECTURE_LAYERS: {
  id: ArchitectureLayer;
  label: string;
  tech: string;
  description: LocalizedText;
}[] = [
  {
    id: 'ui', label: 'UI', tech: 'React · TypeScript',
    description: {
      en: 'I build responsive React interfaces, manage server state, and make loading, errors, and keyboard interactions part of the experience.',
      vi: 'Mình xây dựng giao diện React responsive, quản lý server-state và chăm chút trạng thái tải, lỗi cùng tương tác bàn phím.',
    },
  },
  {
    id: 'api', label: 'API', tech: 'Node.js · REST',
    description: {
      en: 'I connect the interface to business logic through typed APIs, validation, authentication, and clearly separated modules.',
      vi: 'Mình kết nối giao diện với nghiệp vụ qua API định kiểu, validation, xác thực và các module có trách nhiệm rõ ràng.',
    },
  },
  {
    id: 'data', label: 'DATA', tech: 'PostgreSQL',
    description: {
      en: 'I model relational data and use transactions and row-level locks for operations that need consistent balances or inventory.',
      vi: 'Mình thiết kế dữ liệu quan hệ, dùng giao dịch và khóa dòng cho các thao tác cần số dư hoặc tồn kho nhất quán.',
    },
  },
];
