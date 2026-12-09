import sharp from 'sharp';
import fs from 'node:fs';
const root = process.argv[2];
const slugs = fs.readdirSync(root).filter((d) => !d.startsWith('_'));
const tones = ['#d9d9d5', '#cfcfca', '#c6c6c1', '#d3d3cf', '#bfbfba', '#cbcbc6', '#d6d6d2', '#c3c3be'];
const shots = [['cover', 3000, 2000], ['01', 3000, 2000], ['02', 2000, 2500], ['03', 2000, 2500], ['04', 3000, 2000]];
for (const [i, slug] of slugs.entries()) {
  const md = fs.readFileSync(`${root}/${slug}/index.md`, 'utf8');
  const title = (md.match(/^title_en: "(.+)"/m) || md.match(/^title_ar: "(.+)"/m))[1];
  for (const [name, w, h] of shots) {
    const bg = tones[(i + shots.findIndex((s) => s[0] === name)) % tones.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <rect width="100%" height="100%" fill="${bg}"/>
      <rect x="${w * 0.18}" y="${h * 0.2}" width="${w * 0.64}" height="${h * 0.6}" fill="none" stroke="#a9a9a4" stroke-width="3"/>
      <line x1="${w * 0.18}" y1="${h * 0.2}" x2="${w * 0.82}" y2="${h * 0.8}" stroke="#b4b4af" stroke-width="2"/>
      <line x1="${w * 0.82}" y1="${h * 0.2}" x2="${w * 0.18}" y2="${h * 0.8}" stroke="#b4b4af" stroke-width="2"/>
      <text x="50%" y="${h * 0.9}" text-anchor="middle" font-family="DejaVu Sans, Arial" font-size="${Math.round(w / 55)}" letter-spacing="6" fill="#777">PLACEHOLDER · ${title.toUpperCase()} · ${name.toUpperCase()}</text>
    </svg>`;
    await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(`${root}/${slug}/${name}.jpg`);
  }
}
console.log('done', slugs.length);
