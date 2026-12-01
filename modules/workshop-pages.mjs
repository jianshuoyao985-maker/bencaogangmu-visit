import { routes, stations } from './catalog.mjs';
import { action, cardStrip, date, escape as e, figure, icon, img, info, levelPill, link, sectionTitle, stamp, submit, title } from './components.mjs';

const assistantPath = (route) => `workshop/${route.id}/assistant`;
const makePath = (route) => `workshop/${route.id}/make`;
const photosLabel = (t, index) => t(`作品照片 ${index + 1}`, `Work photo ${index + 1}`);

export function workshop(ctx) {
  const { data, l, t, to } = ctx;
  const available = data.level >= 4;
  return `<div class="wrap interior workshop-page">
    <section class="workshop-hero">
      <div><p class="eyebrow with-line">${t('终章共创', 'THE FINAL CHAPTER')}</p>
        <h1 id="page-title" tabindex="-1">${t('岐小草·本草创意工坊', 'Qico’s Creative Workshop')}</h1>
        <p>${available ? t('四站的观察已经装进背包。选一条创作路线，把你学到的文化线索变成一件亲手做的作品。', 'All four discoveries are in your backpack. Choose a creative route and turn them into a work made by you.') : t('集齐四张素材卡后，在这里设计并亲手制作一件作品。', 'Collect all four material cards, then design and make a work of your own.')}</p>
        ${data.certificate ? link(t('打开我的作品卡', 'Open my work card'), to('certificate'), { end: 'arrow' })
          : available ? `<a class="button primary" href="#creative-routes">${t('选择创作路线', 'Choose a creative route')}${icon('arrow', 18)}</a>`
            : link(t('返回探索地图', 'Back to the trail'), to('explore'), { variant: 'outline', lead: 'lock', end: 'arrow' })}
      </div>
      <div class="workshop-hero-photo">${img('design', '', '', true)}${stamp('共创')}</div>
    </section>
    <section class="surface workshop-materials"><div>${sectionTitle(t('四站创作素材', 'Your four material cards'))}
      <p>${t('调出观察与文化线索，为作品选取图案、颜色和呈现方式。', 'Use your observations to choose motifs, colours and ways to present the work.')}</p></div>
      ${cardStrip(ctx)}
    </section>
    <section id="creative-routes" class="route-section">${sectionTitle(t('你想创作什么？', 'What would you like to make?'))}
      <div class="routes-grid">${routes.map((route) => {
        const project = data.projects[route.id];
        const canOpen = available || data.debug.accessAll;
        const href = data.certificate ? to('certificate') : to(project?.confirmed ? makePath(route) : assistantPath(route));
        return `<article class="surface route-card tone-${route.tone}"><div class="route-photo">${img(route.image)}</div><div class="route-copy">
          <span class="eyebrow">${e(l(route.action))}</span><h3>${e(l(route.name))}</h3><p>${e(l(route.description))}</p>
          <div class="route-outcome">${icon('spark', 16)}${e(l(route.outcome))}</div>
          ${canOpen ? link(data.certificate ? t('查看作品卡', 'View work card') : project?.confirmed ? t('继续制作', 'Continue making') : project?.draft ? t('打开已生成方案', 'Open draft plan') : available ? t('用这条路线创作', 'Create on this route') : t('预览路线', 'Preview route'), href, { variant: 'outline', end: 'arrow' }) :
          `<span class="route-locked">${icon('lock', 15)}${t('完成四站后开放', 'Opens after four stops')}</span>`}</div></article>`;
      }).join('')}</div>
    </section>
  </div>`;
}

function workshopTop(ctx, route, stage, heading, description) {
  const { t, l, to } = ctx;
  const steps = [t('设计方案', 'Design'), t('线下制作', 'Make'), t('提交作品', 'Submit')];
  return `${link(t('创意工坊', 'Creative Workshop'), to('workshop'), { variant: 'text back-link', lead: 'back' })}
    ${title(heading, l(route.name), description)}
    <ol class="workshop-steps" aria-label="${t('创作阶段', 'Workshop stages')}">${steps.map((step, i) =>
      `<li class="${i <= stage ? 'reached' : ''}" ${i === stage ? 'aria-current="step"' : ''}><span>${i < stage ? icon('check', 15) : i + 1}</span>${e(step)}</li>`).join('')}</ol>`;
}

