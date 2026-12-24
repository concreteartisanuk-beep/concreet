// Server-side gate for /admin/* — credentials live only in Netlify
// environment variables (ADMIN_USER / ADMIN_PASSWORD), never in the repo.
// Fails closed: until both variables are set in Netlify, /admin is denied.
export default async (request) => {
  const user = Netlify.env.get("ADMIN_USER");
  const pass = Netlify.env.get("ADMIN_PASSWORD");
  const deny = () =>
    new Response("Admin access is not configured or credentials are incorrect.", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Concreet Admin", charset="UTF-8"', "Cache-Control": "no-store" },
    });
  if (!user || !pass) return deny();
  const auth = request.headers.get("authorization") || "";
  if (!auth.startsWith("Basic ")) return deny();
  let decoded = "";
  try { decoded = atob(auth.slice(6)); } catch { return deny(); }
  const i = decoded.indexOf(":");
  if (i < 0) return deny();
  const u = decoded.slice(0, i), p = decoded.slice(i + 1);
  // constant-ish comparison
  const eq = (a, b) => {
    if (a.length !== b.length) return false;
    let d = 0;
    for (let k = 0; k < a.length; k++) d |= a.charCodeAt(k) ^ b.charCodeAt(k);
    return d === 0;
  };
  if (!eq(u, user) || !eq(p, pass)) return deny();
  return; // continue to the static admin page
};
export const config = { path: "/admin/*" };
