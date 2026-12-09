import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'KDP Studio — Your publishing workspace', description: 'Plan, write, design and prepare books for Kindle Direct Publishing.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
