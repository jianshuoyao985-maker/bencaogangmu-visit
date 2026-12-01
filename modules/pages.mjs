import { assetUrl, levels, regions, routes, stations } from './catalog.mjs';
import { action, cardStrip, date, escape as e, figure, icon, img, info, levelPill, link, progressBar, qicoMark, sectionTitle, stamp, stationList, submit, title } from './components.mjs';

export function welcome(ctx) {
  const { t, l, data, ui } = ctx;
  return `<div class="wrap welcome">
    <div class="event-line"><span class="event-label"><i></i>${data.mode === 'demo' ? t('演示活动', 'Demo event') : t('现场活动', 'Live event')} <b>${e(data.activity.id)}</b></span>
      ${action(t('活动二维码', 'Event QR code'), 'qr', { variant: 'text', lead: 'qr', id: 'event-qr' })}
    </div>
    <div class="welcome-grid">
      <section class="welcome-copy">
        <p class="eyebrow with-line">${t('THE HERBAL TRAIL', '循经识本草 · A CULTURAL FIELD GUIDE')}</p>
        <h1 id="page-title" tabindex="-1">${t('循经识<span>本草</span>', 'The Herbal <span>Trail</span>')}</h1>
        <p class="hero-lead">${t('一场探索中华本草文化的奇妙旅程。', 'A hands-on journey into Chinese herbal culture.')}</p>
        <p class="hero-detail">${t('跟随岐小草走过四站，观察真实标本，收集本草素材，在工坊带走一件亲手做的作品。', 'Follow Qico through four stations. Look closely at real specimens, collect material cards and make something of your own.')}</p>
        <form class="welcome-form" data-form="join">
          <label for="nickname">${t('游客昵称', 'Your nickname')}</label>
          <div class="form-row"><input id="nickname" name="nickname" autocomplete="nickname" value="${e(ui.nickname)}" placeholder="${t('例如 Alex', 'e.g. Alex')}" maxlength="24" required>
          ${submit(t('开始探索', 'Start exploring'))}</div>
          <p class="field-hint">${t('只需一个昵称。同一浏览器可找回你的进度。', 'A nickname is all you need. This browser remembers your visit.')}</p>
        </form>
        ${figure(data.qicoAsset, 'welcome-qico')}
      </section>
      <figure class="welcome-figure">
        ${img('hero', t('红枣、茯苓、艾叶和古铜药臼陈列于本草案上', 'Jujubes, poria, mugwort and a bronze mortar on a specimen table'), 'welcome-image', true)}
        <figcaption><span>${t('一案本草', 'THE STUDY TABLE')}</span><span>${t('四站标本', 'FOUR STATIONS')}</span></figcaption>
      </figure>
    </div>
    <section class="welcome-stops">
      ${sectionTitle(t('沿途四站', 'Four stops on the trail'))}
      <div class="preview-grid">${stations.map((station, index) => `<button class="preview-stop" data-action="station-preview" data-id="${station.id}" id="preview-${station.id}">
        ${img(station.image)}<span><small>0${index + 1}</small><strong>${e(l(station.name))}</strong><small>${e(l(station.theme))}</small></span>${icon('chevron', 15)}</button>`).join('')}</div>
    </section>
    <footer class="site-footer">${t('循经识本草 · 文化探索与现场手作', 'The Herbal Trail · Cultural discovery and hands-on craft')}</footer>
  </div>`;
}

