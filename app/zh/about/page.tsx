import type { Metadata } from 'next';
import { AboutPage } from '@/components/about-page';

export const metadata: Metadata = {
  title: '关于 — Samuel',
  description:
    '了解 Samuel 为什么写这份笔记，以及他在 AI 应用、系统上线和团队交接中关注哪些问题。',
  alternates: {
    canonical: '/zh/about',
    languages: { en: '/about', 'zh-CN': '/zh/about' },
  },
};

export default function ChineseAboutPage() {
  return <AboutPage locale="zh" />;
}
