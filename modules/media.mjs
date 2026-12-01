import { assetUrl, routes, stations } from './catalog.mjs';
import { date } from './components.mjs';

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('PHOTO_TYPE'));
    image.src = url;
  });
}

const encode = (canvas, mime, quality) => new Promise((resolve, reject) => canvas.toBlob(
  (blob) => blob ? resolve(blob) : reject(new Error('PHOTO_TYPE')), mime, quality,
));

export async function normalizePhoto(file) {
  if (file.size > 24 * 1024 * 1024) throw new Error('TOO_LARGE');
  if (file.type === 'image/svg+xml' || /\.svgz?$/i.test(file.name)) throw new Error('PHOTO_TYPE');
  const url = URL.createObjectURL(file);
  try {
    const image = await loadImage(url);
    const scale = Math.min(1, 1800 / Math.max(image.naturalWidth, image.naturalHeight));
    if (!scale || image.naturalWidth * image.naturalHeight > 50_000_000) throw new Error('TOO_LARGE');
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fbf8ee';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return await encode(canvas, 'image/jpeg', 0.87);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function crop(ctx, image, x, y, width, height) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const w = width / scale, h = height / scale;
  ctx.drawImage(image, (image.naturalWidth - w) / 2, (image.naturalHeight - h) / 2, w, h, x, y, width, height);
}

function lines(ctx, value, width) {
  const out = [];
  const items = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(undefined, { granularity: 'word' }).segment(value)
    : (value.match(/[\p{Script=Han}]|[^\s\p{Script=Han}]+|\s/gu) || []).map((segment) => ({ segment }));
  let current = '';
  for (const { segment } of items) {
    if (/\n/.test(segment)) { out.push(current.trimEnd()); current = ''; continue; }
    if (ctx.measureText(current + segment).width <= width) { current += segment; continue; }
    if (current.trim()) out.push(current.trimEnd());
    current = '';
    for (const char of segment.trimStart()) {
      if (ctx.measureText(current + char).width > width) { out.push(current); current = ''; }
      current += char;
    }
  }
  if (current.trim()) out.push(current.trimEnd());
  return out;
}

export async function cardImage(work, qicoAsset) {
  const [images, trail, qico] = await Promise.all([
    Promise.all(work.photos.map((photo) => loadImage(photo.url))),
    loadImage(assetUrl('trail-mark.svg')),
    qicoAsset ? loadImage(qicoAsset) : null,
  ]);
  const canvas = document.createElement('canvas');
  const width = 1080;
  const margin = 75;
  const inner = width - 2 * margin;
  canvas.width = width;
  const ctx = canvas.getContext('2d');
  const ink = '#1d392e', muted = '#526459', accent = '#8b3d31';
  const heading = '"Songti SC", SimSun, Georgia, serif';
  const sans = '"PingFang SC", "Microsoft YaHei", Arial, sans-serif';
  let y = 142;
  const stack = [];
  function write(text, size, { family = sans, weight = 400, color = ink, line = 1.4, gap = 15 } = {}) {
    const font = `${weight} ${size}px ${family}`;
    ctx.font = font;
    stack.push({ rows: lines(ctx, text, inner), font, color, lineHeight: Math.ceil(size * line), y });
    const last = stack.at(-1);
    y += last.rows.length * last.lineHeight + gap;
  }
  write('THE HERBAL TRAIL  ·  循经识本草', 24, { weight: 700, gap: 10 });
  write(`${work.serial}${work.is_test ? '  ·  演示记录 / DEMO RECORD' : ''}`, 21, { color: accent, gap: 28 });
  const mainPhotoY = y;
  y += 550 + 26;
  const otherPhotoY = y;
  if (images.length > 1) y += 246;
  const route = routes.find(({ id }) => id === work.routeId);
  write(`${route.name.zh}  /  ${route.name.en}`, 24, { color: accent, weight: 700, gap: 15 });
  write(work.name, 58, { family: heading, weight: 600, line: 1.16, gap: 9 });
  if (work.translation) write(work.translation.name, 30, { family: heading, color: muted });
  write(`${work.nickname}  ·  ${date(work.submittedAt, 'en')}  ·  LV.5`, 29, { color: muted, gap: 35 });
  write('作品介绍', 29, { weight: 700, gap: 7 });
  write(work.summary.zh, 26, { gap: 26 });
  write('ABOUT THE WORK', 26, { weight: 700, gap: 7 });
  write(work.summary.en, 26, { gap: 26 });
  write('创作理念  /  MAKER STATEMENT', 27, { weight: 700, gap: 9 });
  write(work.idea, 25, { gap: 14 });
  if (work.translation) write(work.translation.idea, 25, { color: muted, gap: 18 });
  y += 18;
  write('四站素材记录  /  FOUR-STATION MATERIAL RECORD', 26, { weight: 700, gap: 18 });
  for (const { station, text } of work.integrations) {
    const name = stations.find(({ id }) => id === station).name;
    write(`${name.zh}  /  ${name.en}`, 25, { weight: 700, gap: 3 });
    write(text.zh, 23, { gap: 2 });
    write(text.en, 23, { color: muted, gap: 16 });
  }
  y += 27;
  write('LV.5 本草共创大师  ·  Herbal Co-creation Master', 26, { weight: 700, gap: 6 });
  write('岐小草  /  Qico', 24, { color: muted, gap: 16 });
  canvas.height = y + 82;
  const paper = ctx.createLinearGradient(0, 0, 0, canvas.height);
  paper.addColorStop(0, '#faf4e3');
  paper.addColorStop(1, '#f3ead4');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, width, canvas.height);
  ctx.strokeStyle = '#90784d';
  ctx.lineWidth = 2;
  ctx.strokeRect(27, 27, width - 54, canvas.height - 54);
  ctx.strokeStyle = '#c5b088';
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 40, width - 80, canvas.height - 80);
  ctx.drawImage(trail, margin, 63, 65, 65);
  if (qico) {
    const scale = Math.min(118 / qico.naturalWidth, 118 / qico.naturalHeight);
    ctx.drawImage(qico, width - margin - qico.naturalWidth * scale, 57, qico.naturalWidth * scale, qico.naturalHeight * scale);
  }
  crop(ctx, images[0], margin, mainPhotoY, inner, 550);
  if (images.length > 1) {
    const thumbWidth = images.length === 2 ? inner : (inner - 16) / 2;
    images.slice(1).forEach((image, index) => crop(ctx, image, margin + index * (thumbWidth + 16), otherPhotoY, thumbWidth, 218));
  }
  ctx.textBaseline = 'top';
  for (const item of stack) {
    ctx.font = item.font;
    ctx.fillStyle = item.color;
    item.rows.forEach((row, i) => ctx.fillText(row, margin, item.y + item.lineHeight * i));
  }
  return encode(canvas, 'image/png');
}

export function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
