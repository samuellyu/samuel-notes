import type { Metadata } from 'next';
import { NotesIndexPage } from '@/components/notes-index-page';

export const metadata: Metadata = {
  title: 'Notes — Samuel',
  description:
    'Find a note for your next review, from checking the source of an AI answer to rehearsing a launch or handing a system over.',
  alternates: {
    canonical: '/notes',
    languages: { en: '/notes', 'zh-CN': '/zh/notes' },
  },
};

export default function NotesPage() {
  return <NotesIndexPage locale="en" />;
}
