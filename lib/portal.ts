/**
 * Liga/desliga o portal do cliente: os links de login no site e a rota /area-do-cliente.
 * Desligado (padrão), a área do cliente responde 404 e os links somem do site.
 * /login e /admin funcionam sempre pelo endereço; o admin dá 404 para quem não é admin.
 * Para ligar: NEXT_PUBLIC_PORTAL_ENABLED=true no ambiente do build.
 */
export const PORTAL_ENABLED = process.env.NEXT_PUBLIC_PORTAL_ENABLED === 'true';
