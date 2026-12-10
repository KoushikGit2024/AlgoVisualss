import fs from 'fs';
import path from 'path';
import ALGODATA from '../src/Pages/algorithms/data/AlgoData';

const DOMAIN = 'https://algovisuals-na1c.onrender.com';

function extractVisualizerRoutes(): string[] {
  const routes: string[] = [];
  const platformDataPath = path.resolve(
    process.cwd(),
    'src/Pages/visualizer/data/PlatformData.tsx'
  );
  if (!fs.existsSync(platformDataPath)) return routes;

  const content = fs.readFileSync(platformDataPath, 'utf-8');
  const hrefRegex = /href:\s*["'](\/visualizer[^"']+)["']/g;
  let match: RegExpExecArray | null;
  while ((match = hrefRegex.exec(content)) !== null) {
    routes.push(match[1]);
  }
  return routes;
}

function generateSitemap(): string {
  const lastmod = new Date().toISOString().split('T')[0];

  const staticRoutes = ['/', '/algorithms', '/visualizer', '/editor'];
  const dynamicRoutes: string[] = [];

  ALGODATA.forEach((category: any) => {
    if (category.href) {
      dynamicRoutes.push(category.href);
    }
    if (category.items && Array.isArray(category.items)) {
      category.items.forEach((item: any) => {
        if (item.href) {
          dynamicRoutes.push(item.href);
        }
      });
    }
  });

  const visualizerRoutes = extractVisualizerRoutes();
  const allRoutes = Array.from(
    new Set([...staticRoutes, ...dynamicRoutes, ...visualizerRoutes])
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map((route) => {
    const priority =
      route === '/'
        ? '1.0'
        : staticRoutes.includes(route)
          ? '0.9'
          : route.split('/').filter(Boolean).length <= 2
            ? '0.8'
            : '0.7';
    return `  <url>
    <loc>${DOMAIN}${route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
}

function generateRobots(): string {
  return `User-agent: *
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml
`;
}

function writeSeoFiles(targetDir: string, sitemap: string, robots: string) {
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  fs.writeFileSync(path.join(targetDir, 'sitemap.xml'), sitemap, 'utf-8');
  fs.writeFileSync(path.join(targetDir, 'robots.txt'), robots, 'utf-8');
}

function main() {
  const sitemap = generateSitemap();
  const robots = generateRobots();

  const publicPath = path.resolve(process.cwd(), 'public');
  const distPath = path.resolve(process.cwd(), 'dist');

  writeSeoFiles(publicPath, sitemap, robots);
  if (fs.existsSync(distPath)) {
    writeSeoFiles(distPath, sitemap, robots);
  }

  const urlCount = (sitemap.match(/<url>/g) || []).length;
  console.log(`Generated sitemap.xml (${urlCount} URLs) and robots.txt successfully.`);
}

main();
