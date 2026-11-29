import Link from 'next/link';
import { PORTAL_ENABLED } from '@/lib/portal';
import { QUEM_SOMOS_ENABLED } from '@/lib/quemSomos';
import styles from './SiteFooter.module.css';

/** Rodapé completo (home e Quem somos). `home` usa âncoras locais; nas outras páginas os links apontam para a home. */
export default function SiteFooter({ wa, home = false }: { wa: string; home?: boolean }) {
  const h = home ? '' : '/';
  return (
    <footer className={styles.footer}>
      <div className={styles.foot}>
        <div>
          <img className={styles.logo} src="/assets/logo-tec3.png" alt="Tec3 Commerce" />
          <p className={styles.text}>E-commerce e marketplaces de ponta a ponta. São Paulo/SP e Blumenau/SC.</p>
        </div>
        <div className={styles.stack}>
          <span className={styles.eyebrow}>Tec3</span>
          {QUEM_SOMOS_ENABLED && (
            <>
              <Link className={styles.link} href="/quem-somos">
                Quem somos
              </Link>
              <Link className={styles.link} href="/quem-somos#metodologia">
                Metodologia
              </Link>
            </>
          )}
          <Link className={styles.link} href={`${h}#servicos`}>
            Serviços
          </Link>
          <Link className={styles.link} href={`${h}#nuvemshop`}>
            Nuvemshop
          </Link>
          {PORTAL_ENABLED && (
            <Link className={styles.link} href="/login">
              Área do cliente
            </Link>
          )}
        </div>
        <div className={styles.stack}>
          <span className={styles.eyebrow}>TEC·A</span>
          <Link className={styles.link} href={home ? '#teca' : '/teca'}>
            {'Social & lives'}
          </Link>
          <a className={styles.link} href="https://www.instagram.com/atecataon/">
            @atecataon
          </a>
        </div>
        <div className={styles.stack}>
          <span className={styles.eyebrow}>Contato</span>
          <a className={styles.link} href={wa}>
            WhatsApp
          </a>
          <a className={styles.link} href="https://www.instagram.com/tec3commerce_/">
            @tec3commerce_
          </a>
        </div>
      </div>
      <div className={styles.row}>
        <span>Parceira Olist OURO · Parceira oficial Stone · Certificada UAPPI</span>{' '}
        <a href="#topo">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
