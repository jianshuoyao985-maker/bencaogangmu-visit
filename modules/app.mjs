import { routes, stations } from './catalog.mjs';
import { action, date, errorMessage, escape as e, figure, icon, img, info, link, qicoMark, shell, stateOf, submit, title } from './components.mjs';
import { backpack, home, nextChina, profile, souvenirs, story, welcome } from './pages.mjs';
import { stationPage } from './station-page.mjs';
import { assistantPage, certificate, confirmedPlan, making, submission, workshop } from './workshop-pages.mjs';
import { services } from './services.mjs';
import { cardImage, downloadBlob, normalizePhoto } from './media.mjs';
import { drawQr } from './qr.mjs';

const app = document.querySelector('#app');
const notice = document.querySelector('#notice');
const modal = document.querySelector('#overlay');
const pagesDemo = document.documentElement.hasAttribute('data-pages-demo');
const entry = new URL('../', import.meta.url);
const activityId = pagesDemo ? 'DEMO-001' : location.pathname.split('/')[2];
const rootPath = `/experience/${activityId}`;
const search = () => new URLSearchParams(location.search);
const tester = !pagesDemo && search().get('test') === '1';
const to = pagesDemo
  ? (path = '') => entry.pathname + (path ? '?view=' + encodeURIComponent(path) : '')
  : (path = '') => `${rootPath}${path ? '/' + path : ''}${tester ? '?test=1' : ''}`;
const languageKey = pagesDemo ? entry.pathname + 'qico-language' : 'qico-language';
let language = navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en';
try { language = localStorage.getItem(languageKey) || language; } catch { /* Language still works for the current visit. */ }
if (!['zh', 'en'].includes(language)) language = 'en';
const t = (zh, en) => language === 'zh' ? zh : en;
const l = (copy) => copy[language];
let data;
let unavailable;
let busy = false;
let mutation = 0;
let notificationTimer;
let formTimer;
let ui = {};
let pageKey;
let dialogType;
const send = pagesDemo ? async (path, options) => {
  const { demoRequest } = await import('./pages-demo.mjs');
  return demoRequest(path, options);
} : undefined;
const api = services(activityId, () => data?.visitor?.id, send);
const drafts = new Map();
const draftWrites = new Map();

function currentPage() {
  const routePath = pagesDemo ? search().get('view') || '' : location.pathname.slice(rootPath.length);
  const segments = routePath.split('/').filter(Boolean);
  if (!data) return { page: unavailable ? 'unavailable' : 'loading' };
  if (!data.visitor) return { page: 'welcome' };
  if (!data.visitor.storyRead) return { page: 'story' };
  if (!segments.length || segments[0] === 'story') return { page: 'home' };
  const [page, id, step] = segments;
  if (page === 'stations' && segments.length === 2) {
    const station = stations.find((item) => item.id === id);
    if (station) return { page: 'station', station };
  }
  if (page === 'workshop') {
    if (segments.length === 1) return { page };
    const route = routes.find((item) => item.id === id);
    if (route && segments.length <= 3) {
      if (data.level < 4 && !data.debug.accessAll) return { page: 'workshop' };
      if (data.certificate) return { page: 'certificate' };
      const project = data.projects[id];
      if (!step || step === 'assistant') return { page: 'assistant', route };
      if (['plan', 'make', 'submit'].includes(step)) {
        if (!project?.confirmed) return { page: 'assistant', route };
        if (step === 'submit' && project.checked.length < project.confirmed.steps.length) return { page: 'make', route };
        return { page: step, route };
      }
    }
  }
  if (segments.length === 1 && ['explore', 'backpack', 'me', 'regions', 'souvenirs', 'certificate'].includes(page)) return { page };
  return { page: 'missing' };
}

function context() {
  const routeState = currentPage();
  const { page, station, route } = routeState;
  const key = [data?.visitor?.id, page, station?.id, route?.id].join('/');
  if (key !== pageKey) {
    clearTimeout(formTimer);
    const draftKey = station && `${data.visitor.id}/${station.id}`;
    const stored = station && api.station.progress(data, station.id);
    const pending = drafts.get(draftKey);
    ui = station ? { answers: structuredClone(pending?.answers || stored.answers), observation: stored.observation } : {};
    pageKey = key;
  }
  return { ...routeState, data, language, t, l, to, tester, pagesDemo, ui, cards: api.cards, growth: api.growth };
}