export function story(ctx) {
  const { t, data } = ctx;
  const steps = [
    ['book', t('观察四站', 'Explore four stops'), t('先做屏幕互动，再对照展台实物。', 'Start on screen, then compare the physical samples.')],
    ['bag', t('收好素材', 'Collect material cards'), t('把确认码交给工作人员。每次通过确认后，会获得一张素材卡。', 'Show your code to staff. Each confirmed stop adds a card to your backpack.')],
    ['spark', t('创作一件作品', 'Make something of your own'), t('选一条创作路线，和岐小草设计方案，再到现场完成。', 'Choose a workshop route, shape a plan with Qico and make it at the venue.')],
  ];
  return `<div class="wrap interior story-page">
    <div class="story-panel">
      <div class="story-copy">
        <div class="story-qico">${qicoMark(data.qicoAsset)}<span>${t('来自岐小草的邀请', 'An invitation from Qico')}</span></div>
        ${title(t(`你好，${data.visitor.nickname}。`, `Hello, ${data.visitor.nickname}.`), '', t('一颗红枣、一块茯苓、一片艾叶，还有一案老药具。今天，我们从看得见、摸得到的细节开始，读一读本草在中国生活里的故事。', 'A jujube, a piece of poria, a mugwort leaf and a set of old tools. We’ll start with things you can see up close, and follow their stories through everyday life in China.'))}
        ${action(t('打开探索地图', 'Open the trail map'), 'read-story', { end: 'arrow', id: 'read-story' })}
      </div>
      <div class="story-art">${img('hero', '', '', true)}${stamp('寻草')}</div>
    </div>
    <ol class="story-steps">${steps.map(([symbol, heading, description]) => `<li>${icon(symbol, 25)}<div><h2>${e(heading)}</h2><p>${e(description)}</p></div></li>`).join('')}</ol>
  </div>`;
}

export function home(ctx, explore = false) {
  const { data, t, l, to } = ctx;
  const count = Math.min(ctx.growth.level(data), stations.length);
  const next = stations[count];
  return `<div class="wrap interior home-page">
    ${explore ? title(t('本草探索', 'Explore the trail'), t('四站地图', 'FOUR-STATION MAP'), t('沿着地图依次完成数字观察与现场确认。', 'Follow the trail in order and have each in-person observation confirmed.'))
    : `<section class="home-banner">
      <div class="home-banner-copy"><p class="eyebrow with-line">${t('岐小草的旅行手记', 'QICO’S FIELD NOTES')}</p>
      <h1 id="page-title" tabindex="-1">${e(t(`你好，${data.visitor.nickname}`, `Welcome, ${data.visitor.nickname}`))}</h1>
      <p>${data.level >= 4 ? t('四站已走完。带上你的素材，故事在工坊继续。', 'Four stations complete. Take your materials into the workshop.') : t('跟着岐小草，循着四味本草的线索向前走。', 'Follow Qico through four small encounters with Chinese herbal heritage.')}</p>
      ${levelPill(data.level, l)}</div>
      <div class="home-banner-art">${img('hero', '', '', true)}${figure(data.qicoAsset, 'home-qico')}${stamp('循经')}</div>
    </section>`}
    <div class="home-grid">
      <section class="trail-panel surface">
        <div class="heading-row">${sectionTitle(t('探索地图', 'Trail map'), '')}<span class="count-label"><b>${count}<span>/4</span></b><small>${t('已确认站点', 'stations confirmed')}</small></span></div>
        ${progressBar(count, t('四站探索进度', 'Four-station progress'))}
        ${stationList(ctx)}
        <a class="final-stop ${data.level >= 4 ? 'open' : ''}" href="${to(data.certificate ? 'certificate' : 'workshop')}" data-link>
          <span class="final-icon">${icon(data.level >= 4 ? 'spark' : 'lock', 20)}</span><span><strong>${t('终章 · 本草创意工坊', 'Final chapter · Creative Workshop')}</strong><small>${data.level >= 4 ? t('已开放', 'Open') : t('集齐四张素材卡后开放', 'Opens after four material cards')}</small></span>${icon('chevron', 17)}
        </a>
      </section>
      <aside class="home-aside">
        ${next ? `<section class="surface next-panel"><span class="eyebrow">${t('继续探索', 'CONTINUE THE TRAIL')}</span><h2>${e(l(next.name))}</h2><p>${e(l(next.teaser))}</p>${link(t('前往当前站', 'Go to current stop'), to('stations/' + next.id), { end: 'arrow' })}</section>` : ''}
        <section class="surface bag-panel"><div class="heading-row">${sectionTitle(t('我的本草数字背包', 'My material cards'))}<span class="small-count">${data.cards.length}/4</span></div>
          ${cardStrip(ctx)}${link(t('打开心得与素材卡', 'Open the backpack'), to('backpack'), { variant: 'text', end: 'arrow' })}</section>
        <a class="extension-link" href="${to('regions')}" data-link>${icon('pin', 24)}<span><strong>${t('下一站中国', 'Next Stop China')}</strong><small>${t('沿着地域继续认识本草', 'Continue through China’s regions')}</small></span>${icon('chevron', 17)}</a>
      </aside>
    </div>
  </div>`;
}