function planDetails(ctx, plan, showTitle = true) {
  const { t, l } = ctx;
  return `${showTitle ? `<div class="plan-title"><p class="eyebrow">${t('建议作品名', 'SUGGESTED TITLE')}</p><h2>${e(l(plan.title))}</h2><p>${e(l(plan.idea))}</p></div>` : ''}
    <div class="plan-block"><h3>${t('外观与呈现', 'Look and presentation')}</h3><p>${e(l(plan.appearance))}</p></div>
    <div class="plan-block"><h3>${t('四站素材如何用', 'How the four cards are used')}</h3>
      <div class="integration-grid">${plan.integrations.map((item) => {
        const station = stations.find(({ id }) => id === item.station);
        return `<div><strong>${e(l(station.name))}</strong><p>${e(l(item.text))}</p></div>`;
      }).join('')}</div>
    </div>
    <div class="plan-split"><div class="plan-block"><h3>${t('材料清单', 'Materials')}</h3><ul class="plan-list">${plan.materials.map((item) => `<li>${e(l(item))}</li>`).join('')}</ul></div>
    <div class="plan-block"><h3>${t('制作步骤', 'Making steps')}</h3><ol class="plan-list">${plan.steps.map((item) => `<li>${e(l(item))}</li>`).join('')}</ol></div></div>
    ${info(l(plan.safety), 'note', 'shield')}`;
}

export function assistantPage(ctx, route) {
  const { data, t, l, to, ui } = ctx;
  const project = data.projects[route.id];
  const plan = project?.draft;
  const prefs = ui.prefs || plan?.preferences || {};
  const showPrefs = !plan || ui.editPrefs;
  return `<div class="wrap interior workshop-detail">
    ${workshopTop(ctx, route, 0, t('和岐小草设计方案', 'Design a plan with Qico'), l(route.description))}
    ${data.level < 4 ? `<section class="surface journey-section">${sectionTitle(t('创作路线预览', 'Creative route preview'))}${info(t('集齐四站素材卡后可生成方案。', 'Collect all four material cards to generate a plan.'), 'note', 'lock')}
      <dl class="preview-preferences">${route.preferences.map((group) => `<div><dt>${e(l(group.label))}</dt><dd>${e(group.options.map((option) => l(option.label)).join(t('、', ', ')))}</dd></div>`).join('')}</dl></section>` :
    `<div class="assistant-layout">
      <div class="assistant-main">
        ${data.ai === 'demo' ? info(t('演示创作助手根据你的偏好从预设方案中组合建议。', 'The demo assistant assembles suggestions from workshop presets using your preferences.'), 'note', 'lab')
          : data.ai === 'unconfigured' ? info(t('现场 AI 服务还未连接。', 'The event AI service is awaiting configuration.'), 'alert', 'warning') : ''}
        ${showPrefs ? `<form class="surface journey-section preferences" id="preferences" data-form="preferences">
          ${sectionTitle(t('选出你的创作偏好', 'Choose your creative preferences'))}
          ${route.preferences.map((group) => `<fieldset><legend>${e(l(group.label))}</legend><div class="pref-options">${group.options.map((option) => `<label class="pref-chip"><input type="radio" name="${group.id}" value="${option.id}" ${prefs[group.id] === option.id ? 'checked' : ''} required><span>${e(l(option.label))}</span></label>`).join('')}</div></fieldset>`).join('')}
          ${submit(plan ? t('按新偏好生成', 'Generate with these preferences') : t('生成创作方案', 'Generate my plan'), 'spark', 'id="generate-plan"')}
        </form>` : ''}
        ${plan ? `<section class="surface journey-section plan-paper" id="draft-plan">
          <div class="heading-row"><p class="eyebrow">${plan.source === 'demo' ? t('演示方案', 'DEMO PLAN') : t('AI 辅助方案', 'AI-ASSISTED PLAN')}</p>
          ${project.savedAt ? `<span class="saved-label">${icon('check', 14)}${t('已保存', 'Saved')}</span>` : ''}</div>
          ${planDetails(ctx, plan)}
          <div class="button-row plan-actions">
            ${action(t('修改偏好', 'Edit preferences'), 'edit-prefs', { variant: 'outline', id: 'edit-prefs' })}
            ${action(t('重新生成', 'Regenerate'), 'regenerate', { variant: 'outline', lead: 'refresh', id: 'regenerate' })}
            ${action(t('保存方案', 'Save plan'), 'save-plan', { variant: 'outline', lead: 'bookmark', id: 'save-plan' })}
            ${action(t('确认方案', 'Confirm plan'), 'confirm-plan', { end: 'arrow', id: 'confirm-plan' })}
          </div>
        </section>`
          : `<section class="surface journey-section plan-empty">${icon('spark', 26)}<h2>${t('方案将在这里展开', 'Your plan will appear here')}</h2><p>${t('选好偏好后，岐小草会结合四站素材，给出材料、设计与制作步骤。', 'Choose your preferences to see materials, design ideas and making steps drawn from all four stations.')}</p></section>`}
      </div>
      <aside class="assistant-aside">
        <section class="surface journey-section artist-notes">${sectionTitle(t('四站线索', 'From all four stations'))}${cardStrip(ctx)}</section>
        ${plan ? `<section class="surface journey-section conversation">
          ${sectionTitle(t('继续商量', 'Refine with Qico'))}
          <p>${t('沿用当前路线、偏好与四站素材。', 'Continues from this route, your preferences and all four cards.')}</p>
          ${project.messages.length ? `<ol class="chat-log">${project.messages.map(({ question, answer }) => `<li><p class="chat-question">${e(question)}</p><p class="chat-answer">${e(l(answer))}</p></li>`).join('')}</ol>` : ''}
          <div class="suggestion-list">${[t('能不能更简单一点？', 'Can you make it simpler?'), t('能不能增加中国传统元素？', 'Can you add traditional Chinese details?'), t('能不能减少材料？', 'Can you use fewer materials?')].map((question) => action(question, 'plan-prompt', { variant: 'outline', attrs: `data-question="${e(question)}"` })).join('')}</div>
          <form data-form="follow-up"><label for="follow-up">${t('向岐小草提问', 'Ask about the plan')}</label><textarea name="question" id="follow-up" rows="2" maxlength="320" required>${e(ui.followUp)}</textarea>
            ${submit(t('发送并调整', 'Send and revise'), 'arrow', 'id="follow-plan"')}</form>
        </section>` : ''}
      </aside>
    </div>`}
  </div>`;
}