function empty(ctx) {
  const { page } = ctx;
  if (page === 'loading') return `<div class="wrap interior local-width"><section class="surface empty-view" aria-live="polite">
    <span class="loading-indicator"></span>${title(t('读取活动信息', 'Loading the event'))}</section></div>`;
  return `<div class="wrap interior local-width"><section class="surface empty-view">${icon(page === 'unavailable' ? 'warning' : 'map', 28)}
    ${title(page === 'unavailable' ? t('活动暂未打开', 'Event unavailable') : t('这条小路找不到了', 'This path is missing'))}
    ${info(errorMessage(unavailable || 'NOT_FOUND', t))}
    ${page === 'unavailable' ? action(t('重新连接', 'Try again'), 'refresh', { lead: 'refresh' }) : link(t('返回首页', 'Back home'), to(), { lead: 'back' })}
    </section></div>`;
}

function paint(focusId) {
  const ctx = context();
  const id = focusId === false ? null : focusId || document.activeElement?.id;
  const view = {
    welcome, story, home, explore: (value) => home(value, true), station: (value) => stationPage(value, value.station),
    backpack, workshop, assistant: (value) => assistantPage(value, value.route), plan: (value) => confirmedPlan(value, value.route),
    make: (value) => making(value, value.route), submit: (value) => submission(value, value.route),
    certificate, me: profile, regions: nextChina, souvenirs,
  }[ctx.page] || empty;
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  app.innerHTML = shell(ctx, view(ctx));
  if (id && !modal.open) document.getElementById(id)?.focus({ preventScroll: true });
}

function rememberLanguage(value) {
  language = value;
  try { localStorage.setItem(languageKey, value); } catch { /* Session language remains available. */ }
}

function accept(next) {
  if (!next?.activity) return;
  data = next;
  unavailable = null;
  if (data.visitor) rememberLanguage(data.visitor.language);
}

function jump(id) {
  const target = document.getElementById(id);
  if (!target) return;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });
}

function navigate(href, replace = false) {
  const { station } = currentPage();
  if (station && data?.visitor) flushDraft(`${data.visitor.id}/${station.id}`);
  if (modal.open) modal.close();
  const next = new URL(href, location.href);
  if (next.pathname + next.search !== location.pathname + location.search) {
    history[replace ? 'replaceState' : 'pushState']({}, '', next);
  }
  paint('page-title');
  window.scrollTo({ top: 0 });
}

function notify(text, kind = 'success') {
  clearTimeout(notificationTimer);
  const feedback = modal.open ? modal.querySelector('#dialog-feedback') : null;
  notice.hidden = Boolean(feedback);
  const target = feedback || notice;
  target.hidden = false;
  target.classList.toggle(feedback ? 'alert' : 'error', kind === 'error');
  if (feedback) target.classList.toggle('success', kind !== 'error');
  target.textContent = text;
  notificationTimer = setTimeout(() => { target.hidden = true; }, kind === 'error' ? 7400 : 3800);
}

function setBusy(enabled, trigger) {
  busy = enabled;
  app.toggleAttribute('data-busy', enabled);
  for (const control of document.querySelectorAll('button, input[data-step]')) {
    if (enabled && !control.disabled && control.dataset.action !== 'close-dialog') {
      control.dataset.waiting = 'true';
      control.disabled = true;
    } else if (!enabled && control.dataset.waiting) {
      delete control.dataset.waiting;
      control.disabled = false;
    }
  }
  if (trigger?.nodeName === 'BUTTON') {
    trigger.classList.toggle('working', enabled);
    trigger.setAttribute('aria-busy', String(enabled));
  }
}

