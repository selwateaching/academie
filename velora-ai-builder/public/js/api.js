// Appels à l'API VELORA. L'en-tête X-Requested-With protège contre les requêtes venues d'autres sites (CSRF).
export class ApiError extends Error { constructor(msg, status, data) { super(msg); this.status = status; this.data = data; } }
export async function api(method, url, body) {
  let r;
  try { r = await fetch(`/api${url}`, { method, headers: { 'content-type': 'application/json', 'x-requested-with': 'velora' }, body: body === undefined ? undefined : JSON.stringify(body), credentials: 'same-origin' }); }
  catch (_) { throw new ApiError('Connexion au serveur impossible. Vérifiez votre connexion Internet.', 0); }
  const data = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new ApiError(data.error || `Erreur ${r.status}`, r.status, data); if (r.status === 401 && !url.startsWith('/login') && !url.startsWith('/register') && !url.startsWith('/me')) window.dispatchEvent(new Event('velora:logout')); throw e; }
  return data;
}
export const get = (u) => api('GET', u);
export const post = (u, b = {}) => api('POST', u, b);
export const patch = (u, b) => api('PATCH', u, b);
export const put = (u, b) => api('PUT', u, b);
export const del = (u) => api('DELETE', u);
