'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const chinese = () => document.documentElement.lang === 'zh-Hant';
const t = (en, zh) => chinese() ? zh : en;
const viewer = $('#viewer');
const content = $('#viewer-content');
const topic = $('#topic');
const first = $('#first');
const papers = $$('.paper');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let playing = !reducedMotion.matches;
let language;
try {
  language = localStorage.getItem('jj-lang');
  if (localStorage.getItem('jj-gifs') === 'off') playing = false;
} catch {}

function filter() {
  let count = 0;
  for (const item of papers) {
    const relevant = topic.value === 'all' || item.dataset.topics.split(' ').includes(topic.value);
    item.hidden = !relevant || (first.checked && item.dataset.first !== 'yes');
    if (!item.hidden) count++;
  }
  $('#poster-heading').hidden = $('#bsmad').hidden;
  $('#none').hidden = count > 0;
  $('#count').textContent = t(count + ' matching works', '符合的研究成果共 ' + count + ' 項');
}
function clearFilters() {
  first.checked = false;
  topic.value = 'all';
  filter();
}
topic.onchange = first.onchange = filter;
$('#reset').onclick = () => { clearFilters(); topic.focus(); };

function updateMotion() {
  for (const img of $$('img[data-gif]')) {
    const src = playing ? img.dataset.gif : img.dataset.still;
    if (img.getAttribute('src') !== src) img.src = src;
  }
  for (const button of $$('.motion')) {
    const action = playing ? t('Pause GIFs','暫停 GIF') : t('Play GIFs','播放 GIF');
    const icon = playing ? 'pause' : 'play';
    button.innerHTML = '<svg aria-hidden="true" class="ico"><use href="#icon-' + icon + '"></use></svg>' + action;
    button.onclick = () => {
      playing = !playing;
      try { localStorage.setItem('jj-gifs', playing ? 'on' : 'off'); } catch {}
      updateMotion();
    };
  }
}
reducedMotion.addEventListener('change', event => {
  if (event.matches) { playing = false; updateMotion(); }
});
for (const img of $$('.figure img')) {
  img.dataset.en = img.alt;
  img.dataset.still = img.getAttribute('src');
  img.addEventListener('error', () => {
    if (img.dataset.gif && img.getAttribute('src') === img.dataset.gif) {
      img.src = img.dataset.still;
    }
  });
}

const photoTitles = {
  miccai: ['MICCAI 2026 · Strasbourg, France', 'MICCAI 2026 · 法國史特拉斯堡'],
  cvpr: ['CVPR 2026 · Denver, Colorado', 'CVPR 2026 · 美國丹佛'],
  aicrv: ['AI/CRV 2026 · Simon Fraser University, Canada', 'AI/CRV 2026 · 加拿大西門菲莎大學'],
  micron: ['Micron MIMORY Awards · Silver · April 30, 2026', '美光半導體創新應用競賽銀獎 · 2026 年 4 月 30 日']
};
function setLanguage(zh) {
  document.documentElement.lang = zh ? 'zh-Hant' : 'en';
  const toggle = $('#language');
  toggle.lang = zh ? 'en' : 'zh-Hant';
  toggle.textContent = t('中文', 'EN');
  toggle.setAttribute('aria-label', t('切換為繁體中文','Switch to English'));
  $('nav').setAttribute('aria-label',t('Main','主選單'));
  $('#close').setAttribute('aria-label', t('Close','關閉'));
  $('.skip').textContent = t('Skip to content','跳至主要內容');
  topic.setAttribute('aria-label',t('Research topic','研究主題'));
  for (const option of topic.options) option.textContent = t(option.dataset.en, option.dataset.zh);
  for (const button of $$('.figure')) {
    const img = button.querySelector('img');
    img.alt = t(img.dataset.en, img.dataset.zh);
    button.setAttribute('aria-label', t('View image. ', '檢視圖片。') + img.alt);
    button.title = t('Enlarge image', '放大圖片');
  }
  for (const button of $$('[data-photo]')) {
    button.setAttribute('aria-label', t('View photo from ', '查看照片 ') + t(...photoTitles[button.dataset.photo]));
  }
  $$('[data-info]').forEach(infoLabel);
  try { localStorage.setItem('jj-lang', document.documentElement.lang); } catch {}
  document.title = t('Jia-Xian Jian 簡嘉賢 — Computer Vision & GPU Inference','簡嘉賢 Jia-Xian Jian — 電腦視覺與 GPU 推論最佳化');
  updateMotion();
  filter();
}
$('#language').onclick = () => {
  // Preserve the reader's position in the list when switching languages.
  const current = $$('.paper, .news li, .role, .award, #conferences').find(
    item => !item.hidden && item.getBoundingClientRect().bottom > 80);
  const offset = current?.getBoundingClientRect().top;
  setLanguage(!chinese());
  if (current && offset <= 100) window.scrollBy(0, current.getBoundingClientRect().top - offset);
};
$('.controls').hidden = false;
setLanguage(language === 'zh-Hant');

