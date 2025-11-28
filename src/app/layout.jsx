import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';
import Providers from '../components/Providers';

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'] });

export const metadata = {
  title: 'Smart Landing Page',
  description: 'Smart Landing Page',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={plusJakartaSans.className}>
        <Providers>
            <Toaster position="top-center" richColors />
            {children}
        </Providers>
      </body>
    </html>
  );
}