export function confirmedPlan(ctx, route) {
  const { data, t, l, to } = ctx;
  const plan = data.projects[route.id].confirmed;
  return `<div class="wrap interior local-width">
    ${workshopTop(ctx, route, 0, t('我的创作方案', 'My creation plan'), t('方案已确认。到对应工作台领取材料，并跟随步骤完成。', 'The plan is confirmed. Collect your materials at the workshop and follow the steps.'))}
    <section class="surface journey-section plan-paper"><span class="saved-label">${icon('check', 14)}${t('已确认', 'Confirmed')}</span>
      ${planDetails(ctx, plan)}<div class="button-row">
        ${link(t('返回岐小草助手', 'Back to Qico'), to(assistantPath(route)), { variant: 'outline', lead: 'spark' })}
        ${link(t('开始线下制作', 'Start making on site'), to(makePath(route)), { end: 'arrow' })}</div>
    </section></div>`;
}

export function making(ctx, route) {
  const { data, t, l, to } = ctx;
  const project = data.projects[route.id];
  const plan = project.confirmed;
  const ready = project.checked.length === plan.steps.length;
  return `<div class="wrap interior workshop-detail">
    ${workshopTop(ctx, route, 1, t('线下制作', 'Make it at the venue'), t('到现场工作台亲手完成这件作品。做完一步，就在这里记下一步。', 'Make the piece yourself at the workshop. Check off each step as you complete it.'))}
    <div class="make-grid">
      <section class="surface journey-section making-checklist">
        ${sectionTitle(l(plan.title), t('我的制作进度', 'MY MAKING PROGRESS'))}
        <p class="making-count" aria-live="polite">${project.checked.length}/${plan.steps.length} ${t('步已记录', 'steps recorded')}</p>
        <ol>${plan.steps.map((item, index) => `<li><label><input type="checkbox" data-step="${index}" id="make-step-${index}" ${project.checked.includes(index) ? 'checked' : ''}><span><strong>${t(`第 ${index + 1} 步`, `Step ${index + 1}`)}</strong>${e(l(item))}</span></label></li>`).join('')}</ol>
        <div class="button-row">${link(t('回看创作方案', 'Open confirmed plan'), to(`workshop/${route.id}/plan`), { variant: 'outline', lead: 'book' })}
        ${ready ? link(t('上传完成的作品', 'Upload finished work'), to(`workshop/${route.id}/submit`), { end: 'arrow' }) : ''}</div>
        ${ready ? info(t('制作步骤已记录。请给实体成品拍照。', 'All steps recorded. Take a photo of the physical result.'), 'success', 'camera') : ''}
      </section>
      <aside class="surface journey-section materials-aside">${img(route.image, '', 'making-photo')}
        ${sectionTitle(t('工作台材料', 'Workshop materials'))}<ul class="plan-list">${plan.materials.map((item) => `<li>${e(l(item))}</li>`).join('')}</ul>
        ${info(l(plan.safety), 'note', 'shield')}${link(t('继续问岐小草', 'Ask Qico about the plan'), to(assistantPath(route)), { variant: 'text', lead: 'spark', end: 'arrow' })}
      </aside>
    </div></div>`;
}