function navigate() {
  if (viewer.open) viewer.close();
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  if (target.closest('.paper')?.hidden || (target.id === 'poster-heading' && target.hidden)) clearFilters();
  if (target.classList.contains('summary') && target.hidden) {
    target.closest('.paper').querySelector('[data-info]').click();
  }
  target.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange', navigate);
document.addEventListener('click', event => {
  const a = event.target.closest('a[href^="#"]');
  if (a && a.hash === location.hash && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    navigate();
  }
});

const nav = $$('nav a[href^="#"]');
function markSection() {
  const active = nav.filter(link => $(link.hash).getBoundingClientRect().top <= 120).pop();
  for (const a of nav) {
    if (a === active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', markSection, {passive:true});
markSection();

function infoLabel(b) {
  const expanded = b.getAttribute('aria-expanded') === 'true';
  b.textContent = expanded ? t('Hide details','收起詳情') : t('Study details','研究詳情');
}
$$('[data-info]').forEach(b => {
  b.onclick = () => {
    const panel = document.getElementById(b.getAttribute('aria-controls'));
    panel.hidden = !panel.hidden;
    b.setAttribute('aria-expanded', String(!panel.hidden));
    infoLabel(b);
  };
});

function show(heading, node) {
  $('#viewer-title').textContent = heading;
  content.replaceChildren(node);
  if (!viewer.open) viewer.showModal();
  else $('#close').focus({preventScroll:true});
  viewer.scrollTop = 0;
}
const captions = {
  ...photoTitles,
  swimmers: ['Underwater recognition results · Fig. 7', '水下動作辨識結果 · 圖 7'],
  lpt: ['Vocal cord tracking · Fig. 3','聲帶追蹤比較 · 圖 3'],
};
$$('[data-image], [data-photo]').forEach(b => {
  b.onclick = () => {
    const img = new Image();
    img.src = b.dataset.photo ? b.querySelector('img').src : 'figures/' + b.dataset.image + '-results.webp';
    img.alt = t(...captions[b.dataset.photo || b.dataset.image]);
    show(img.alt, img);
  };
});
function showMethod(button) {
  const image = new Image();
  const data = button.dataset;
  const title = t(data.name, data.nameZh);
  image.src = data.method;
  image.alt = title;
  const figure = document.createElement('figure');
  const actions = document.createElement('figcaption');
  const inspect = document.createElement('a');
  inspect.href = image.src;
  inspect.target = '_blank';
  inspect.rel = 'noopener';
  inspect.textContent = t('Full size ↗', '原始尺寸 ↗');
  const results = document.createElement('button');
  results.className = 'copy';
  results.textContent = button.classList.contains('method-cover') ?
    button.closest('article').querySelector('[data-observations] ' + t('.en','.zh')).textContent :
    (button.querySelector('[data-gif]') ? t('Watch demo', '觀看動態展示') : t('View examples', '檢視案例'));
  results.onclick = () => showObservations(button);
  actions.append(inspect, results);
  figure.append(image, actions);
  show(title + t(' · Fig. ', ' · 圖 ') + data.fig, figure);
}
function showObservations(button) {
    const img = button.querySelector('img').cloneNode();
    img.removeAttribute('height');
    img.removeAttribute('width');
    const heading = button.classList.contains('method-cover') ?
      button.closest('article').querySelector('[data-observations] ' + t('.en','.zh')).textContent : img.alt;
    const figure = document.createElement('figure');
    const caption = document.createElement('figcaption');
    const note = document.createElement('span');
    const credit = document.createElement('a');
    const context = button.querySelector('.description ' + t('.en', '.zh')).textContent;
    note.append(context);
    credit.href = button.dataset.link;
    credit.textContent = button.dataset.credit + ' ↗';
    credit.className = 'credit';
    credit.target = '_blank';
    credit.rel = 'noopener';
    note.append(credit);
    if (button.dataset.large) img.src = button.dataset.large;
    img.alt = context;
    caption.append(note);
    figure.append(img, caption);
    if (button.dataset.method) {
      const method = document.createElement('button');
      method.className = 'copy';
      method.textContent = t(button.dataset.name, button.dataset.nameZh);
      method.onclick = () => showMethod(button);
      caption.append(method);
    }
    if (img.dataset.gif) {
      figure.className = 'animated';
      const toggle = document.createElement('button');
      toggle.className = 'motion';
      caption.append(toggle);
    }
    if (button.dataset.view === 'swimmers') {
      const controls = document.createElement('div');
      controls.className = 'angles';
      const front = [img.dataset.still, img.dataset.gif];
      const side = ['figures/swimmers-side.webp', 'figures/swimmers-side.gif'];
      for (const [i, sources] of [front, side].entries()) {
        const angle = document.createElement('button');
        angle.textContent = i === 0 ? t('Front view','正面') : t('Side view','側面');
        angle.setAttribute('aria-pressed', String(i === 0));
        angle.onclick = () => {
          for (const other of controls.children) other.setAttribute('aria-pressed', String(other === angle));
          [img.dataset.still, img.dataset.gif] = sources;
          updateMotion();
        };
        controls.append(angle);
      }
      figure.insertBefore(controls, caption);
    }
    if (['gear','capsule','engraving'].includes(button.dataset.view)) figure.className = 'photo';
    show(heading, figure);
    updateMotion();
}
$$('[data-view]').forEach(button => {
  button.onclick = () => button.classList.contains('method-cover') ? showMethod(button) : showObservations(button);
});
$$('[data-approach]').forEach(b => {
  b.onclick = () => showMethod(b.closest('article').querySelector('[data-view]'));
});
$$('[data-observations]').forEach(b => {
  b.onclick = () => showObservations(b.closest('article').querySelector('[data-view]'));
});
$$('[data-cite]').forEach(b => {
  b.onclick = () => {
    const pre = document.createElement('pre');
    pre.tabIndex = 0;
    pre.textContent = $('#bib-' + b.dataset.cite).content.textContent;
    show('BibTeX', pre);
    const copy = document.createElement('button');
    copy.className = 'copy';
    copy.setAttribute('aria-live','polite');
    copy.textContent = t('Copy citation', '複製引用資料');
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent);
        copy.textContent = t('Copied','已複製');
      } catch {
        const range = document.createRange();
        range.selectNodeContents(pre);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        copy.textContent = t('Text selected. Press Ctrl+C or ⌘C.', '已選取文字，請按複製');
      }
    };
    content.append(copy);
  };
});
$('#close').onclick = () => viewer.close();
viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
viewer.onclose = () => content.replaceChildren();
// Linked study details need their expand handlers before the first navigation.
if (location.hash) navigate();
