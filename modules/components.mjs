import { art, assetUrl, levels, stations } from './catalog.mjs';

const paths = {
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  back: '<path d="M19 12H5m6 6-6-6 6-6"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  leaf: '<path d="M20 4C9 3 4 8 4 14c0 3 2 5 5 5 7 0 11-5 11-15ZM3 21l11-11"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15"/>',
  spark: '<path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Zm7 13 1 2.5 2.5 1L20 20l-1 2.5-1-2.5-2.5-1 2.5-1.5 1-2.5Z"/>',
  bag: '<rect x="5" y="6" width="14" height="15" rx="3"/><path d="M9 6V4a3 3 0 0 1 6 0v2m-6 7h6m-6 4h6"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-1a7 7 0 0 1 14 0v1"/>',
  lock: '<rect x="5.5" y="10" width="13" height="10" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v2"/>',
  unlock: '<rect x="5.5" y="10" width="13" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 7-2.6m-3 9.6v2"/>',
  check: '<path d="m4.5 12 5 5 10-10"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  book: '<path d="M4 19V5a2 2 0 0 1 2-2h13v17H7a3 3 0 0 1 0-6h12M8 7h7m-7 4h5"/>',
  qr: '<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h3v3h-3zm0 6h3m3-6v3m0 3h1"/><path d="M6.5 6.5h0m11 0h0m-11 11h0" stroke-width="2.5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 1 1 3.1 2.8c-.9.3-.9 1.3-.9 1.9m0 3.1h.1"/>',
  pin: '<path d="M19 9c0 4-7 11-7 11S5 13 5 9a7 7 0 1 1 14 0Z"/><circle cx="12" cy="9" r="2.3"/>',
  bookmark: '<path d="M6 4h12v16l-6-4-6 4V4Z"/>',
  zoom: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5m-9.5-12v5M8 10.5h5"/>',
  camera: '<path d="M4 7h4l2-3h4l2 3h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3.5"/>',
  upload: '<path d="M12 16V4m-4 4 4-4 4 4M4 16v4h16v-4"/>',
  download: '<path d="M12 4v12m-4-4 4 4 4-4M4 17v3h16v-3"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M15 5V4H4v11h1"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-1.5 5M20 5v6h-6"/>',
  warning: '<path d="M12 3 2.5 20h19L12 3Zm0 6v4m0 3h.01"/>',
  cup: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h1a2.5 2.5 0 0 1 0 5h-1M7 3l1 3m4-3 1 3M3 21h17"/>',
  shield: '<path d="m12 3 7 3v5c0 5-3.4 8.2-7 10-3.6-1.8-7-5-7-10V6l7-3Zm-3 9 2 2 4-4"/>',
  more: '<path d="M5 12h.01m7 0h.01m7 0h.01" stroke-width="3"/>',
  lab: '<path d="M9 3h6m-5 0v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 15h10"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  pause: '<path d="M9 5v14m6-14v14"/>',
};

