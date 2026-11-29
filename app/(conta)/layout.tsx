import type { Metadata } from 'next';
import SessionProvider from '@/components/auth/SessionProvider';

// Login, área do cliente e admin: fora dos buscadores.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function ContaLayout({ children }: { children: React.ReactNode }) {
  // Login e admin sempre respondem pelo endereço (sem link no site quando o portal está desligado).
  // A área do cliente é ligada/desligada no próprio layout dela.
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400..800&display=swap"
        precedence="default"
      />
      <SessionProvider>{children}</SessionProvider>
    </>
  );
}
