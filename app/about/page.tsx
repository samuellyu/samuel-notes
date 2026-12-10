import type { Metadata } from 'next';
import { AboutPage } from '@/components/about-page';

export const metadata: Metadata = {
  title: 'About — Samuel',
  description:
    'Meet Samuel and explore the questions behind his field notes on AI, system launches and how teams make decisions.',
  alternates: {
    canonical: '/about',
    languages: { en: '/about', 'zh-CN': '/zh/about' },
  },
};

export default function AboutRoute() {
  return <AboutPage locale="en" />;
}
