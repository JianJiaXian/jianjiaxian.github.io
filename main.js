'use strict';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const chinese = () => document.documentElement.lang === 'zh-Hant';
const t = (en, zh) => chinese() ? zh : en;
const viewer = $('#viewer');
const content = $('#viewer-content');
const nav = $$('nav a[href^="#"]');
const sections = $$('.view');

function title() {
  const active = $('nav a[aria-current="page"]');
  const heading = active.hash === '#about' ? t('Computer Vision & Medical AI','電腦視覺與醫療人工智慧') :
    active.querySelector(chinese() ? '.zh' : '.en').textContent;
  document.title = t('Jia-Xian Jian 簡嘉賢','簡嘉賢 Jia-Xian Jian') + ' — ' + heading;
}
function setLanguage(zh) {
  document.documentElement.lang = zh ? 'zh-Hant' : 'en';
  const toggle = $('#language');
  toggle.lang = zh ? 'en' : 'zh-Hant';
  toggle.textContent = t('中文', 'EN');
  toggle.setAttribute('aria-label', t('切換為繁體中文','Switch to English'));
  $('nav').setAttribute('aria-label',t('Main','主選單'));
  $('#close').setAttribute('aria-label', t('Close','關閉'));
  $('.skip').textContent = t('Skip to content','跳至主要內容');
  $$('[data-info]').forEach(b => infoLabel(b));
  try { localStorage.setItem('jj-lang', document.documentElement.lang); } catch {}
  title();
}
$('#language').onclick = () => setLanguage(!chinese());
let pref;
try { pref = localStorage.getItem('jj-lang'); } catch {}
setLanguage(pref === 'zh-Hant');

// Keep links to the original research section and individual papers working.
function navigate(initial = false) {
  const hash = location.hash.slice(1);
  const target = document.getElementById(hash === 'research' ? 'publications' : hash);
  if (hash === 'main') {
    $('#main').focus();
    return;
  }
  const current = target?.closest('.view') || $('#about');
  sections.forEach(section => { section.hidden = section !== current; });
  for (const a of nav) {
    if (a.hash === '#' + current.id) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  document.body.dataset.page = current.id;
  title();
  if (viewer.open) viewer.close();
  const detail = target && target !== current && current.contains(target) && !['rowavemed','ncku'].includes(target.id);
  if (detail) {
    target.scrollIntoView({block:'start'});
    if (!initial && target.tabIndex === -1) target.focus({preventScroll:true});
  } else {
    window.scrollTo(0,0);
    if (!initial) current.focus({preventScroll:true});
  }
}
window.addEventListener('hashchange', () => navigate());
document.addEventListener('click', event => {
  const a = event.target.closest('a[href^="#"]');
  if (a && a.hash === location.hash && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    navigate();
  }
});
navigate(true);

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
  viewer.showModal();
  viewer.scrollTop = 0;
}
const captions = {
  miccai: ['MICCAI 2026, Strasbourg, France', 'MICCAI 2026，法國史特拉斯堡'],
  cvpr: ['CVPR 2026, Denver, Colorado', 'CVPR 2026，美國丹佛']
};
$$('[data-image], [data-photo]').forEach(b => {
  b.onclick = () => {
    const img = new Image();
    img.src = b.querySelector('img').src;
    img.alt = b.dataset.photo ? t(...captions[b.dataset.photo]) : b.querySelector('img').alt;
    show(img.alt, img);
  };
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
