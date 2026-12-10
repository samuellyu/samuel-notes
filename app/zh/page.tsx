import type { Metadata } from 'next';
import { HomePage } from '@/components/home-page';

export const metadata: Metadata = {
  title: 'Samuel Notes · AI 与复杂系统的实践笔记',
  description:
    'Samuel 的双语方法笔记，关注复杂系统、AI 交付、数据治理与项目运营。从一次上线、一次交接或一个 AI 回答入手，看看做决定前可以查什么。',
  alternates: {
    canonical: '/zh',
    languages: {
      en: '/',
      'zh-CN': '/zh',
    },
  },
};

export default function ChineseHome() {
  return <HomePage locale="zh" />;
}
