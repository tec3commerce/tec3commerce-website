import type { Metadata } from 'next';
import PortalShell from '@/components/auth/PortalShell';

// Título neutro: a aba não revela que existe um admin antes do 404.
export const metadata: Metadata = { title: 'Tec3 Commerce' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell
      role="ADMIN"
      area="Admin"
      hidden
      nav={[
        { href: '/admin', label: 'Painel' },
        { href: '/admin/clientes', label: 'Clientes' },
        { href: '/admin/admins', label: 'Admin' },
      ]}
    >
      {children}
    </PortalShell>
  );
}
