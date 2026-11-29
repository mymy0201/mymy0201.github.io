const fs = require('node:fs');
const path = require('node:path');

const manifest = path.join(__dirname, 'projects.js');
const source = fs.readFileSync(manifest, 'utf8');
const match = /^(.*?window\.HAKO_PROJECTS\s*=\s*)(\[[\s\S]*\]);\s*$/s.exec(source);
if (!match) throw new Error('Expected a JSON array assigned to window.HAKO_PROJECTS.');

const [, prefix, data] = match;
const projects = JSON.parse(data);
for (const project of projects) {
  const directory = `img/${path.parse(project.page).name}/screenshots`;
  const entries = fs.readdirSync(path.join(__dirname, directory), { withFileTypes: true });
  const captions = new Map(project.screenshots.map(shot => [shot.src, shot.caption]));
  const images = entries.filter(entry => entry.isFile() && /\.(avif|gif|jpe?g|png|webp)$/i.test(entry.name));
  images.sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }));
  project.screenshots = images.map(({ name }, index) => {
    if (!/^[\w.-]+$/.test(name) || name.includes('..')) {
      throw new Error(`Rename ${directory}/${name} using letters, digits, hyphens or underscores.`);
    }
    const src = `${directory}/${name}`;
    return { src, caption: captions.get(src) ?? `Ảnh trong game ${index + 1}` };
  });
}

const updated = `${prefix}${JSON.stringify(projects, null, 2)};\n`;
if (updated !== source.replace(/\r\n/g, '\n')) fs.writeFileSync(manifest, updated);
console.log('Screenshot lists refreshed in projects.js.');