export const escape = (value = '') => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
export const icon = (name, size = 20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths[name] || ''}</svg>`;
export const img = (id, alt = '', css = '', eager = false) => `<img class="${css}" src="${art(id)}" alt="${escape(alt)}" ${eager ? 'fetchpriority="high" decoding="sync"' : 'loading="lazy" decoding="async"'}>`;
export const brand = (href) => `<a class="brand" href="${href}" data-link><img width="42" height="42" src="${assetUrl('trail-mark.svg')}" alt=""><span><strong lang="zh-CN">循经识本草</strong><small lang="en">THE HERBAL TRAIL</small></span></a>`;
export const stamp = (text = '本草') => `<span aria-hidden="true" class="stamp" lang="zh-CN">${escape(text)}</span>`;
export const figure = (asset, className = 'qico-mark') => asset ? `<img class="${className}" src="${escape(asset)}" alt="岐小草 · Qico">` : '';
export const qicoMark = (asset) => figure(asset) || `<span class="qico-symbol">${icon('spark', 22)}</span>`;

export const date = (value, language, time = false) => value ? new Intl.DateTimeFormat(language === 'zh' ? 'zh-CN' : 'en-GB', {
  timeZone: 'Asia/Shanghai',
  ...(time ? { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' } : { year: 'numeric', month: 'short', day: 'numeric' }),
}).format(new Date(value)) : '';

export function action(label, command, { variant = 'primary', lead, end, attrs = '', id = '' } = {}) {
  return `<button type="button" class="button ${variant}" data-action="${command}" ${id ? `id="${id}"` : ''} ${attrs}>${lead ? icon(lead, 18) : ''}<span>${escape(label)}</span>${end ? icon(end, 18) : ''}</button>`;
}
export function link(label, href, { variant = 'primary', lead, end } = {}) {
  return `<a class="button ${variant}" href="${href}" data-link>${lead ? icon(lead, 18) : ''}<span>${escape(label)}</span>${end ? icon(end, 18) : ''}</a>`;
}
export function submit(label, end = 'arrow', attrs = '') {
  return `<button class="button primary" type="submit" ${attrs}><span>${escape(label)}</span>${icon(end, 18)}</button>`;
}

export function sectionTitle(title, kicker = '', description = '') {
  return `<header class="section-title">${kicker ? `<p class="eyebrow">${escape(kicker)}</p>` : ''}<h2>${escape(title)}</h2>${description ? `<p>${escape(description)}</p>` : ''}</header>`;
}
export function title(titleText, kicker = '', description = '') {
  return `<header class="page-title">${kicker ? `<p class="eyebrow">${escape(kicker)}</p>` : ''}<h1 id="page-title" tabindex="-1">${escape(titleText)}</h1>${description ? `<p>${escape(description)}</p>` : ''}</header>`;
}
export function info(text, kind = 'note', symbol = 'help') {
  return `<p class="callout ${kind}">${icon(symbol, 19)}<span>${escape(text)}</span></p>`;
}
export const progressBar = (level, label) => `<div class="progress-track" role="progressbar" aria-label="${escape(label)}" aria-valuemin="0" aria-valuemax="4" aria-valuenow="${Math.min(level, 4)}" aria-valuetext="${Math.min(level, 4)}/4">${stations.map((_, i) => `<i class="${i < level ? 'filled' : ''}"></i>`).join('')}</div>`;
export const levelPill = (level, l) => `<span class="level-pill"><b>LV.${level}</b><span>${escape(l(levels[level]))}</span></span>`;

export function status(kind, t) {
  return ({
    locked: ['lock', t('未解锁', 'Locked')],
    unstarted: ['compass', t('未开始', 'Not started')],
    in_progress: ['compass', t('进行中', 'In progress')],
    digital_done: ['check', t('数字任务已完成', 'Digital tasks done')],
    pending: ['clock', t('等待工作人员确认', 'Awaiting staff')],
    returned: ['refresh', t('审核退回', 'Revision requested')],
    expired: ['clock', t('确认码已过期', 'Code expired')],
    completed: ['check', t('已完成', 'Completed')],
    preview: ['unlock', t('测试预览', 'Test preview')],
  })[kind];
}

export function badge(kind, t) {
  const [symbol, text] = status(kind, t);
  return `<span class="status status-${kind}">${icon(symbol, 14)}${escape(text)}</span>`;
}

export function stateOf(ctx, station) {
  const index = stations.indexOf(station);
  const progress = ctx.data.progress[station.id];
  if (progress?.status === 'pending' && progress.review.status === 'expired') return 'expired';
  if (progress) return progress.status;
  if (ctx.growth.level(ctx.data) >= index) return 'unstarted';
  return ctx.data.debug.accessAll ? 'preview' : 'locked';
}

export function stationList(ctx, compact = false) {
  const { t, l, to } = ctx;
  return `<ol class="station-list ${compact ? 'compact' : ''}">${stations.map((station, i) => {
    const state = stateOf(ctx, station);
    const current = !['locked', 'preview', 'completed'].includes(state);
    return `<li class="trail-step ${state === 'completed' ? 'finished' : ''} ${current ? 'current' : ''}">
      <span aria-hidden="true" class="step-number">${state === 'completed' ? icon('check', 18) : '0' + (i + 1)}</span>
      <a class="station-row" href="${to('stations/' + station.id)}" data-link>
        ${img(station.image, '', 'station-thumb')}
        <span class="station-row-copy"><strong>${escape(l(station.name))}</strong><span>${escape(l(station.theme))}</span></span>
        ${badge(state, t)}
        ${icon('chevron', 17)}
      </a></li>`;
  }).join('')}</ol>`;
}

export function cardStrip(ctx, clickable = true) {
  const { data, l, t } = ctx;
  return `<div class="material-strip">${stations.map((station, i) => {
    const earned = ctx.cards.earned(data, station.id);
    const body = `<div class="material-picture tone-${station.tone}">${img(station.image)}<span>${earned ? icon('check', 15) : icon('lock', 15)}</span></div>
      <span class="material-name">${escape(l(station.name))}</span><small>${earned ? t('已收藏', 'Collected') : t('待解锁', 'To collect')}</small>`;
    return earned && clickable ? `<button class="material-card earned" data-action="material" data-id="${station.id}" id="material-${station.id}">${body}</button>`
      : `<div class="material-card ${earned ? 'earned' : 'locked'}" aria-label="${escape(l(station.card))} ${earned ? t('已收藏', 'Collected') : t('待解锁', 'To collect')}">${body}</div>`;
  }).join('')}</div>`;
}

export const errorMessage = (code, t) => ({
  ACTIVITY_MISSING: t('找不到这个活动批次。请检查活动链接。', 'This event could not be found. Check the event link.'),
  NICKNAME: t('请输入 1 至 24 个字符的昵称。', 'Enter a nickname of 1–24 characters.'),
  STATION_LOCKED: t('上一站通过确认后，本任务才开放。', 'This task opens once staff clear the previous station.'),
  WORKSHOP_LOCKED: t('集齐四张素材卡即可启动创作。', 'Collect all four material cards to start creating.'),
  OBSERVATION: t('请具体描述你观察到的特征，填写 8 至 700 个字符。', 'Describe what you saw in 8–700 characters.'),
  DIGITAL_REQUIRED: t('请先通过数字互动。', 'Check your digital tasks first.'),
  SESSION_CHANGED: t('当前游客会话已更新。请刷新后继续。', 'Your visitor session changed. Refresh to continue.'),
  SESSION_REQUIRED: t('游客会话已过期。请返回活动入口。', 'Your visit has expired. Return to the event entrance.'),
  AI_UNCONFIGURED: t('活动尚未连接 AI 创作服务。请联系工作人员。', 'The event has yet to connect the workshop AI service. Ask event staff for help.'),
  AI_FAILED: t('暂时无法生成方案。偏好已保留，请重试。', 'The service could not generate a plan. Your selections are still here. Try again.'),
  PREFERENCES: t('请为每组选一项偏好。', 'Choose one option in each group.'),
  AI_MESSAGE: t('请填写一条简短的问题。', 'Enter a short question.'),
  STALE_PLAN: t('方案已更新，已载入最新版本。请重试。', 'The plan changed. The latest version is loaded. Try again.'),
  STALE_VISIT: t('活动记录刚刚更新。请重新操作。', 'The visit was updated. Try the action again.'),
  STORAGE_UNAVAILABLE: t('浏览器暂时无法保存进度。请用系统浏览器打开，并允许网站存储后重试。', 'Progress cannot be saved in this browser. Open the link in your usual browser and allow site storage.'),
  PLAN_REQUIRED: t('请先生成并确认制作方案。', 'Generate and confirm a plan first.'),
  WORK_NAME: t('请输入 1 至 64 个字符的作品名称。', 'Enter a title of 1–64 characters.'),
  WORK_IDEA: t('请填写 8 至 560 个字符的创作理念。', 'Enter a maker statement of 8–560 characters.'),
  PHOTO_REQUIRED: t('请上传 1 至 3 张本次作品照片。', 'Upload 1–3 photos of your work.'),
  PHOTO_TYPE: t('无法读取图片。请选择清晰的 JPG、PNG 或 WebP 文件。', 'This photo could not be read. Choose a JPG, PNG or WebP image.'),
  PHOTO_LIMIT: t('最多上传 3 张作品照片。', 'You can upload up to three photos.'),
  TOO_LARGE: t('文件过大。请选择较小的图片。', 'That file is too large. Choose a smaller image.'),
  PHYSICAL_REQUIRED: t('请完成制作步骤并确认作品已在线下完成。', 'Check off the making steps and confirm you made the physical work.'),
  DEBUG_DENIED: t('测试身份验证失败或权限已过期。', 'Tester verification failed or access expired.'),
  REVIEW_REASON: t('请填写退回原因。', 'Enter a reason for returning the observation.'),
  REVIEW_INACTIVE: t('该确认码已处理或已过期。请查看最新状态。', 'That code has been used or expired. Check the current status.'),
  RATE_LIMIT: t('操作过于频繁。请稍等后重试。', 'Too many requests. Wait a moment and try again.'),
  NOT_FOUND: t('找不到请求的内容。', 'The requested content could not be found.'),
  WORK_SUBMITTED: t('作品已提交，可在作品卡查看。', 'Your work is already submitted. Open its certificate.'),
})[code] || t('暂时无法连接，请检查网络并重试。', 'The request could not be completed. Check your connection and try again.');

export function shell(ctx, body) {
  const { data, t, language, page, to, tester, pagesDemo } = ctx;
  const nav = [
    ['', 'compass', t('首页', 'Home'), ['home']],
    ['explore', 'map', t('本草探索', 'Explore'), ['explore', 'station']],
    ['workshop', 'spark', t('创意工坊', 'Workshop'), ['workshop', 'assistant', 'plan', 'make', 'submit']],
    ['backpack', 'bag', t('数字背包', 'Backpack'), ['backpack']],
    ['me', 'user', t('我的', 'My visit'), ['me', 'certificate', 'regions', 'souvenirs']],
  ];
  const navLinks = () => nav.map(([route, image, label, pages]) => `<a href="${to(route)}" data-link ${pages.includes(page) ? 'aria-current="page"' : ''}>${icon(image, 20)}<span>${escape(label)}</span></a>`).join('');
  const showNavigation = Boolean(data?.visitor?.storyRead);
  return `<a class="skip-link" href="#content">${t('跳到主要内容', 'Skip to content')}</a>
    <header class="site-header"><div class="site-header-inner wrap">
      ${brand(to())}
      ${showNavigation ? `<nav class="desktop-nav" aria-label="${t('主要导航', 'Main navigation')}">${navLinks()}</nav>` : ''}
      <div class="site-actions">
        ${data?.debug.authorized ? `<button class="test-switch ${data.debug.active ? 'enabled' : ''}" type="button" role="switch" aria-checked="${data.debug.active}" data-action="toggle-debug" id="debug-switch">${icon('lab', 16)}<span>${t('调试模式', 'Test mode')}</span></button>`
          : data?.debug.eligible && data.visitor && tester ? action(t('验证测试身份', 'Tester sign-in'), 'debug-auth', { variant: 'subtle', lead: 'lab' }) : ''}
        <div class="language" role="group" aria-label="${t('显示语言', 'Display language')}">
          <button type="button" lang="zh-CN" aria-pressed="${language === 'zh'}" data-action="language" data-id="zh" id="lang-zh">中</button>
          <button type="button" lang="en" aria-pressed="${language === 'en'}" data-action="language" data-id="en" id="lang-en">EN</button>
        </div>
      </div>
    </div></header>
    ${pagesDemo ? `<div class="pages-demo-strip"><p class="wrap">${t('网页演示 · 现场审核和创作助手使用模拟数据。进度和照片保存在当前浏览器。', 'Web demo · Staff review and creative suggestions are simulated. Progress and photos are saved in this browser.')}</p></div>` : ''}
    ${data?.debug.active ? debugBar(ctx) : ''}
    <main id="content" class="${showNavigation ? 'with-nav' : ''}">${body}</main>
    ${data?.visitor ? `<button class="guide-floater ${showNavigation ? '' : 'guide-low'}" data-action="guide" id="guide-open" aria-label="${t('打开岐小草助手', 'Open Qico guide')}">${qicoMark(data.qicoAsset)}<span>${t('问岐小草', 'Ask Qico')}</span></button>` : ''}
    ${showNavigation ? `<nav class="bottom-nav" aria-label="${t('主要导航', 'Main navigation')}">${navLinks()}</nav>` : ''}
  `;
}

function debugBar({ t, data }) {
  return `<div class="debug-bar"><div class="wrap debug-inner"><div><b>${t('隔离测试会话', 'Isolated test visit')}</b><small>${t('测试记录已标记', 'Records marked is_test')}</small></div>
    ${action(data.debug.accessAll ? t('关闭访问预览', 'Close access preview') : t('一键解锁全部', 'Preview all stops'), 'debug-unlock', { variant: 'outline', lead: 'unlock', id: 'debug-unlock' })}
    ${action(t('测试工具', 'Test controls'), 'debug-panel', { variant: 'outline', lead: 'lab', id: 'debug-panel' })}
  </div></div>`;
}
