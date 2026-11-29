import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/site/SiteHeader';
import TecaHeader from '@/components/teca/TecaHeader';
import PageEffects from '@/components/site/PageEffects';
import { vals } from '@/content/teca';
import styles from './page.module.css';

export const metadata: Metadata = { title: 'Teca · Marcas que merecem palco' };

export default function Page() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400;1,500&family=Poppins:wght@300;400&family=Montserrat:wght@400..700&display=swap"
        precedence="default"
      />
      <div className={styles.page} data-page="teca">
        <SiteHeader current="teca" wa={vals.wa} />
        <TecaHeader wa={vals.wa} />
        {/* MENU MOBILE */}
        <main id="topo">
          {/* HERO */}
          <section className={styles.heroSection}>
            <div className={styles.heroEyebrow}>Brand · Eventos · Lives</div>
            <h1 className={styles.heroTitle}>
              Marcas que merecem palco
              <span className={styles.heroDot} />
            </h1>
            <div className={`${styles.hero} ${styles.heroBox}`}>
              <div className={styles.heroBox2}>
                <p className={styles.heroText}>
                  A Teca cria marcas, eventos e transmissões ao vivo sob medida, para grandes marcas e para o mercado de
                  luxo.
                </p>
              </div>
              <div className={styles.heroRow}>
                <span className={styles.heroLabel}>
                  Uma empresa do grupo Tec3
                  <br />
                  São Paulo
                </span>{' '}
                <a className={`${styles.u} ${styles.link}`} href="https://www.instagram.com/atecataon/">
                  @atecataon
                </a>
              </div>
            </div>
          </section>
          {/* faixa de palavras */}
          <div className={styles.page3} aria-hidden="true">
            <div className={`${styles.band} ${styles.pageRow}`}>
              {vals.words.map((w, i) => (
                <span key={i} className={styles.pageLabel}>
                  {w}
                  <span className={styles.pageDot} />
                </span>
              ))}
            </div>
          </div>
          {/* EVENTOS DE LANÇAMENTO */}
          <section className={styles.section} aria-label="Eventos de lançamento de marca">
            <div className={styles.row} data-reveal="1">
              <div>
                <div className={styles.eyebrow}>Eventos · Stories dos bastidores</div>
                <h2 className={styles.title}>Carol Vaz Home</h2>
              </div>
              <p className={styles.text}>
                Recepção, mesa e cada detalhe pensados para o dia em que a marca chegou ao público.
              </p>
            </div>
            <p className={`${styles.hint} ${styles.text2}`}>Deslize para o lado →</p>
            <div className={`${styles.c3} ${styles.reel} ${styles.eventosLancamentoBox}`}>
              {vals.videos.map((v, i) => (
                <figure key={i} className={styles.story} data-reveal="1" data-delay={v.delay}>
                  <video
                    className={styles.storyVideo}
                    src={v.src}
                    poster={v.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-label={v.label}
                  />
                  <div className={styles.storyTop} aria-hidden="true">
                    <div className={styles.storyBars}>
                      {v.bars.map((b, j) => (
                        <span key={j} className={styles.storyBar}>
                          <i className={`${styles.storyFill} ${styles[b]}`} />
                        </span>
                      ))}
                    </div>
                    <div className={styles.storyHead}>
                      <span className={styles.storyAvatar}>TEC·A</span>
                      <b>Bastidores</b>
                      <span className={styles.storyBrand}>Carol Vaz Home</span>
                    </div>
                  </div>
                  <figcaption className={styles.storyCaption}>
                    <small className={styles.storyKicker}>{v.kicker}</small>
                    {v.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
          {/* LIVES */}
          <section className={styles.section} aria-label="Lives">
            <div className={styles.row} data-reveal="1">
              <div>
                <div className={styles.eyebrow}>Lives · Cozinha ao vivo</div>
                <h2 className={styles.title}>PurisVitta</h2>
              </div>
              <p className={styles.text}>
                Roteiro, direção e transmissão: o produto em uso, ao vivo, nas mãos de quem conhece a marca.
              </p>
            </div>
            <p className={`${styles.hint} ${styles.text2}`}>Deslize para o lado →</p>
            <div className={`${styles.c3} ${styles.reel} ${styles.lvs}`}>
              {vals.lives.map((l, i) => (
                <figure key={i} className={styles.lv} data-reveal="1" data-delay={l.delay}>
                  <video
                    className={styles.lvVideo}
                    src={l.src}
                    poster={l.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-label="Live da PurisVitta"
                  />
                  <div className={styles.lvShade} />
                  <div className={styles.lvTop}>
                    <span className={styles.lvOn}>
                      <i className={styles.lvOnDot} />
                      AO VIVO
                    </span>
                    <span className={styles.lvViewers}>
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      {l.viewers}
                    </span>
                  </div>
                  <div className={styles.lvChat} aria-hidden="true">
                    {/* lista duplicada para o chat subir sem emenda */}
                    <div className={styles.lvChatList}>
                      {[...l.chat, ...l.chat].map(([u, m], j) => (
                        <p key={j} className={styles.lvMsg}>
                          <b>{u}</b> {m}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div className={styles.lvProd}>
                    <em className={styles.lvBadge}>DESTAQUE</em>
                    <img className={styles.lvProdImg} src="/assets/panela.jpg" alt="" />
                    <div className={styles.lvProdText}>
                      <b>Panela em aço inox</b>
                      Oferta da live
                    </div>
                    <span className={styles.lvBuy}>Comprar</span>
                  </div>
                </figure>
              ))}
            </div>
          </section>
          {/* MANIFESTO */}
          <section className={styles.manifestoSection}>
            <div className={`${styles.c2} ${styles.manifestoBox}`}>
              <h2 className={styles.manifestoTitle} data-reveal="1">
                Luz e sombra.
              </h2>
              <div data-reveal="1" data-delay="120">
                <p className={styles.manifestoText}>
                  Toda marca tem um momento de palco: o lançamento, o evento, a primeira transmissão. A Teca existe para
                  que esse momento seja lembrado.
                </p>
                <p className={styles.manifestoText2}>
                  Cuidamos do conceito à execução, com poucos projetos por vez e atenção a cada detalhe. Porque o
                  detalhe é a marca.
                </p>
              </div>
            </div>
          </section>
          {/* TRÊS FRENTES */}
          <section className={styles.section2} id="frentes">
            <div className={styles.box}>
              <div className={styles.frentesRow} data-reveal="1">
                <h2 className={styles.frentesTitle}>
                  Três frentes.
                  <br />
                  <span className={styles.label}>Uma só presença.</span>
                </h2>
                <span className={styles.frentesEyebrow}>O que a Teca faz</span>
              </div>
              <div className={`${styles.c3} ${styles.frentesBox}`}>
                {vals.fronts.map((f, i) => (
                  <article key={i} className={`${styles.front} ${styles.frentesCard}`} data-reveal="1">
                    <span className={styles.frentesLabel}>{f.n}</span>
                    <h3 className={styles.frentesTitle2}>{f.t}</h3>
                    <p className={styles.frentesText}>{f.d}</p>
                    <ul className={styles.frentesList}>
                      {f.items.map((it, i2) => (
                        <li key={i2} className={styles.frentesItem}>
                          {it}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>
          {/* PROCESSO */}
          <section className={styles.box}>
            <div className={styles.processoEyebrow} data-reveal="1">
              Como trabalhamos
            </div>
            <h2 className={styles.processoTitle} data-reveal="1">
              Do primeiro encontro <span className={styles.label}>ao ao vivo.</span>
            </h2>
            <ol className={`${styles.c4} ${styles.processoList}`}>
              {vals.steps.map((s, i) => (
                <li key={i} className={styles.processoItem} data-reveal="1">
                  <div className={styles.processoRow}>
                    <span className={styles.processoDot} />
                    <span className={styles.eyebrow}>{s.n}</span>
                  </div>
                  <h3 className={styles.processoTitle2}>{s.t}</h3>
                  <p className={styles.processoText}>{s.d}</p>
                </li>
              ))}
            </ol>
          </section>
          {/* CONTATO */}
          <section className={styles.section2} id="contato">
            <div className={styles.contatoBox}>
              <p className={styles.contatoText} data-reveal="1">
                Contato
              </p>
              <h2 className={styles.contatoTitle} data-reveal="1">
                Receber também
                <br />é marca
                <span className={styles.contatoDot} />
              </h2>
              <div className={styles.contatoRow} data-reveal="1">
                <a className={`${styles.btnL} ${styles.contatoButton}`} href={vals.wa}>
                  Projetos sob consulta
                </a>{' '}
                <a className={`${styles.u} ${styles.contatoLink}`} href="https://www.instagram.com/atecataon/">
                  @atecataon
                </a>
              </div>
              <div className={styles.contatoRow2}>
                <img className={styles.image} src="/assets/teca-logo-marfim.svg" alt="TEC·A" />{' '}
                <Link className={styles.u} href="/">
                  Uma empresa do grupo Tec3
                </Link>{' '}
                <span>São Paulo</span>
              </div>
            </div>
          </section>
        </main>
      </div>
      <PageEffects revealDistance={24} revealDuration={900} videos />
    </>
  );
}
