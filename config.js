// ===================== CONFIG DU SITE =====================
// Adresse de l'API. Laisse "" : le site passe par son relais intégré
// (api/proxy.js), qui parle au bot. L'adresse du bot se règle dans
// api/proxy.js (ou la variable Vercel BOT_URL).
window.PAIR_API = "";

// Images du site (liens directs ou fichiers du dossier, ex : "bot.jpg").
// Fond d'écran (assombri automatiquement) et logo rond du bot.
window.PAIR_BG_IMAGE   = "https://i.ibb.co/Psnb21Cz/Le-Roi-sur-le-Tr-ne-d-Or-2-1.png";
window.PAIR_LOGO_IMAGE = "https://i.ibb.co/Psnb21Cz/Le-Roi-sur-le-Tr-ne-d-Or-2-1.png";

// Musiques jouées sur la page (démarrent au premier clic du visiteur).
// Une liste de liens directs mp3 (ex : hébergés sur https://catbox.moe) ou de
// fichiers du dossier (ex : "musique.mp3"). Plusieurs = playlist qui démarre
// au hasard puis enchaîne. Mets [] pour aucune musique.
window.PAIR_MUSIC = [
  "https://files.catbox.moe/lphfmk.mp3",
  "https://files.catbox.moe/8ceawn.mp3",
  "https://files.catbox.moe/jeajsx.mp3",
  "https://files.catbox.moe/3cao9d.mp3",
  "https://files.catbox.moe/hgzv37.mp3",
];
window.PAIR_MUSIC_VOLUME = 0.4; // de 0 (muet) à 1 (max)
