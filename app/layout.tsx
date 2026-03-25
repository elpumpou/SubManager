import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SubManager — Web3 Subscription Dashboard',
  description:
    'Manage all your subscriptions — Netflix, Spotify, AWS, Web3 Nodes — in one dark, glowing dashboard.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#07070f] antialiased">{children}</body>
    </html>
  );
}
