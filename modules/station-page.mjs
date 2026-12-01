import { stations } from './catalog.mjs';
import { action, badge, date, escape as e, icon, img, info, link, sectionTitle, stateOf, submit } from './components.mjs';

const taskImageDescriptions = {
  jujube: ['皱皮红果，切面有一枚长核', 'Wrinkled red fruit with a long pit'],
  apple: ['有中心圆孔的浅金色果片', 'Pale gold fruit rings with a central hole'],
  millet: ['瓷碟中有很多细小的黄色圆粒', 'Many small round yellow grains in a dish'],
  'poria-detail': ['深褐色粗皮包着浅白色切面', 'A dark rough rind around a pale cut surface'],
  mugwort: ['有裂片的绿色枝叶', 'Lobed green leaves on a sprig'],
  floss: ['团状的蓬松纤维', 'A loose mound of fluffy fibres'],
  'moxa-roll': ['几根用纸包裹的圆柱', 'Several cylinders wrapped in paper'],
};

function answerImage(ctx, option) {
  return option.image ? img(option.image, taskImageDescriptions[option.image] ? ctx.t(...taskImageDescriptions[option.image]) : '', 'answer-image') : '';
}

function choice(ctx, task, value) {
  const { t, l } = ctx;
  const visual = task.options.some(({ image }) => image);
  return `<div class="${visual ? 'option-grid' : 'text-options'}">${task.options.map((option) => {
    const selected = task.kind === 'pair' ? value?.includes(option.id) : value === option.id;
    const alt = e(l(option.label));
    return `<div class="choice-unit ${selected ? 'chosen' : ''}">
      <button class="option" type="button" aria-pressed="${Boolean(selected)}" id="option-${task.id}-${option.id}" data-action="answer" data-task="${task.id}" data-id="${option.id}">${answerImage(ctx, option)}
      <span><i>${selected ? icon('check', 15) : ''}</i>${alt}</span></button>
      ${task.kind === 'detail' ? action(t('放大', 'Zoom'), 'zoom', { variant: 'text', lead: 'zoom', attrs: `data-id="${option.image}" data-label="${alt}"`, id: 'zoom-' + option.id }) : ''}
    </div>`;
  }).join('')}</div>`;
}

function matching(ctx, task, value = {}) {
  const { l, t, ui } = ctx;
  const selected = ui.picked?.task === task.id && ui.picked.id;
  const assigned = Object.values(value);
  return `<div class="match-pieces">${task.options.map((option) => `
    <button class="match-piece ${selected === option.id ? 'selected' : ''} ${assigned.includes(option.id) ? 'assigned' : ''}" type="button" draggable="true" data-drag="true" aria-pressed="${selected === option.id}" data-action="match-pick" data-task="${task.id}" data-id="${option.id}" id="pick-${task.id}-${option.id}">
      ${option.image ? img(option.image) : ''}<span>${e(l(option.label))}</span>${assigned.includes(option.id) ? icon('check', 14) : ''}</button>`).join('')}</div>
    <div class="match-targets">${task.targets.map((target) => {
      const slot = task.options.find((item) => item.id === value[target.id]);
      return `<button class="match-target ${slot ? 'has-value' : ''}" type="button" data-action="match-place" data-drop="true" data-task="${task.id}" data-id="${target.id}" id="target-${task.id}-${target.id}">
        ${answerImage(ctx, target)}<span><strong>${e(l(target.label))}</strong><small>${slot ? e(l(slot.label)) : t('放置名称', 'Place answer here')}</small></span>${icon(slot ? 'check' : 'chevron', 16)}</button>`;
    }).join('')}</div>`;
}

function ordering(ctx, task, value = []) {
  const { t, l } = ctx;
  return `<ol class="order-tray">${task.options.map((_, index) => {
    const id = value[index];
    return `<li><span>${index + 1}</span>${id ? `<button type="button" data-action="order-remove" data-task="${task.id}" data-id="${id}" id="remove-${id}">${e(l(task.options.find((option) => option.id === id).label))}${icon('close', 15)}</button>` : `<small>${t('待排序', 'Empty slot')}</small>`}</li>`;
  }).join('')}</ol>
  <div class="order-options">${task.options.map((option) => action(l(option.label), 'answer', {
    variant: 'outline', attrs: `data-task="${task.id}" data-id="${option.id}" ${value.includes(option.id) ? 'disabled' : ''}`, id: 'order-' + option.id,
  })).join('')}</div>`;
}

