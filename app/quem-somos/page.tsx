import type { Metadata } from 'next';
import SiteHeader from '@/components/site/SiteHeader';
import PageEffects from '@/components/site/PageEffects';
import CtaBox from '@/components/site/CtaBox';
import SiteFooter from '@/components/site/SiteFooter';
import { vals } from '@/content/quemSomos';
import { QUEM_SOMOS_ENABLED } from '@/lib/quemSomos';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Tec3 Commerce · Quem somos',
  // Enquanto os links estão ocultos, a página fica fora dos buscadores.
  ...(QUEM_SOMOS_ENABLED ? {} : { robots: { index: false, follow: false } }),
};

const PIN = (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#D9F36A"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export default function Page() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300..800;1,300..800&display=swap"
        precedence="default"
      />
      <div className={styles.page} data-page="quem-somos">
        <SiteHeader current="quem" wa={vals.wa} />
        <main id="topo">
          {/* QUEM SOMOS */}
          <section id="quem-somos" aria-label="Quem somos" className={styles.section}>
            <div className={styles.hero}>
              <div data-reveal="1" className={styles.heroCopy}>
                <div className={styles.eyebrow}>Quem somos</div>
                <h1 className={styles.heroTitle}>
                  Ative o modo <span className={styles.mark}>Tec3</span> no seu negócio.
                </h1>
                <p className={styles.heroText}>
                  A TEC3 é uma empresa de tecnologia criada em 2019, que trabalha lado a lado com cada cliente para
                  desenvolver soluções personalizadas. Somos apaixonados por criar estratégias digitais, tecnológicas e
                  inovadoras que ajudam negócios a crescer. Nosso time está sempre presente, oferecendo um atendimento
                  próximo e dedicado, com projetos espalhados por todo o país.
                </p>
                <div className={styles.badges}>
                  {vals.badges.map((b) => (
                    <span key={b} className={styles.badge}>
                      {b}
                    </span>
                  ))}
                </div>
              </div>
              <figure data-reveal="1" data-delay="120" className={styles.ceo}>
                <img className={styles.ceoImg} src="/assets/barbara.jpg" alt="Bárbara Wilvock, CEO da Tec3" />
                <figcaption className={styles.ceoCaption}>
                  <b className={styles.ceoName}>Bárbara Wilvock</b>
                  <span className={styles.ceoRole}>CEO da Tec3</span>
                </figcaption>
              </figure>
            </div>
            <div className={`${styles.grid} ${styles.gridTop}`}>
              <article data-reveal="1" className={`${styles.pad} ${styles.card} ${styles.cardDark}`}>
                <div className={`${styles.eyebrowPlain} ${styles.lime}`}>A empresa</div>
                <h3 className={styles.cardTitle}>Mais que profissionais, parceiros.</h3>
                <p className={`${styles.cardText} ${styles.cardTextDark}`}>
                  Na TEC3, somos mais que profissionais — somos parceiros, movidos pela paixão de transformar ideias em
                  resultados. Valorizamos a colaboração, a proximidade e a escuta atenta, criando soluções com
                  excelência, inovação e humanidade. Nosso maior diferencial são as pessoas que constroem essa história
                  todos os dias.
                </p>
              </article>
              <article data-reveal="1" data-delay="80" className={`${styles.pad} ${styles.card} ${styles.cardViolet}`}>
                <div className={styles.eyebrowPlain}>Nossa missão</div>
                <h3 className={styles.cardTitle}>Personalização é a chave.</h3>
                <p className={styles.cardText}>
                  Acreditamos que a personalização é a chave para o sucesso no mundo digital moderno. Nossa missão é ser
                  mais do que um fornecedor de serviços; queremos ser parceiros no crescimento e sucesso de nossos
                  clientes, desenvolvendo soluções tecnológicas que realmente fazem a diferença.
                </p>
                <p className={styles.cardFoot}>
                  Se resumíssemos a TEC3 em uma frase, essa seria: <b>Ative o modo Tec3 no seu negócio.</b>
                </p>
              </article>
            </div>
          </section>

          {/* NOSSO TIME */}
          <section id="time" aria-label="Nosso time" className={styles.sectionNext}>
            <div data-reveal="1" className={styles.head}>
              <div>
                <div className={styles.eyebrow}>Nosso time</div>
                <h2 className={styles.title}>As pessoas por trás da Tec3.</h2>
              </div>
              <p className={styles.headText}>
                Nosso maior diferencial são as pessoas que constroem essa história todos os dias, nos projetos e nos
                eventos do mercado.
              </p>
            </div>
            <div className={styles.team}>
              {vals.team.map((p, i) => (
                <figure
                  key={p.src}
                  data-reveal="1"
                  data-delay={i ? String(i * 80) : undefined}
                  className={`${styles.teamItem} ${i === 0 ? styles.teamA : ''}`}
                >
                  <img className={styles.teamImg} src={p.src} alt={p.alt} loading="lazy" />
                  {p.caption && <figcaption className={styles.teamCaption}>{p.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>

          {/* ONDE ESTAMOS */}
          <section id="onde" aria-label="Onde estamos" className={styles.sectionNext}>
            <div data-reveal="1" className={styles.headSimple}>
              <div className={styles.eyebrow}>Onde estamos</div>
              <h2 className={styles.title}>São Paulo e Blumenau.</h2>
            </div>
            <div className={styles.onde}>
              <a
                data-reveal="1"
                href="https://www.google.com/maps/search/?api=1&query=R.+Pais+Leme,+141+-+Pinheiros,+S%C3%A3o+Paulo+-+SP"
                target="_blank"
                rel="noopener"
                className={`${styles.ondeCard} ${styles.ondeSp}`}
              >
                <img src="/assets/unidade-sao-paulo.jpg" alt="Unidade Tec3 em São Paulo, Pinheiros" loading="lazy" />
                <span className={styles.ondeBody}>
                  <span className={styles.pin} aria-hidden="true">
                    {PIN}
                  </span>
                  <span className={styles.ondeAddr}>
                    <span className={styles.ondeLabel}>Unidade São Paulo · SP</span>
                    <b className={styles.ondeStreet}>R. Pais Leme, 141</b>
                    <span className={styles.ondeCity}>Pinheiros · São Paulo/SP</span>
                    <span className={styles.ondeMap}>Ver no mapa ↗</span>
                  </span>
                </span>
              </a>
              <a
                data-reveal="1"
                data-delay="80"
                href="https://www.google.com/maps/search/?api=1&query=R.+Eng.+Rodolfo+Ferraz,+76+-+Jardim+Blumenau,+Blumenau+-+SC"
                target="_blank"
                rel="noopener"
                className={`${styles.ondeCard} ${styles.ondeFoto}`}
              >
                <img src="/assets/unidade-blumenau.jpg" alt="Fachada da unidade Tec3 em Blumenau" loading="lazy" />
                <span className={styles.ondeTxt}>
                  <span className={`${styles.ondeLabel} ${styles.lime}`}>Unidade Blumenau · SC</span>
                  <b className={styles.ondeStreet}>R. Eng. Rodolfo Ferraz, 76</b>
                  <span className={styles.ondeCity}>Jardim Blumenau · Blumenau/SC</span>
                  <span className={styles.ondeMap}>Ver no mapa ↗</span>
                </span>
              </a>
            </div>
          </section>

          {/* METODOLOGIA */}
          <section id="metodologia" aria-label="Metodologia" className={styles.sectionNext}>
            <div data-reveal="1" className={styles.head}>
              <div>
                <div className={styles.eyebrow}>Como trabalhamos</div>
                <h2 className={styles.title}>Nossa metodologia.</h2>
              </div>
              <p className={styles.headText}>
                Um caminho claro do briefing ao pós-entrega, seja para colocar a sua loja no ar ou para cuidar dela todo
                mês.
              </p>
            </div>
            <div className={styles.grid}>
              {vals.methods.map((m, i) => (
                <article
                  key={m.tag}
                  data-reveal="1"
                  data-delay={String(i * 80)}
                  className={`${styles.pad} ${styles.method}`}
                >
                  <div className={`${styles.methodTag} ${styles[`${m.tone}Bg`]}`}>{m.tag}</div>
                  <h3 className={`${styles.cardTitle} ${styles.methodTitle}`}>{m.title}</h3>
                  <ol className={styles.steps}>
                    {m.steps.map((s, j) => (
                      <li key={s.t} className={styles.step}>
                        <span className={`${styles.stepN} ${styles[`${m.tone}Bg`]}`}>
                          {String(j + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <h4 className={styles.stepTitle}>{s.t}</h4>
                          <ul className={styles.stepList}>
                            {s.items.map((it) => (
                              <li key={it}>{it}</li>
                            ))}
                          </ul>
                        </div>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </section>

          {/* CTA FINAL */}
          <CtaBox wa={vals.wa} />
        </main>
        <SiteFooter wa={vals.wa} />
      </div>
      <PageEffects revealDistance={28} revealDuration={800} />
    </>
  );
}