export function backpack(ctx) {
  const { data, t, l, language, to } = ctx;
  return `<div class="wrap interior">
    ${title(t('我的本草数字背包', 'My herbal backpack'), t('沿途收藏', 'YOUR FIELD COLLECTION'), t('每通过一次现场确认，就获得一张素材卡。工坊会用到你收集的四站线索。', 'Each stop confirmed by staff adds a material card. The workshop draws on all four.'))}
    <div class="collection-grid">${stations.map((station, i) => {
      const card = ctx.cards.earned(data, station.id);
      return `<article class="collection-card surface ${card ? '' : 'not-earned'}">
        <div class="collection-art">${img(station.image)}<span class="asset-index">0${i + 1}</span></div>
        <div class="collection-copy"><h2>${e(l(station.card))}</h2><p>${card ? e(l(station.insight)) : t('等待对应站点的现场确认。', 'Awaiting confirmation at this stop.')}</p>
          ${card ? action(t('查看素材卡', 'Read material card'), 'material', { variant: 'outline', end: 'arrow', attrs: `data-id="${station.id}"` }) : link(t('查看站点', 'View station'), to('stations/' + station.id), { variant: 'text', end: 'chevron' })}
        </div></article>`;
    }).join('')}</div>
    <section class="surface growing">${sectionTitle(t('成长记录', 'Growth record'))}
      <ol class="growth-list">${levels.slice(1).map((level, i) => {
        const completed = i < data.level;
        const achievedAt = i === 4 ? data.certificate?.submittedAt : data.cards.find((card) => card.stationId === stations[i].id)?.earnedAt;
        return `<li class="${completed ? 'achieved' : ''}"><span>${completed ? icon('check', 16) : icon('lock', 16)}</span><b>LV.${i + 1}</b><strong>${e(l(level))}</strong><small>${date(achievedAt, language) || t('尚未达成', 'Still ahead')}</small></li>`;
      }).join('')}</ol></section>
  </div>`;
}

export function profile(ctx) {
  const { data, t, l, language, to } = ctx;
  const project = Object.values(data.projects).find((item) => item.confirmed || item.draft);
  const route = routes.find((item) => item.id === project?.routeId);
  return `<div class="wrap interior local-width">
    ${title(t('我的旅程', 'My visit'), t('游客档案', 'VISITOR RECORD'))}
    <section class="surface profile-hero"><div class="profile-icon">${icon('user', 29)}</div><div><h2>${e(data.visitor.nickname)}</h2>${levelPill(data.level, l)}<p>${t('入场', 'Started')} · ${date(data.visitor.enteredAt, language)}</p></div></section>
    <section class="surface settings">${sectionTitle(t('创作成果', 'My creation'))}
      ${data.certificate
        ? `<a class="record-link" href="${to('certificate')}" data-link><img src="${e(data.certificate.photos[0].url)}" alt=""><span><strong>${e(data.certificate.name)}</strong><small>${t('双语作品卡', 'Bilingual work card')}</small></span>${icon('chevron', 17)}</a>`
        : route ? link(t('继续创作', 'Continue making'), to('workshop/' + route.id + (project.confirmed ? '/make' : '/assistant')), { variant: 'outline', end: 'arrow' })
          : info(t('完成四站探索后，选一条创作路线。作品将在这里收藏。', 'After the four stops, choose a creative route. Your work will appear here.'), 'note', 'book')}
    </section>
    <section class="surface settings">${sectionTitle(t('活动与设置', 'Event and preferences'))}
      <div class="setting-line"><span>${t('显示语言', 'Display language')}</span><span class="button-row">
        ${action('中文', 'language', { variant: language === 'zh' ? 'primary' : 'outline', attrs: 'data-id="zh"' })}${action('English', 'language', { variant: language === 'en' ? 'primary' : 'outline', attrs: 'data-id="en"' })}</span></div>
      <div class="setting-line"><span>${t('活动批次', 'Event')} · ${e(data.activity.id)}</span>${action(t('二维码', 'QR code'), 'qr', { variant: 'outline', lead: 'qr' })}</div>
    </section>
    <div class="link-grid">
      <a class="extension-link" href="${to('regions')}" data-link>${icon('pin', 23)}<span><strong>${t('下一站中国', 'Next Stop China')}</strong><small>${data.favorites.length} ${t('个地区已收藏', 'saved regions')}</small></span>${icon('chevron', 17)}</a>
      <a class="extension-link" href="${to('souvenirs')}" data-link>${icon('bookmark', 23)}<span><strong>${t('文创与纪念', 'Souvenirs')}</strong><small>${t('带走一页本草', 'Take a page from the trail')}</small></span>${icon('chevron', 17)}</a>
    </div>
  </div>`;
}