async function run(request, { done, trigger, redraw = true, message } = {}) {
  if (busy) return;
  mutation++;
  const focus = trigger?.id || document.activeElement?.id;
  setBusy(true, trigger);
  let result;
  try {
    result = await request();
    accept(result);
  } catch (error) {
    const code = error.code || error.message;
    if (['SESSION_CHANGED', 'SESSION_REQUIRED', 'STALE_PLAN', 'STALE_VISIT'].includes(code)) {
      try { accept(await api.activity.snapshot()); } catch { /* Keep the last page available. */ }
    }
    setBusy(false, trigger);
    if (redraw) paint(focus);
    notify(errorMessage(code, t), 'error');
    return;
  }
  setBusy(false, trigger);
  if (redraw) paint(focus);
  done?.(result);
  if (message) notify(typeof message === 'function' ? message() : message);
}

async function refresh(initial = false, trigger) {
  if (busy) return;
  if (!initial && data) {
    return run(api.activity.snapshot, { trigger, message: () => t('已更新活动状态', 'Event status refreshed') });
  }
  const version = mutation;
  try {
    const next = await api.activity.snapshot();
    if (version !== mutation) return;
    accept(next);
    paint(initial ? false : undefined);
    if (location.hash) jump(location.hash.slice(1));
  } catch (error) {
    unavailable = error.code || 'SERVER';
    paint();
  }
}

async function poll() {
  if (!data?.visitor || busy || document.hidden) return;
  const version = mutation;
  try {
    const next = await api.activity.snapshot();
    if (version !== mutation || busy) return;
    const before = data;
    if (JSON.stringify(before) === JSON.stringify(next)) return;
    accept(next);
    paint();
    if (next.visitor?.id === before.visitor.id && next.level > before.level && next.level <= 4) {
      notify(t(`审核已通过 · 收到新素材卡 · LV.${next.level}`, `Confirmed · new material card · LV.${next.level}`));
    }
  } catch {
    // A later poll can recover from a brief loss of signal.
  }
}

function openDialog(type, heading, body) {
  dialogType = type;
  modal.setAttribute('aria-labelledby', 'dialog-title');
  modal.innerHTML = `<div class="dialog-inner"><div class="dialog-header"><h2 id="dialog-title">${e(heading)}</h2>
    <button type="button" class="icon-button" aria-label="${t('关闭', 'Close')}" data-action="close-dialog">${icon('close', 21)}</button></div>
    <p id="dialog-feedback" class="callout success" role="status" hidden></p>${body}</div>`;
  if (!modal.open) modal.showModal();
}

function openQr() {
  openDialog('qr', t('活动入口二维码', 'Event entrance QR code'), `<div class="qr-dialog">
    <p>${t('扫码打开本批次欢迎页。四站共用这个入口。', 'Scan to open the event welcome page. All four stops use this entrance.')}</p>
    <canvas id="qr-canvas" role="img" aria-label="${t('活动入口二维码', 'Event entrance QR code')}"></canvas>
    <label for="entry-url">${t('活动链接', 'Event link')}</label><input id="entry-url" readonly value="${e(data.activity.entryUrl)}">
    <div class="button-row">${action(t('复制链接', 'Copy link'), 'copy-entry', { variant: 'outline', lead: 'copy' })}
      ${action(t('下载二维码', 'Save QR code'), 'download-qr', { lead: 'download' })}</div></div>`);
  const canvas = document.querySelector('#qr-canvas');
  if (!drawQr(canvas, data.activity.entryUrl)) {
    canvas.hidden = true;
    modal.querySelector('[data-action=download-qr]').hidden = true;
    notify(t('活动链接过长，请复制链接使用。', 'Use the event link for this longer address.'), 'error');
  }
}

async function copyText(value) {
  try { await navigator.clipboard.writeText(value); }
  catch {
    const area = document.createElement('textarea');
    area.value = value;
    (modal.open ? modal : document.body).append(area);
    area.select();
    const copied = document.execCommand('copy');
    area.remove();
    if (!copied) {
      document.querySelector('#entry-url')?.select();
      return notify(t('请手动选择并复制。', 'Select and copy the text manually.'), 'error');
    }
  }
  notify(t('已复制', 'Copied'));
}

