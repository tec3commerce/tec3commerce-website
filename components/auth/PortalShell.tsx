'use client';

import Link from 'next/link';
import { notFound, usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { homeFor, type Role } from '@/lib/api';
import { useSession } from './SessionProvider';
import styles from './PortalShell.module.css';

type Props = {
  /** Papel exigido para ver a área. */
  role: Role;
  /** Nome da área, mostrado ao lado do logo. */
  area: string;
  /**
   * Área escondida (admin): para quem não é desse papel, inclusive sem login, a página responde 404
   * em vez de mandar para o login, então ninguém descobre que ela existe.
   */
  hidden?: boolean;
  /** Abas de navegação abaixo da barra superior. A primeira só fica ativa no endereço exato. */
  nav?: { href: string; label: string }[];
  children: React.ReactNode;
};

/**
 * Moldura da área do cliente e do admin. Só mostra o conteúdo para quem está logado com o papel certo:
 * sem sessão vai para /login (voltando depois para esta página); papel errado vai para a sua própria área.
 * Com `hidden`, nos dois casos a página dá 404.
 */
export default function PortalShell({ role, area, hidden = false, nav, children }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const { status, user, logout } = useSession();
  // Saindo: não mostra o 404 da área escondida enquanto vai para o login.
  const [leaving, setLeaving] = useState(false);

  const denied = status === 'anonymous' || (status === 'authenticated' && !!user && user.role !== role);

  useEffect(() => {
    if (hidden) return;
    if (status === 'anonymous') router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    else if (status === 'authenticated' && user && user.role !== role) router.replace(homeFor(user.role));
  }, [hidden, status, user, role, pathname, router]);

  if (hidden && denied && !leaving) notFound();

  if (status !== 'authenticated' || !user || user.role !== role) {
    return (
      <div className={styles.loadingPage} aria-busy="true">
        <img src="/assets/icone-tec3.png" alt="" className={styles.loadingIcon} />
        <span className={styles.loadingText}>Carregando…</span>
      </div>
    );
  }

  async function onLogout() {
    setLeaving(true);
    await logout();
    router.replace('/login');
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.bar}>
          <Link href={homeFor(role)} className={styles.brand}>
            <img src="/assets/logo-tec3.png" alt="Tec3 Commerce" className={styles.logo} />
            <span className={styles.area}>{area}</span>
          </Link>
          <div className={styles.user}>
            <span className={styles.userName}>{user.client?.name ?? user.name}</span>
            <button type="button" className={styles.logout} onClick={onLogout}>
              Sair
            </button>
          </div>
        </div>
        {nav && (
          <nav className={styles.nav} aria-label={area}>
            {nav.map((item, i) => {
              const active = i === 0 ? pathname === item.href : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={styles.navLink}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
