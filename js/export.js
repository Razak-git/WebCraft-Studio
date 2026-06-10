/* ═══════════════════════════════════════════════════
   WEBCRAFT STUDIO — export.js
   Gestion de l'export : HTML autonome + ZIP
═══════════════════════════════════════════════════ */

'use strict';

/**
 * Extrait le CSS et le JS d'un document HTML généré
 * pour les séparer dans l'export ZIP.
 */
function extractAssets(htmlString) {
  const styleMatch = htmlString.match(/<style>([\s\S]*?)<\/style>/);
  const scriptMatch = htmlString.match(/<script>([\s\S]*?)<\/script>/);
  const css = styleMatch ? styleMatch[1].trim() : '';
  const js  = scriptMatch ? scriptMatch[1].trim() : '';
  return { css, js };
}

/**
 * Génère le HTML externe (sans <style> inline ni <script> inline)
 * pour l'export ZIP. Référence les fichiers séparés.
 */
function buildExternalHtml(htmlString, companyName) {
  let result = htmlString;

  // Remplacer le bloc <style>…</style> par un lien externe
  result = result.replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="style.css"/>');

  // Remplacer le bloc <script>…</script> par une référence externe
  result = result.replace(/<script>[\s\S]*?<\/script>/, '<script src="script.js"></script>');

  return result;
}

/**
 * Télécharge un fichier en déclenchant un clic sur un lien invisible.
 */
function downloadFile(filename, content, mimeType = 'text/html') {
  const blob = new Blob([content], { type: mimeType + ';charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/**
 * Export HTML simple — fichier unique autonome
 * CSS et JS sont embarqués dans le HTML.
 */
function exportHTML(htmlString, companyName) {
  const slug = companyName
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  downloadFile(`${slug || 'mon-site'}.html`, htmlString, 'text/html');
}

/**
 * Export ZIP — pack complet avec fichiers séparés
 * Requiert JSZip (chargé via CDN dans index.html).
 */
async function exportZIP(htmlString, companyName) {
  if (typeof JSZip === 'undefined') {
    throw new Error('JSZip non disponible. Vérifiez votre connexion internet.');
  }

  const slug = companyName
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'mon-site';

  const { css, js } = extractAssets(htmlString);
  const cleanHtml   = buildExternalHtml(htmlString, companyName);

  const zip = new JSZip();
  const folder = zip.folder(slug);

  // Fichiers principaux
  folder.file('index.html', cleanHtml);
  folder.file('style.css',  css);
  folder.file('script.js',  js);

  // README
  folder.file('README.md', generateReadme(companyName, slug));

  // Génération et téléchargement
  const blob = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 }
  });

  const url = URL.createObjectURL(blob);
  const a   = document.createElement('a');
  a.href     = url;
  a.download = `${slug}.zip`;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/**
 * Génère un README.md pour le projet exporté
 */
function generateReadme(companyName, slug) {
  return `# ${companyName}

> Site généré avec **WebCraft Studio**

## Structure du projet

\`\`\`
${slug}/
├── index.html    # Page principale
├── style.css     # Styles CSS
├── script.js     # JavaScript
└── README.md     # Ce fichier
\`\`\`

## Hébergement

### GitHub Pages (gratuit)
1. Créez un dépôt GitHub
2. Uploadez les fichiers
3. Activez GitHub Pages dans Settings > Pages

### Netlify (gratuit)
1. Rendez-vous sur [netlify.com](https://netlify.com)
2. Glissez-déposez le dossier sur l'interface
3. Votre site est en ligne en 30 secondes !

### Vercel (gratuit)
\`\`\`bash
npm i -g vercel
vercel deploy
\`\`\`

---

Créé avec ❤️ par [WebCraft Studio](https://github.com/webcraft-studio)  
Date de génération : ${new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
`;
}

// Export des fonctions (utilisées par app.js)
window.ExportManager = { exportHTML, exportZIP };