export function submission(ctx, route) {
  const { data, t, l, to, ui, language } = ctx;
  const project = data.projects[route.id];
  const plan = project.confirmed;
  const name = ui.workName ?? l(plan.title);
  return `<div class="wrap interior local-width">
    ${workshopTop(ctx, route, 2, t('提交你的作品', 'Submit your creation'), t('为作品写一段介绍，附上实体成品照片。提交后即可收藏双语作品卡。', 'Tell us about your creation and add actual photos of the finished work. You’ll receive a bilingual card.'))}
    <form class="surface journey-section work-form" data-form="work">
      <div class="field"><label for="work-name">${t('作品名称', 'Work title')}</label><input id="work-name" name="name" maxlength="64" value="${e(name)}" required></div>
      <div class="field"><label for="work-idea">${t('创作理念', 'Maker statement')}</label><textarea name="idea" id="work-idea" rows="4" maxlength="560" minlength="8" required placeholder="${t('你从哪些细节得到灵感？成品和你原先的构想有什么联系？', 'Which details inspired you? How did the real work turn out?')}">${e(ui.workIdea)}</textarea></div>
      <div class="field"><label for="work-language">${t('作品原文语言', 'Language of your statement')}</label><select id="work-language" name="language"><option value="zh" ${(ui.workLanguage ?? language) === 'zh' ? 'selected' : ''}>中文</option><option value="en" ${(ui.workLanguage ?? language) === 'en' ? 'selected' : ''}>English</option></select></div>
      <section class="upload-area">
        ${sectionTitle(t('实体作品照片', 'Photos of the finished work'))}
        <p>${t('上传 1–3 张清晰照片。选好后会保存并显示预览。', 'Upload 1–3 clear photos. Each is saved and previewed here.')}</p>
        ${data.uploads.length ? `<div class="upload-previews">${data.uploads.map((photo, index) => `<div><img src="${e(photo.url)}" alt="${photosLabel(t, index)}"><button type="button" class="icon-button" aria-label="${t('移除', 'Remove')} ${photosLabel(t, index)}" data-action="remove-photo" data-id="${photo.id}">${icon('close', 16)}</button></div>`).join('')}</div>` : ''}
        <input id="work-photos" type="file" accept="image/*" multiple hidden>
        ${data.uploads.length < 3 ? action(t('添加作品照片', 'Add work photos'), 'choose-photo', { variant: 'outline', lead: 'camera', id: 'choose-photo' }) : ''}
        <span class="small-count">${data.uploads.length}/3</span>
      </section>
      <section class="work-materials">${sectionTitle(t('调用的四张素材卡', 'The four material cards used'))}${cardStrip(ctx, false)}</section>
      <label class="checkbox-line"><input type="checkbox" name="physical" id="work-physical" ${ui.physical ? 'checked' : ''} required> <span>${t('我已在线下完成制作，所附照片是本次作品。', 'I made this work in person and the photos show the finished result.')}</span></label>
      <div class="button-row">${link(t('返回制作页', 'Back to making'), to(makePath(route)), { variant: 'outline', lead: 'back' })}
        ${submit(t('提交并生成作品卡', 'Submit and create work card'), 'spark', 'id="submit-work"')}</div>
    </form></div>`;
}

