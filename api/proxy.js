// ===================== RELAIS VERS LE BOT =====================
// Le navigateur appelle ton site en https (même domaine : /api/...), et cette
// fonction Vercel relaie la requête vers le serveur du bot (en http, sur ton
// panel). Résultat : pas de blocage "contenu mixte", pas de CORS, et l'adresse
// du serveur n'apparaît jamais dans le code du site.
//
// Adresse du bot : variable d'environnement BOT_URL (réglages Vercel), sinon
// la valeur ci-dessous.
const DEFAULT_BOT_URL = "http://panel.bwmxmd.co.ke:27203";

const ALLOWED = /^(pair|status|stop|admin\/(instances|kill|killall|rename))$/;

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const send = (code, obj) => res.status(code).setHeader("Content-Type", "application/json; charset=utf-8").send(JSON.stringify(obj));

  const path = [].concat(req.query.path || []).join("/").replace(/^\/+|\/+$/g, "");
  if (!ALLOWED.test(path)) return send(404, { ok: false, error: "Introuvable." });
  if (req.method !== "GET" && req.method !== "POST") return send(405, { ok: false, error: "Méthode refusée." });

  const base = String(process.env.BOT_URL || DEFAULT_BOT_URL).replace(/\/+$/, "");
  const headers = { "Content-Type": "application/json" };
  for (const h of ["x-sid", "x-admin-pass"]) if (req.headers[h]) headers[h] = String(req.headers[h]);
  // Vercel fournit la vraie IP du visiteur : on la transmet pour la limite anti-abus.
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  if (ip) headers["x-forwarded-for"] = ip;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const r = await fetch(`${base}/api/${path}`, {
      method: req.method,
      headers,
      body: req.method === "POST" ? JSON.stringify(req.body || {}) : undefined,
      signal: ctrl.signal,
    });
    const text = await r.text();
    res.status(r.status).setHeader("Content-Type", "application/json; charset=utf-8").send(text);
  } catch (e) {
    send(502, { ok: false, error: "Le serveur du bot est injoignable." });
  } finally {
    clearTimeout(timer);
  }
};
