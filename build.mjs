import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

await mkdir('dist', { recursive: true });
await Promise.all(['styles.css', 'questions.js', 'flight-rules.js', 'game.js', 'hero.jpg', 'admin.html', 'admin.js']
  .map((name) => copyFile(name, `dist/${name}`)));
const html = await readFile('index.html', 'utf8');
await writeFile('dist/index.html', html.replace('name="capillion-standings" content=""',
  'name="capillion-standings" content="/.netlify/functions/standings"'));
