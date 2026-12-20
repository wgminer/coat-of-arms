import './style.css';
import {
  ARMS,
  FILTER_LABELS,
  getEraLabel,
  getEraOrder,
  getRegionLabel,
  getRegionOrder,
  labelToRegionId,
} from './data.js';
import { CREDITS } from './credits.js';
import { createZoom } from './zoom.js';

const escapeHtml = (value) =>
  value.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const slugOf = (arm) => arm.src.split('/').pop().replace(/\.png$/, '');
const asset = (folder, arm) => `${import.meta.env.BASE_URL}${folder}/${slugOf(arm)}.webp`;

function creditHtml(arm) {
  const { author, license, licenseUrl, source } = CREDITS[arm.file];
  const link = (url, label) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const name = escapeHtml(license);
  return `${escapeHtml(author)}. ${licenseUrl ? link(licenseUrl, name) : name}. ${link(source, 'Original file')}`;
}

const state = {
  filter: 'All',
  shuffled: false,
  index: -1,
  list: [],
};

const app = document.querySelector('#app');

app.innerHTML = `
  <header class="header" id="header">
    <h1 class="title">Coats of Arms</h1>
    <div class="controls">
      <div class="chips" id="chips"></div>
      <button class="shuffle-btn" id="shuffle-btn" type="button" aria-pressed="false">
        Shuffle
      </button>
    </div>
  </header>
  <p class="intro">92 coats of arms from Europe, the Americas, Asia, and Africa. Each has a date and a short note on its history. Select one to zoom in.</p>
  <main class="grid" id="grid" aria-live="polite"></main>
  <footer class="footer">
    <p>Every image comes from Wikimedia Commons, resized and converted to WebP. Many are under Creative Commons licenses, so each artist is credited in the viewer and below. Images under a ShareAlike license stay under that license here.</p>
    <details class="credits">
      <summary>Image credits</summary>
      <ul>${ARMS.map((arm) => `<li>${escapeHtml(arm.title)}: ${creditHtml(arm)}</li>`).join('')}</ul>
    </details>
  </footer>
  <div class="viewer" id="viewer" role="dialog" aria-modal="true" aria-labelledby="viewer-title" hidden>
    <div class="viewer-stage" id="viewer-stage">
      <img class="viewer-image" id="viewer-image" alt="" draggable="false" />
      <p class="viewer-status" id="viewer-status" role="status"></p>
    </div>
    <div class="viewer-tools">
      <button id="zoom-out" type="button" aria-label="Zoom out">&minus;</button>
      <button id="zoom-reset" type="button" aria-label="Fit to screen">Fit</button>
      <button id="zoom-in" type="button" aria-label="Zoom in">+</button>
    </div>
    <button class="viewer-close" id="viewer-close" type="button" aria-label="Close">&times;</button>
    <aside class="viewer-info">
      <p class="viewer-meta" id="viewer-meta"></p>
      <h2 class="viewer-title" id="viewer-title"></h2>
      <p class="viewer-blurb" id="viewer-blurb"></p>
      <p class="viewer-credit" id="viewer-credit"></p>
      <div class="viewer-nav">
        <button id="viewer-prev" type="button">Previous</button>
        <button id="viewer-next" type="button">Next</button>
      </div>
    </aside>
  </div>
`;

const header = document.getElementById('header');
const chipsEl = document.getElementById('chips');
const shuffleBtn = document.getElementById('shuffle-btn');
const gridEl = document.getElementById('grid');
const $ = (id) => document.getElementById(id);
const viewer = $('viewer');
const viewerImage = $('viewer-image');
const viewerStatus = $('viewer-status');
const zoom = createZoom($('viewer-stage'), viewerImage);
let opener = null;

function getFilteredArms() {
  if (state.filter === 'All') return [...ARMS];
  const regionId = labelToRegionId(state.filter);
  return ARMS.filter((arm) => arm.region === regionId);
}