export function nextChina(ctx) {
  const { data, t, l, to } = ctx;
  return `<div class="wrap interior">
    ${link(t('我的旅程', 'My visit'), to('me'), { variant: 'text back-link', lead: 'back' })}
    ${title(t('下一站中国', 'Next Stop China'), t('体验延伸', 'BEYOND THE TRAIL'), t('从四川平原到黔东南山地，本草的故事随地域展开。收藏你想继续了解的地方。', 'From the Sichuan plain to the mountains of Qiandongnan, these stories take shape in different places. Save the regions you want to explore.'))}
    <div class="region-grid">${regions.map((region) => {
      const saved = data.favorites.includes(region.id);
      return `<article class="region-card surface"><div class="region-image">${img(region.id, '')}</div><div class="region-copy"><h2>${e(l(region.name))}</h2><p class="region-feature">${e(l(region.feature))}</p><p>${e(l(region.description))}</p>
        <div class="button-row"><button class="button outline" aria-pressed="${saved}" data-action="favorite" data-id="${region.id}" id="fav-${region.id}">${icon(saved ? 'check' : 'bookmark', 17)}${saved ? t('已收藏', 'Saved') : t('收藏地区', 'Save region')}</button>
        <a class="button text" href="${e(region.source)}" target="_blank" rel="noopener noreferrer">${t('查看资料', 'Read more')}${icon('chevron', 15)}</a></div></div></article>`;
    }).join('')}</div>
  </div>`;
}

export function souvenirs(ctx) {
  const { data, t, l, to } = ctx;
  return `<div class="wrap interior">
    ${link(t('我的旅程', 'My visit'), to('me'), { variant: 'text back-link', lead: 'back' })}
    ${title(t('文创与纪念', 'Souvenirs'), t('留住这一程', 'REMEMBER THE TRAIL'))}
    <div class="souvenir-grid">
      <article class="surface souvenir-card"><div class="souvenir-mark">${figure(data.qicoAsset, 'souvenir-qico') || `<img src="${assetUrl('trail-mark.svg')}" alt="">`}</div><div><h2>${t('岐小草纪念徽章', 'Qico souvenir pin')}</h2><p>${t('活动文创展品，参观时可在服务台询问。', 'A workshop souvenir you can ask about at the venue.')}</p></div></article>
      <article class="surface souvenir-card">${img('design')}<div><h2>${t('四站主题收藏书签', 'Four-station bookmarks')}</h2><p>${t('在纸上记下果实、菌核、艾叶与药具。', 'Keep the fruit, fungus, leaf and tools between the pages.')}</p>${link(t('查看素材', 'View materials'), to('backpack'), { variant: 'text', end: 'arrow' })}</div></article>
      <article class="surface souvenir-card"><div class="souvenir-mark paper">${stamp('循经')}</div><div><h2>${t('个人探索纪念卡', 'My trail record')}</h2><p>${e(data.visitor.nickname)} · ${e(l(levels[data.level]))} · ${data.cards.length}/4</p>${link(t('查看成长记录', 'Open growth record'), to('backpack'), { variant: 'text', end: 'arrow' })}</div></article>
      <article class="surface souvenir-card">${data.certificate ? `<img src="${e(data.certificate.photos[0].url)}" alt="">` : img('sachet')}<div><h2>${t('个性化创作成果', 'My workshop creation')}</h2><p>${data.certificate ? e(data.certificate.name) : t('上传线下作品后会生成可下载的双语作品卡。', 'Upload your physical work to receive a bilingual card you can download.')}</p>
      ${link(data.certificate ? t('打开作品卡', 'Open work card') : t('前往工坊', 'Open workshop'), to(data.certificate ? 'certificate' : 'workshop'), { variant: 'text', end: 'arrow' })}</div></article>
    </div>
  </div>`;
}