export function certificate(ctx) {
  const { data, t, l, to, language, ui } = ctx;
  const work = data.certificate;
  if (!work) return `<div class="wrap interior local-width">${title(t('我的作品卡', 'My work card'))}<section class="surface journey-section">
    ${info(t('上传线下成品后，这里将显示你的双语作品卡。', 'Submit a photo of the finished physical work to receive a bilingual card.'), 'note', 'camera')}
    ${link(t('前往创意工坊', 'Go to Creative Workshop'), to('workshop'), { end: 'arrow' })}
    </section></div>`;
  const route = routes.find(({ id }) => id === work.routeId);
  const photo = work.photos[ui.workPhoto || 0];
  return `<div class="wrap interior certificate-page">
    ${link(t('我的旅程', 'My visit'), to('me'), { variant: 'text back-link', lead: 'back' })}
    ${title(t('我的双语作品卡', 'My bilingual work card'), t('成果认证', 'WORK CERTIFICATE'))}
    <div class="certificate-layout">
      <article class="work-card">
        <header class="cert-header"><div><p class="eyebrow">THE HERBAL TRAIL · 循经识本草</p><span>${e(work.serial)}</span></div>
          ${figure(data.qicoAsset, 'certificate-qico') || stamp('本草')}</header>
        ${work.is_test ? `<p class="demo-proof">${t('演示记录', 'DEMO RECORD')}</p>` : ''}
        <img class="cert-photo" src="${e(photo.url)}" alt="${photosLabel(t, ui.workPhoto || 0)}">
        ${work.photos.length > 1 ? `<div class="cert-thumbnails">${work.photos.map((item, i) => `<button aria-pressed="${i === (ui.workPhoto || 0)}" type="button" data-action="work-photo" data-id="${i}" id="work-photo-${i}"><img src="${e(item.url)}" alt="${photosLabel(t, i)}"></button>`).join('')}</div>` : ''}
        <div class="cert-body">
          <p class="eyebrow">${e(l(route.name))}</p><h2>${e(work.name)}</h2>${work.translation ? `<p class="cert-translated">${e(work.translation.name)}</p>` : ''}
          <p class="cert-author">${e(work.nickname)} <span>·</span> ${date(work.submittedAt, language)}</p>
          <div class="cert-bilingual"><section lang="zh-CN"><h3>作品介绍</h3><p>${e(work.summary.zh)}</p></section>
            <section lang="en"><h3>About the work</h3><p>${e(work.summary.en)}</p></section></div>
          <section class="maker-statement"><h3>${t('创作理念 · 原文', 'Maker statement · Original')}</h3><p lang="${work.language === 'zh' ? 'zh-CN' : 'en'}">${e(work.idea)}</p>${work.translation ? `<p lang="${work.translation.language === 'zh' ? 'zh-CN' : 'en'}">${e(work.translation.idea)}</p>` : ''}</section>
          <div class="cert-integrations"><h3>${t('四站素材记录', 'Four-station material record')}</h3>
            ${work.integrations.map((item) => `<div><strong>${e(l(stations.find(({ id }) => id === item.station).name))}</strong><p>${e(l(item.text))}</p></div>`).join('')}</div>
          <footer class="cert-footer">${levelPill(5, l)}<span>${t('岐小草 · 本草创意工坊', 'Qico · Herbal Creative Workshop')}</span></footer>
        </div></article>
      <aside><section class="surface journey-section certificate-actions">
        ${sectionTitle(t('把作品带走', 'Take your work home'))}
        <p>${t('下载图片，保留照片、两种语言的介绍和四站创作记录。', 'Download an image with the photos, bilingual introduction and four-station record.')}</p>
        ${action(t('下载作品卡 PNG', 'Download work card PNG'), 'download-work', { lead: 'download', id: 'download-work' })}
        ${link(t('下一站中国', 'Next Stop China'), to('regions'), { variant: 'outline', lead: 'pin', end: 'arrow' })}
      </section></aside>
    </div></div>`;
}
