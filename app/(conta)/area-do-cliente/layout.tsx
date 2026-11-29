import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PortalShell from '@/components/auth/PortalShell';
import { PORTAL_ENABLED } from '@/lib/portal';

export const metadata: Metadata = { title: 'Área do cliente · Tec3 Commerce' };

export default function Layout({ children }: { children: React.ReactNode }) {
  // Portal desligado: a área do cliente não existe para o visitante.
  if (!PORTAL_ENABLED) notFound();

  return (
    <PortalShell role="CLIENT" area="Área do cliente">
      {children}
    </PortalShell>
  );
}