function openMaterial(id, preview = false) {
  const station = stations.find((item) => item.id === id);
  const card = api.cards.earned(data, id);
  if (!station || (!preview && !card)) return;
  const progress = data.progress[id];
  openDialog('material', l(preview ? station.name : station.card), `<div class="material-dialog">
    ${img(station.image, l(station.name), 'dialog-photo')}
    <div><p class="eyebrow">${e(l(station.theme))}</p><p>${e(l(preview ? station.teaser : station.intro))}</p>
      ${card && !preview ? `<h3>${t('你的现场观察', 'Your field observation')}</h3><p class="original-text">${e(progress.observation)}</p>
      <p class="field-hint">${t('收藏于', 'Collected')} ${date(card.earnedAt, language)}</p>` : ''}
    </div></div>`);
}

function openGuide() {
  const ctx = context();
  const prompt = ctx.station ? t(`${l(ctx.station.name)}站看什么？`, `What should I look for at ${l(ctx.station.name)}?`) : t('这段旅程怎么走？', 'How does the trail work?');
  const questions = [prompt, t('怎样申请现场确认？', 'How does staff confirmation work?'), t('什么时候可以进工坊？', 'When does the workshop open?')];
  openDialog('guide', t('岐小草助手', 'Qico guide'), `<div class="guide-dialog">
    <div class="guide-intro">${qicoMark(data.qicoAsset)}<div><strong>${t('活动导览知识库', 'Event guide from the catalog')}</strong><p>${t('问我站点线索、现场确认或工坊流程。', 'Ask about station clues, confirmation or the workshop.')}</p></div></div>
    <div class="suggestion-list">${questions.map((question) => action(question, 'guide-prompt', { variant: 'outline', attrs: `data-question="${e(question)}"` })).join('')}</div>
    <div id="guide-answer" aria-live="polite">${ui.guideAnswer ? info(l(ui.guideAnswer), 'note', 'leaf') : ''}</div>
    <form data-form="guide"><label for="guide-question">${t('你的问题', 'Your question')}</label><textarea id="guide-question" name="question" rows="2" maxlength="300" required>${e(ui.guideQuestion)}</textarea>
      ${submit(t('询问岐小草', 'Ask Qico'), 'arrow')}</form>
    ${ctx.route && data.level >= 4 && !data.certificate ? link(t('打开创作助手', 'Open the creative assistant'), to(`workshop/${ctx.route.id}/assistant`), { variant: 'text', end: 'arrow' }) : ''}
    </div>`);
}

function answerGuide(question, trigger) {
  const stationId = currentPage().station?.id;
  return run(() => api.ai.guide(question, stationId), { trigger, redraw: false, done: ({ answer }) => {
    ui.guideQuestion = '';
    ui.guideAnswer = answer;
    if (dialogType !== 'guide' || !modal.open) return;
    modal.querySelector('#guide-answer').innerHTML = info(l(answer), 'note', 'leaf');
    modal.querySelector('#guide-question').value = '';
  } });
}

function openDebug() {
  const { route } = currentPage();
  const chosenRoute = route || routes[0];
  const pending = Object.values(data.progress).filter((progress) => progress.status === 'pending' && progress.review.status === 'pending');
  openDialog('debug', t('游客端测试工具', 'Visitor test controls'), `<div class="debug-dialog">
    ${info(t('操作仅限当前隔离测试档案。访问预览会保留实际任务状态。', 'Actions apply only to this isolated test visit. Access previews leave task records as they are.'), 'note', 'lab')}
    <div class="debug-controls">
      ${action(t('模拟全部任务完成', 'Simulate all four approvals'), 'debug-all', { variant: 'outline', lead: 'check', id: 'debug-all' })}
      ${action(t('模拟 AI 创作', 'Simulate AI creation'), 'debug-ai', { variant: 'outline', lead: 'spark', attrs: `data-id="${chosenRoute.id}" ${data.level === 4 ? '' : 'disabled'}`, id: 'debug-ai' })}
      ${action(t('模拟作品提交', 'Simulate work submission'), 'debug-work', { variant: 'outline', lead: 'camera', attrs: `data-id="${chosenRoute.id}" ${data.level === 4 ? '' : 'disabled'}`, id: 'debug-work' })}
      ${action(t('重置测试进度', 'Reset test progress'), 'debug-reset-dialog', { variant: 'outline danger', lead: 'refresh', id: 'debug-reset-dialog' })}
    </div>
    <h3>${t('模拟工作人员确认', 'Simulate staff confirmation')}</h3>
    ${pending.length ? pending.map(({ review }) => {
      const station = stations.find(({ id }) => id === review.stationId);
      return `<form class="debug-review" data-form="debug-return" data-code="${review.code}">
        <b>${e(l(station.name))} · ${review.code}</b>
        ${action(t('通过审核', 'Approve'), 'debug-approve', { variant: 'outline', lead: 'check', attrs: `data-id="${review.code}"` })}
        <label for="reason-${review.code}">${t('退回原因', 'Reason for return')}</label><input id="reason-${review.code}" name="reason" minlength="2" maxlength="360" required placeholder="${t('请补充切面特征', 'Describe the cut surface')}">
        ${submit(t('退回修改', 'Return for revision'), 'refresh')}</form>`;
    }).join('') : `<p>${t('当前没有可确认的申请。先在站点提交观察。', 'There are no pending requests. Submit a station observation first.')}</p>`}
    </div>`);
}