function sequence(ctx, station) {
  const { t, l, ui } = ctx;
  const index = ui.formIndex || 0;
  const form = station.forms[index];
  return `<div class="specimen-lab">
    <div class="lab-image animated-specimen">${img(form.image, l(form.label))}</div>
    <div class="lab-copy"><p class="eyebrow">${t('艾草形态演示', 'MUGWORT IN THREE FORMS')}</p>
      <h3>${e(l(form.label))}</h3><p>${e(l(form.clue))}</p>
      <div class="form-tabs" role="group" aria-label="${t('选择形态', 'Choose a form')}">${station.forms.map((item, i) => `<button class="button ${index === i ? 'primary' : 'outline'}" type="button" aria-pressed="${index === i}" data-action="form-tab" data-id="${i}" id="form-tab-${i}">${e(l(item.label))}</button>`).join('')}</div>
      ${action(ui.formPlaying ? t('暂停演示', 'Pause sequence') : t('播放形态演示', 'Play form sequence'), 'form-play', { variant: 'text', lead: ui.formPlaying ? 'pause' : 'play', id: 'form-play' })}
    </div></div>`;
}

function anatomy(ctx, station) {
  const { t, l, ui } = ctx;
  const i = ui.toolIndex || 0;
  const tool = station.tasks[0].options[i];
  return `<div class="specimen-lab">
    <div class="lab-image animated-specimen">${img(tool.image, l(tool.label))}</div>
    <div class="lab-copy"><p class="eyebrow">${t('器具结构', 'TOOL ANATOMY')}</p>
      <h3>${e(l(tool.label))}</h3><p>${e(l(station.parts[i]))}</p>
      <div class="form-tabs" role="group" aria-label="${t('选择器具', 'Choose a tool')}">${station.tasks[0].options.map((item, index) => `<button class="button ${index === i ? 'primary' : 'outline'}" type="button" aria-pressed="${index === i}" data-action="tool-tab" data-id="${index}" id="tool-tab-${index}">${e(l(item.label))}</button>`).join('')}</div>
    </div></div>`;
}

function digital(ctx, station, state) {
  const { t, l, ui } = ctx;
  const settled = !['in_progress', 'unstarted', 'preview'].includes(state);
  return `<section class="surface journey-section" id="digital">
    ${sectionTitle(t('数字互动', 'Digital activities'), t('第一步', 'STEP ONE'))}
    ${station.forms && !settled ? sequence(ctx, station) : ''}
    ${station.parts && !settled ? anatomy(ctx, station) : ''}
    ${settled ? info(t('本次数字互动已通过。', 'You passed the digital activities.'), 'success', 'check')
      : state === 'unstarted' ? `<p>${t('先阅读文化线索，再开始互动。', 'Read the field notes above, then start the activities.')}</p>${action(t('开始数字互动', 'Start digital activities'), 'start-station', { end: 'arrow', id: 'start-station' })}`
        : `<div class="task-stack">${station.tasks.map((task, index) => {
          const answer = ui.answers?.[task.id];
          const incorrect = ui.incorrect?.includes(task.id);
          const taskMarkup = ({
            choice: choice, detail: choice, pair: choice, match: matching, order: ordering,
          })[task.kind](ctx, task, answer);
          return `<fieldset class="task ${incorrect ? 'needs-retry' : ''}" id="task-${task.id}">
            <legend><span>${index + 1}</span>${e(l(task.title))}</legend><p>${e(l(task.prompt))}</p>${taskMarkup}
            ${incorrect ? info(t('再看看文化线索，调整后重试。', 'Look at the field notes again and try another answer.'), 'alert', 'warning') : ''}
          </fieldset>`;
        }).join('')}</div>
        ${state === 'preview' ? info(t('可试用交互。依次通过审核后，才会记录成绩。', 'Try the interactions here. Results are recorded after the previous stations are cleared.'), 'note', 'lab')
          : action(t('检查数字任务', 'Check digital tasks'), 'check-station', { end: 'check', id: 'check-station' })}`}
  </section>`;
}

const codeLabel = (code) => `${code.slice(0, 3)}-${code.slice(3)}`;

