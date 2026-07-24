const fs = require('fs');
const path = require('path');

const DOMAIN = 'https://wavesfoundationandacademy.org';

const routes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/#about', priority: '0.8', changefreq: 'monthly' },
  { path: '/#programs', priority: '0.9', changefreq: 'weekly' },
  { path: '/#impact', priority: '0.8', changefreq: 'monthly' },
  { path: '/#students', priority: '0.8', changefreq: 'monthly' },
  { path: '/#farmers', priority: '0.8', changefreq: 'monthly' },
  { path: '/#gallery', priority: '0.6', changefreq: 'monthly' },
  { path: '/#volunteer', priority: '0.8', changefreq: 'monthly' },
  { path: '/#csr', priority: '0.7', changefreq: 'monthly' },
  { path: '/#news', priority: '0.8', changefreq: 'weekly' },
  { path: '/#faq', priority: '0.6', changefreq: 'monthly' },
];

function generateSitemap() {
  const currentDate = new Date().toISOString().split('T')[0];

  const xmlUrls = routes
    .map((route) => {
      const url = `${DOMAIN}${route.path}`;
      return `  <url>
    <loc>${url}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
    })
    .join('\n');

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlUrls}
</urlset>
`;

  const outputPath = path.join(__dirname, '..', 'public', 'sitemap.xml');
  fs.writeFileSync(outputPath, sitemapContent.trim() + '\n', 'utf-8');
  console.log(`[SEO] Sitemap successfully generated at: ${outputPath}`);
}

generateSitemap();