function stationDraft(ctx) {
  if (stateOf(ctx, ctx.station) !== 'in_progress') return;
  const key = `${data.visitor.id}/${ctx.station.id}`;
  clearTimeout(drafts.get(key)?.timer);
  drafts.set(key, {
    station: ctx.station.id, visitor: data.visitor.id, answers: structuredClone(ui.answers),
    timer: setTimeout(() => flushDraft(key), 250),
  });
}

function flushDraft(key) {
  const draft = drafts.get(key);
  if (!draft) return draftWrites.get(key) || Promise.resolve();
  clearTimeout(draft.timer);
  drafts.delete(key);
  const write = (draftWrites.get(key) || Promise.resolve()).then(async () => {
    if (data?.visitor?.id !== draft.visitor) return;
    const next = await api.station.change(draft.station, 'draft', { answers: draft.answers }, true);
    if (data?.visitor?.id === draft.visitor && data.progress[draft.station]?.status === 'in_progress' &&
        next.progress[draft.station]?.status === 'in_progress') data.progress[draft.station].answers = next.progress[draft.station].answers;
  }).catch(() => { /* The next check sends every current answer again. */ });
  draftWrites.set(key, write);
  write.finally(() => { if (draftWrites.get(key) === write) draftWrites.delete(key); });
  return write;
}

function setAnswer(ctx, taskId, optionId, removing = false) {
  const task = ctx.station.tasks.find(({ id }) => id === taskId);
  if (!task || !task.options.some(({ id }) => id === optionId)) return;
  const current = ui.answers[task.id] || [];
  if (task.kind === 'pair') ui.answers[task.id] = current.includes(optionId) ? current.filter((id) => id !== optionId) : [...current, optionId].slice(-2);
  else if (task.kind === 'order') ui.answers[task.id] = removing ? current.filter((id) => id !== optionId) : [...new Set([...current, optionId])];
  else ui.answers[task.id] = optionId;
  ui.incorrect = (ui.incorrect || []).filter((id) => id !== task.id);
  stationDraft(ctx);
  paint();
}

function placeMatch(ctx, taskId, target, picked = ui.picked) {
  const task = ctx.station.tasks.find(({ id }) => id === taskId);
  if (task?.kind !== 'match' || !task.targets.some(({ id }) => id === target)) return;
  const mapping = ui.answers[taskId] || {};
  if (!picked || picked.task !== taskId) {
    if (mapping[target]) delete mapping[target];
    else return notify(t('先选择一件标本或一个名称。', 'Select a piece or name first.'), 'error');
  } else if (task.options.some(({ id }) => id === picked.id)) {
    for (const [slot, id] of Object.entries(mapping)) if (id === picked.id) delete mapping[slot];
    mapping[target] = picked.id;
  }
  ui.answers[taskId] = mapping;
  ui.picked = null;
  ui.incorrect = (ui.incorrect || []).filter((id) => id !== taskId);
  stationDraft(ctx);
  paint();
}