function observation(ctx, station, state) {
  const { t, l, data, ui, to, language, pagesDemo } = ctx;
  const progress = data.progress[station.id];
  const review = progress?.review;
  const index = stations.indexOf(station);
  const next = stations[index + 1];
  return `<section id="observation" class="surface journey-section observation">
    ${sectionTitle(t('现场实物探索', 'Observation at the station'), t('第二步', 'STEP TWO'))}
    <div class="specimen-note"><span>${icon('pin', 20)}</span><div><strong>${t('在展台找这些标本', 'Look for these at the exhibit')}</strong><p>${e(l(station.specimens))}</p></div></div>
    <p>${e(l(station.observation))}</p>
    ${state === 'completed' ? `
      <div class="review-result">${badge(state, t)}<h3>${e(l(station.card))}</h3><p>${e(progress.observation)}</p>
        <div class="button-row">${action(t('查看已获得的素材卡', 'Read earned material card'), 'material', { variant: 'outline', lead: 'bag', attrs: `data-id="${station.id}"` })}
          ${link(next ? t('前往下一站', 'Go to next station') : t('进入本草创意工坊', 'Enter Creative Workshop'), to(next ? 'stations/' + next.id : 'workshop'), { end: 'arrow' })}</div></div>`
    : state === 'pending' ? `<div class="review-pass" aria-live="polite">
        ${badge(state, t)}<h3>${pagesDemo ? t('演示确认码', 'Demo confirmation code') : t('请向工作人员出示', 'Show this to staff')}</h3>
        <div class="review-code"><output aria-label="${t('确认码', 'Confirmation code')}">${codeLabel(review.code)}</output>
          ${action(t('复制', 'Copy'), 'copy-code', { variant: 'outline', lead: 'copy', attrs: `data-id="${review.code}"` })}</div>
        <p>${t('确认码有效至', 'Valid until')} ${date(review.expiresAt, language, true)} (UTC+8)${pagesDemo ? '' : ' · ' + t('现场确认后自动更新', 'updates automatically')}</p>
        ${pagesDemo ? `<div class="button-row">
          ${action(t('模拟审核通过', 'Simulate approval'), 'pages-approve', { lead: 'check', attrs: `data-id="${review.code}"` })}
          ${action(t('模拟退回', 'Simulate requested revision'), 'pages-return', { variant: 'outline', lead: 'refresh', attrs: `data-id="${review.code}"` })}
        </div>` : action(t('刷新审核状态', 'Refresh review status'), 'refresh', { variant: 'text', lead: 'refresh', id: 'refresh-review' })}
      </div>`
    : ['digital_done', 'returned', 'expired'].includes(state) ? `<form data-form="review" class="observation-form">
        ${state === 'returned' ? info(`${t('退回原因', 'Staff feedback')} · ${review.reason}`, 'alert', 'warning') : state === 'expired' ? info(t('确认码时限已过，可用原记录重新申请。', 'This code expired. You can request another with the same note.'), 'alert', 'clock') : ''}
        <label for="observation-note">${t('你的观察记录', 'Your observation')}</label>
        <textarea id="observation-note" name="observation" rows="4" required minlength="8" maxlength="700" placeholder="${e(l(station.placeholder))}">${e(ui.observation ?? progress?.observation ?? '')}</textarea>
        ${submit(state === 'expired' ? t('重新生成确认码', 'Request a fresh code') : pagesDemo
          ? t('生成演示确认码', 'Request a demo code')
          : t('申请工作人员确认', 'Request staff confirmation'), 'arrow')}
      </form>` : info(t('通过数字互动后，即可提交观察记录。', 'Pass the digital activities to submit your observation.'), 'note', 'lock')}
  </section>`;
}

export function stationPage(ctx, station) {
  const { t, l, to } = ctx;
  const state = stateOf(ctx, station);
  const index = stations.indexOf(station);
  const previous = stations[index - 1];
  return `<div class="wrap interior station-page">
    ${link(t('探索地图', 'Trail map'), to('explore'), { variant: 'text back-link', lead: 'back' })}
    <div class="station-hero tone-${station.tone}">
      <div><p class="eyebrow with-line">${t('第', 'STOP ')}0${index + 1}${t('站', '')} · ${e(l(station.theme))}</p>
        <h1 id="page-title" tabindex="-1">${e(l(station.name))}</h1><p class="latin">${e(station.latin)}</p>
        ${badge(state, t)}<p>${e(l(station.teaser))}</p></div>
      ${img(station.image, l(station.name), 'station-hero-photo', true)}
    </div>
    <div class="station-layout">
      <div class="station-main">
        <section class="surface journey-section culture">
          ${sectionTitle(t('本草文化线索', 'Field notes'), t('文化导入', 'CULTURE NOTES'))}
          <p>${e(l(state === 'locked' ? station.teaser : station.intro))}</p>
          ${state !== 'locked' ? info(l(station.insight), 'note', 'book') : ''}
          ${state !== 'locked' ? `<p class="field-hint specimen-caption">${t('图片为标本示意。现场任务请观察展台样本。', 'Images illustrate the specimens. Use the samples at the exhibit for your observation.')}</p>` : ''}
          ${station.sources && state !== 'locked' ? `<details class="culture-sources"><summary>${t('文化资料来源', 'Culture references')}</summary><ul>${station.sources.map(({ label, url }) => `<li><a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a></li>`).join('')}</ul></details>` : ''}
        </section>
        ${state === 'locked' ? `<section class="surface journey-section locked-box">${icon('lock', 26)}<h2>${t('这一站还在前面', 'This station is still ahead')}</h2>
          <p>${e(t(`请先完成「${l(previous.name)}」并通过现场确认。`, `Finish ${l(previous.name)} and receive staff confirmation first.`))}</p>
          ${link(t('查看上一站', 'View previous station'), to('stations/' + previous.id), { variant: 'outline', end: 'arrow' })}</section>`
        : digital(ctx, station, state) + observation(ctx, station, state)}
      </div>
      <aside class="station-aside"><section class="surface field-label">${icon('bag', 25)}<h2>${e(l(station.card))}</h2><p>${t('现场确认通过后，素材卡将自动加入数字背包。', 'Once staff confirm your observation, the card goes directly into your backpack.')}</p>
        ${link(t('打开数字背包', 'Open backpack'), to('backpack'), { variant: 'text', end: 'arrow' })}</section></aside>
    </div></div>`;
}
