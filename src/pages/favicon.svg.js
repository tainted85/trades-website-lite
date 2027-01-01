import { site } from '../site.config.mjs';
const c = site.colours;
export const GET = () => new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${c.paint}"/><path d="M8 24h28v18H8zM36 42V18h10l8 12h4v12z" fill="#fff"/><path d="M8 36h50v5H8z" fill="${c.stripe}"/><g fill="#fff" stroke="${c.paint}" stroke-width="3"><circle cx="19" cy="44" r="6"/><circle cx="47" cy="44" r="6"/></g></svg>`, { headers: { 'content-type': 'image/svg+xml' } });