function playForms(station) {
  clearTimeout(formTimer);
  if (ui.formPlaying) {
    ui.formPlaying = false;
    return paint();
  }
  ui.formIndex = 0;
  ui.formPlaying = true;
  const advance = () => {
    if (!document.getElementById('form-play') || document.hidden || busy) {
      ui.formPlaying = false;
      return;
    }
    ui.formIndex++;
    ui.formPlaying = ui.formIndex < station.forms.length - 1;
    paint();
    if (ui.formPlaying) formTimer = setTimeout(advance, 1550);
  };
  formTimer = setTimeout(advance, 1550);
  paint();
}

function suggest(route, values, trigger, goToPlan = true) {
  return run(() => api.ai.suggest(route.id, values), { trigger, done: () => {
    ui.editPrefs = false;
    ui.followUp = '';
    ui.prefs = data.projects[route.id]?.draft?.preferences;
    paint();
    if (goToPlan) jump('draft-plan');
    else notify(t('已更新创作对话', 'Your workshop conversation was updated'));
  } });
}

async function onAction(button) {
  const { action: command, id, task, question } = button.dataset;
  const ctx = context();
  const { station, route } = ctx;
  const project = route && data.projects[route.id];
  const op = (request, options = {}) => run(request, { trigger: button, ...options });
  switch (command) {
    case 'close-dialog': return modal.close();
    case 'refresh': return refresh(false, button);
    case 'language':
      if (id === language) return;
      if (!data?.visitor) { rememberLanguage(id); return paint(); }
      return op(() => api.identity.profile({ language: id }));
    case 'qr': return openQr();
    case 'copy-entry': return copyText(data.activity.entryUrl);
    case 'copy-code': return copyText(id);
    case 'download-qr':
      return document.querySelector('#qr-canvas').toBlob((blob) => { if (blob) downloadBlob(blob, `${data.activity.id}-entry.png`); }, 'image/png');
    case 'read-story':
      return op(() => api.identity.profile({ storyRead: true }), { done: () => navigate(to(), true) });
    case 'station-preview': return openMaterial(id, true);
    case 'material': return openMaterial(id);
    case 'start-station':
      return op(() => api.station.change(station.id, 'start'), { done: () => jump('digital') });
    case 'pages-approve':
    case 'pages-return':
      if (pagesDemo) return op(() => api.station.demoReview(id, command === 'pages-approve' ? 'approve' : 'return'), {
        done: () => jump('observation'),
      });
      return;
    case 'answer': return setAnswer(ctx, task, id);
    case 'order-remove': return setAnswer(ctx, task, id, true);
    case 'match-pick':
      ui.picked = ui.picked?.id === id && ui.picked.task === task ? null : { task, id };
      return paint();
    case 'match-place': return placeMatch(ctx, task, id);
    case 'form-tab':
      clearTimeout(formTimer);
      ui.formPlaying = false;
      ui.formIndex = Number(id);
      return paint();
    case 'form-play': return playForms(station);
    case 'tool-tab': ui.toolIndex = Number(id); return paint();
    case 'zoom':
      return openDialog('zoom', button.dataset.label, `<div class="zoom-pane">${img(id, button.dataset.label, '', true)}</div>
        ${action(t('切换放大', 'Toggle magnification'), 'zoom-toggle', { variant: 'outline', lead: 'zoom', attrs: 'aria-pressed="false"' })}`);
    case 'zoom-toggle': {
      const expanded = modal.querySelector('.zoom-pane').classList.toggle('zoomed');
      return button.setAttribute('aria-pressed', String(expanded));
    }
    case 'check-station':
      return op(async () => {
        await flushDraft(`${data.visitor.id}/${station.id}`);
        return api.station.change(station.id, 'check', { answers: ui.answers });
      }, { done: ({ incorrect }) => {
        ui.incorrect = incorrect;
        paint();
        if (incorrect.length) jump('task-' + incorrect[0]);
        else {
          jump('observation');
          notify(t('数字互动已完成', 'Digital activities complete'));
        }
      } });
    case 'guide': return openGuide();
    case 'guide-prompt': return answerGuide(question, button);
    case 'edit-prefs':
      ui.prefs = { ...project.draft.preferences }; ui.editPrefs = true; paint(); return jump('preferences');
    case 'regenerate': return suggest(route, { preferences: project.draft.preferences }, button);
    case 'plan-prompt': return suggest(route, { message: question }, button, false);
    case 'save-plan':
      return op(() => api.plans.change(route.id, 'save', { revision: project.revision }), { message: () => t('已保存创作方案', 'Creation plan saved') });
    case 'confirm-plan':
      return op(() => api.plans.change(route.id, 'confirm', { revision: project.revision }), { done: () => navigate(to(`workshop/${route.id}/plan`)) });
    case 'choose-photo': return document.querySelector('#work-photos').click();
    case 'remove-photo':
      return op(() => api.photos.remove(id), { message: () => t('已移除照片', 'Photo removed') });
    case 'work-photo': ui.workPhoto = Number(id); return paint();
    case 'download-work':
      return op(() => cardImage(data.certificate, data.qicoAsset), { redraw: false,
        done: (blob) => downloadBlob(blob, `${data.certificate.serial}.png`), message: () => t('作品卡图片已生成', 'Work card image ready') });
    case 'favorite':
      return op(() => api.favorites.set(id, !data.favorites.includes(id)));
    case 'debug-auth':
      return openDialog('debug-auth', t('验证测试身份', 'Verify tester access'), `<form data-form="debug-auth">
        <p>${t('使用本次演示服务配置的测试密钥。', 'Use the tester key configured for this demo server.')}</p>
        <label for="debug-key">${t('测试密钥', 'Tester key')}</label><input type="password" name="key" id="debug-key" autocomplete="off" maxlength="256" required>
        ${submit(t('验证身份', 'Verify access'), 'check')}</form>`);
    case 'toggle-debug':
      return op(() => api.debug.send('mode', { enabled: !data.debug.active }), { done: () => navigate(to(), true) });
    case 'debug-unlock':
      return op(() => api.debug.send('unlock', { enabled: !data.debug.accessAll }), { message: () => data.debug.accessAll ? t('已开放访问预览', 'All stops are available to preview') : t('已关闭访问预览', 'Access preview closed') });
    case 'debug-panel': return openDebug();
    case 'debug-all':
      return op(() => api.debug.send('all', {}), { done: () => { modal.close(); navigate(to('workshop')); }, message: () => t('已生成四站测试记录', 'Four test approvals recorded') });
    case 'debug-ai':
      return op(() => api.debug.send('ai', { routeId: id }), { done: () => navigate(to(`workshop/${id}/assistant`)) });
    case 'debug-work':
      return op(() => api.debug.send('work', { routeId: id }), { done: () => navigate(to('certificate')) });
    case 'debug-approve':
      return op(() => api.debug.send('review', { code: id, decision: 'approve' }), { done: () => modal.close(), message: () => t('测试审核已通过', 'Test review approved') });
    case 'debug-reset-dialog':
      return openDialog('debug-reset', t('重置当前测试档案？', 'Reset this test visit?'), `<p>${t('当前隔离测试档案的进度、方案和作品将清空。', 'This clears the isolated test visit’s progress, plans and work.')}</p>
        <div class="button-row">${action(t('取消', 'Cancel'), 'close-dialog', { variant: 'outline' })}${action(t('确认重置', 'Confirm reset'), 'debug-reset', { variant: 'primary', id: 'debug-reset' })}</div>`);
    case 'debug-reset':
      return op(() => api.debug.send('reset', {}), { done: () => navigate(to(), true), message: () => t('测试档案已重置', 'Test visit reset') });
  }
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('button[data-action], a[data-link]');
  if (!target) return;
  if (target.matches('a')) {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!busy) navigate(target.href);
  } else if (!busy || target.dataset.action === 'close-dialog') onAction(target);
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.dataset.form) return;
  event.preventDefault();
  if (busy) return;
  const fields = Object.fromEntries(new FormData(form));
  const trigger = event.submitter;
  const { station, route } = currentPage();
  const op = (request, options = {}) => run(request, { trigger, ...options });
  switch (form.dataset.form) {
    case 'join':
      return op(() => api.identity.join(fields.nickname, language), { done: () => navigate(to('story'), true) });
    case 'review':
      return op(() => api.station.change(station.id, 'review', { observation: fields.observation }), {
        done: () => jump('observation'), message: () => pagesDemo
          ? t('演示确认码已生成', 'Demo confirmation code ready')
          : t('确认码已生成，请出示给工作人员', 'Code ready. Show it to staff'),
      });
    case 'preferences': return suggest(route, { preferences: fields }, trigger);
    case 'follow-up': return suggest(route, { message: fields.question }, trigger, false);
    case 'guide': return answerGuide(fields.question, trigger);
    case 'work':
      return op(() => api.works.submit(route.id, {
        name: fields.name, idea: fields.idea, language: fields.language, physical: fields.physical === 'on', photos: data.uploads.map(({ id }) => id),
      }), { done: () => navigate(to('certificate')), message: () => t('作品已提交 · 晋升 LV.5', 'Work submitted · LV.5 unlocked') });
    case 'debug-auth':
      return op(() => api.debug.send('grant', { key: fields.key }), { done: () => modal.close(), message: () => t('测试身份已验证', 'Tester access verified') });
    case 'debug-return':
      return op(() => api.debug.send('review', { code: form.dataset.code, decision: 'return', reason: fields.reason }), { done: () => modal.close(), message: () => t('已退回测试记录', 'Test review returned') });
  }
});

