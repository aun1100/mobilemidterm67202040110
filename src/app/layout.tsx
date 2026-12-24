import type { Metadata } from 'next';
import { Prompt } from 'next/font/google';
import './globals.css';

const prompt = Prompt({
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'STVC New Year Treats Mobile',
  description: 'ระบบจองสินค้าเบเกอรี่เทศกาลปีใหม่ วิทยาลัยอาชีวศึกษาสุโขทัย',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className={`${prompt.className} bg-stone-100 text-stone-900 overflow-x-hidden antialiased`}>
        {children}
      </body>
    </html>
  );
}