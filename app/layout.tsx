import type { Metadata } from 'next';
import './globals.css';
import './method-diagrams.css';

export const metadata: Metadata = {
  title: 'Samuel Notes — AI and Complex Systems',
  description:
    'Field notes by Samuel on AI delivery, complex systems, data governance and project operations. Explore the checks behind a launch, a handoff or an AI answer.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