document.addEventListener('input', ({ target }) => {
  const prop = {
    nickname: 'nickname', 'observation-note': 'observation', 'follow-up': 'followUp',
    'work-name': 'workName', 'work-idea': 'workIdea', 'work-language': 'workLanguage', 'guide-question': 'guideQuestion',
  }[target.id];
  if (prop) ui[prop] = target.value;
  if (target.id === 'work-physical') ui.physical = target.checked;
  if (target.closest('#preferences') && target.type === 'radio') {
    ui.prefs = { ...(ui.prefs || {}), [target.name]: target.value };
  }
});

document.addEventListener('change', ({ target }) => {
  if (target.hasAttribute('data-step')) {
    const { route } = currentPage();
    const project = data.projects[route.id];
    const index = Number(target.dataset.step);
    const checked = new Set(project.checked);
    if (target.checked) checked.add(index); else checked.delete(index);
    return run(() => api.plans.change(route.id, 'steps', { revision: project.revision, checked: [...checked] }), { trigger: target });
  }
  if (target.id === 'work-photos' && target.files.length) {
    const files = Array.from(target.files);
    if (files.length + data.uploads.length > 3) {
      target.value = '';
      return notify(errorMessage('PHOTO_LIMIT', t), 'error');
    }
    return run(async () => {
      const photos = await Promise.all(files.map(normalizePhoto));
      for (const photo of photos) accept(await api.photos.add(photo));
      return data;
    }, { trigger: document.querySelector('#choose-photo'), message: () => t('照片已保存', 'Photos saved') });
  }
});

