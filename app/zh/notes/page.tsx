import type { Metadata } from 'next';
import { NotesIndexPage } from '@/components/notes-index-page';

export const metadata: Metadata = {
  title: '笔记 — Samuel',
  description:
    '按手头的问题选一篇笔记，了解怎样核对 AI 回答的出处、演练系统上线，或检查一次交接是否完成。',
  alternates: {
    canonical: '/zh/notes',
    languages: { en: '/notes', 'zh-CN': '/zh/notes' },
  },
};

export default function ChineseNotesPage() {
  return <NotesIndexPage locale="zh" />;
}
