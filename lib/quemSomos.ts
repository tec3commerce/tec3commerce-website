/**
 * Mostra ou esconde os links para a página /quem-somos (menu do topo, menu mobile e rodapé).
 * Desligado (padrão), a página continua no ar pelo endereço, mas sem links no site e com noindex.
 * Para ligar: NEXT_PUBLIC_QUEM_SOMOS_ENABLED=true no ambiente do build.
 */
export const QUEM_SOMOS_ENABLED = process.env.NEXT_PUBLIC_QUEM_SOMOS_ENABLED === 'true';