function sortArms(arms) {
  if (state.shuffled) {
    const copy = [...arms];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  if (state.filter === 'All') {
    return [...arms].sort((a, b) => {
      const byRegion = getRegionOrder(a.region) - getRegionOrder(b.region);
      return byRegion !== 0 ? byRegion : a.dateSort - b.dateSort;
    });
  }

  return [...arms].sort((a, b) => {
    const byEra = getEraOrder(a.era) - getEraOrder(b.era);
    return byEra !== 0 ? byEra : a.dateSort - b.dateSort;
  });
}

// The most elaborate drawings, shown first because they reward zooming in.
const INTRICATE = [
  'greater-coat-of-arms-of-sweden',
  'coat-of-arms-of-the-russian-empire',
  'grand-royal-coat-of-arms-of-france-navarre-1',
  'great-royal-coat-of-arms-of-the-two-sicilies',
  'royal-coat-of-arms-of-denmark',
  'coat-of-arms-of-canada',
  'greater-coat-of-arms-of-the-grand-duke-of-luxembourg-2000',
  'royal-coat-of-arms-of-the-united-kingdom',
];

function getVisibleList() {
  const list = sortArms(getFilteredArms());
  if (state.filter !== 'All' || state.shuffled) return list;
  const picks = INTRICATE.map((slug) => list.find((arm) => slugOf(arm) === slug)).filter(Boolean);
  return [...picks.map((arm) => ({ ...arm, pick: true })), ...list.filter((arm) => !picks.includes(arm))];
}

function getDivider(arm) {
  if (state.shuffled) return null;
  if (arm.pick) return { key: 'intricate', label: 'Most intricate' };
  if (state.filter === 'All') {
    return { key: arm.region, label: getRegionLabel(arm.region) };
  }
  return { key: arm.era, label: getEraLabel(arm.era) };
}

function renderChips() {
  chipsEl.innerHTML = FILTER_LABELS.map(
    (label) => `
      <button
        class="chip${state.filter === label ? ' chip--active' : ''}"
        type="button"
        data-filter="${label}"
      >${label}</button>
    `
  ).join('');
}

function renderTile(arm, index) {
  const meta = arm.subtitle ? `${arm.subtitle} · ${arm.dateSort}` : `${arm.dateSort}`;
  return `
    <article class="tile" data-index="${index}" tabindex="0">
      <div class="tile-image-wrap">
        <img class="tile-image" src="${asset('thumbs', arm)}" alt="${arm.title}" loading="lazy" />
      </div>
      <p class="tile-caption">
        <span class="tile-title">${arm.title}</span>
        <span class="tile-meta">${meta}</span>
      </p>
    </article>
  `;
}

function renderGrid() {
  const list = getVisibleList();
  state.list = list;
  let lastDividerKey = null;
  const parts = [];

  list.forEach((arm, index) => {
    const divider = getDivider(arm);
    if (divider && divider.key !== lastDividerKey) {
      parts.push(`<div class="era-divider">${divider.label}</div>`);
      lastDividerKey = divider.key;
    }
    parts.push(renderTile(arm, index));
  });

  gridEl.classList.add('grid--fade');
  gridEl.innerHTML = parts.join('');
  requestAnimationFrame(() => gridEl.classList.remove('grid--fade'));
}

function openViewer(index) {
  const arm = state.list[index];
  if (!arm) return;
  if (viewer.hidden) opener = document.activeElement;
  state.index = index;
  viewer.hidden = false;
  document.documentElement.classList.add('viewer-open');

  // Show the small image at once, then swap in the large one without moving the view.
  viewerImage.alt = arm.title;
  zoom.load(asset('thumbs', arm));
  viewerStatus.textContent = 'Loading detail';
  const large = new Image();
  large.onload = () => {
    if (state.list[state.index] !== arm || viewer.hidden) return;
    zoom.upgrade(large);
    viewerStatus.textContent = '';
  };
  large.onerror = () => {
    if (state.list[state.index] === arm) viewerStatus.textContent = 'The detailed image did not load.';
  };
  large.src = asset('large', arm);

  $('viewer-meta').textContent = getEraLabel(arm.era);
  $('viewer-title').textContent = arm.title;
  $('viewer-blurb').textContent = arm.blurb;
  $('viewer-credit').innerHTML = `Drawn by ${creditHtml(arm)}`;
  history.replaceState(null, '', `#${slugOf(arm)}`);
  $('viewer-close').focus({ preventScroll: true });
}

function closeViewer() {
  viewer.hidden = true;
  state.index = -1;
  document.documentElement.classList.remove('viewer-open');
  history.replaceState(null, '', location.pathname + location.search);
  opener?.focus?.({ preventScroll: true });
}

const step = (delta) => openViewer((state.index + delta + state.list.length) % state.list.length);

chipsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-filter]');
  if (!btn) return;
  state.filter = btn.dataset.filter;
  renderChips();
  renderGrid();
});

shuffleBtn.addEventListener('click', () => {
  state.shuffled = !state.shuffled;
  shuffleBtn.setAttribute('aria-pressed', String(state.shuffled));
  shuffleBtn.textContent = state.shuffled ? 'Chronological' : 'Shuffle';
  renderGrid();
});

gridEl.addEventListener('click', (e) => {
  const tile = e.target.closest('.tile');
  if (!tile) return;
  openViewer(Number(tile.dataset.index));
});

gridEl.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const tile = e.target.closest('.tile');
  if (!tile) return;
  e.preventDefault();
  openViewer(Number(tile.dataset.index));
});

$('viewer-close').addEventListener('click', closeViewer);
$('viewer-prev').addEventListener('click', () => step(-1));
$('viewer-next').addEventListener('click', () => step(1));
$('zoom-in').addEventListener('click', () => zoom.by(1.6));
$('zoom-out').addEventListener('click', () => zoom.by(1 / 1.6));
$('zoom-reset').addEventListener('click', zoom.fit);

document.addEventListener('keydown', (e) => {
  if (viewer.hidden || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape') closeViewer();
  else if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === 'ArrowRight') step(1);
  else if (e.key === '+' || e.key === '=') zoom.by(1.6);
  else if (e.key === '-') zoom.by(1 / 1.6);
  else if (e.key === '0') zoom.fit();
  else if (e.key === 'Tab') {
    // Keep focus inside the dialog.
    const items = [...viewer.querySelectorAll('button, a[href]')];
    const edge = e.shiftKey ? items[0] : items.at(-1);
    if (document.activeElement === edge) {
      e.preventDefault();
      (e.shiftKey ? items.at(-1) : items[0]).focus();
    }
  }
});

window.addEventListener(
  'scroll',
  () => {
    header.classList.toggle('header--scrolled', window.scrollY > 8);
  },
  { passive: true }
);

renderChips();
renderGrid();

const linked = state.list.findIndex((arm) => slugOf(arm) === location.hash.slice(1));
if (linked >= 0) openViewer(linked);