document.addEventListener('dragstart', (event) => {
  const button = event.target.closest('[data-drag]');
  if (!button || busy) return;
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', JSON.stringify({ id: button.dataset.id, task: button.dataset.task }));
});
document.addEventListener('dragover', (event) => {
  if (event.target.closest('[data-drop]')) event.preventDefault();
});
document.addEventListener('drop', (event) => {
  const target = event.target.closest('[data-drop]');
  if (!target || busy) return;
  event.preventDefault();
  let picked;
  try { picked = JSON.parse(event.dataTransfer.getData('text/plain')); } catch { return; }
  if (picked?.task === target.dataset.task) placeMatch(context(), target.dataset.task, target.dataset.id, picked);
});
modal.addEventListener('click', (event) => { if (event.target === modal) modal.close(); });
modal.addEventListener('close', () => { dialogType = null; });
addEventListener('popstate', () => { if (modal.open) modal.close(); paint('page-title'); });
addEventListener('pagehide', () => { for (const key of drafts.keys()) flushDraft(key); });
addEventListener('focus', poll);
document.addEventListener('visibilitychange', () => { if (!document.hidden) poll(); });
setInterval(() => {
  if (Object.values(data?.progress || {}).some(({ status }) => status === 'pending')) poll();
}, 3500);

paint(false);
refresh(true);
