# Site d'appairage (Vercel)

Déploiement : dans ce dossier, `npx vercel --prod`.

- `index.html` : page d'appairage
- `admin.html` : page admin (https://TON-SITE/admin), mot de passe = WEB_ADMIN_PASSWORD du bot
- `api/proxy.js` : relais vers le bot (en https côté visiteur, en http vers le panel).
  Adresse du bot : variable Vercel `BOT_URL` ou constante `DEFAULT_BOT_URL` dans ce fichier.
- `config.js` : images ; `PAIR_API` reste vide.
