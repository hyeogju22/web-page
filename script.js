const KEY = 'myCloset.v1';
const state = JSON.parse(localStorage.getItem(KEY) || 'null') || { items: [], outfits: [] };

const $ = id => document.getElementById(id);
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const esc = s => String(s).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const CATS = ['상의', '하의', '아우터', '신발'];
const COLORS = ['검정', '흰색', '회색', '베이지', '브라운', '네이비', '파랑', '초록', '빨강', '분홍', '노랑', '기타'];
const SEASONS = ['봄', '여름', '가을', '겨울', '사계절'];

// 코디 슬롯: 셀렉트 id와 연결된 분류
const SLOT_IDS = {
  top: ['sTop', '상의'],
  bottom: ['sBottom', '하의'],
  outer: ['sOuter', '아우터'],
  shoes: ['sShoes', '신발']
};

let photoData = '';
let catFilter = '전체';

function fillSelect(el, list, placeholder) {
  el.innerHTML = `<option value="">${placeholder}</option>` +
    list.map(v => `<option>${v}</option>`).join('');
}

/* 사진 압축: 용량을 줄여 localStorage에 많이 담을 수 있게 함 */
function compress(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const max = 400;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ---------- 옷장 ---------- */
function renderChips() {
  $('catChips').innerHTML = ['전체', ...CATS].map(c =>
    `<button type="button" class="chip ${c === catFilter ? 'on' : ''}" data-cat="${c}">${c}</button>`
  ).join('');
}

function renderCloset() {
  const color = $('filterColor').value;
  const season = $('filterSeason').value;
  const list = state.items.filter(i =>
    (catFilter === '전체' || i.category === catFilter) &&
    (!color || i.color === color) &&
    (!season || i.season === season)
  );
  $('count').textContent = `${state.items.length}벌`;
  $('closetGrid').innerHTML = list.map(i => `
    <div class="item">
      <img src="${i.img}" alt="${esc(i.name)}">
      <div class="meta">
        <strong>${esc(i.name)}</strong>
        <span>${i.category} · ${i.color} · ${i.season}</span>
      </div>
      <button type="button" class="del" data-act="delItem" data-id="${i.id}">삭제</button>
    </div>`).join('') || '<p class="empty">조건에 맞는 옷이 없어요</p>';
}

/* ---------- 코디 ---------- */
function fillSlots() {
  for (const [elId, cat] of Object.values(SLOT_IDS)) {
    const sel = $(elId);
    const prev = sel.value;
    sel.innerHTML = '<option value="">선택 안 함</option>' +
      state.items.filter(i => i.category === cat)
        .map(i => `<option value="${i.id}">${esc(i.name)}</option>`).join('');
    sel.value = prev;
  }
  renderPreview();
}

function renderPreview() {
  $('outfitPreview').innerHTML = Object.values(SLOT_IDS).map(([elId, cat]) => {
    const item = state.items.find(i => i.id === $(elId).value);
    return `<div class="slot">${item ? `<img src="${item.img}" alt="">` : cat}</div>`;
  }).join('');
}

function renderOutfits() {
  $('outfitList').innerHTML = state.outfits.map(o => {
    const imgs = Object.keys(SLOT_IDS)
      .map(k => state.items.find(i => i.id === o[k]))
      .filter(Boolean);
    return `
    <div class="outfit">
      <div class="thumbs">
        ${imgs.map(i => `<img src="${i.img}" alt="">`).join('') || '<span class="empty">비어 있음</span>'}
      </div>
      <div class="meta">
        <strong>${esc(o.name)}</strong>
        <button type="button" class="del" data-act="delOutfit" data-id="${o.id}">삭제</button>
      </div>
    </div>`;
  }).join('') || '<p class="empty">저장된 코디가 없어요</p>';
}

function renderAll() {
  renderCloset();
  fillSlots();
  renderOutfits();
}

/* ---------- 이벤트 ---------- */
$('photo').addEventListener('change', async e => {
  const file = e.target.files[0];
  if (!file) return;
  photoData = await compress(file);
  $('preview').src = photoData;
  $('preview').hidden = false;
  $('photoLabel').hidden = true;
});

$('itemForm').addEventListener('submit', e => {
  e.preventDefault();
  if (!photoData) return alert('사진을 선택해 주세요.');
  state.items.push({
    id: uid(),
    name: $('name').value.trim(),
    category: $('category').value,
    color: $('color').value,
    season: $('season').value,
    img: photoData
  });
  photoData = '';
  e.target.reset();
  $('preview').hidden = true;
  $('photoLabel').hidden = false;
  save();
  renderAll();
});

$('outfitForm').addEventListener('submit', e => {
  e.preventDefault();
  const picks = {};
  for (const [key, [elId]] of Object.entries(SLOT_IDS)) picks[key] = $(elId).value;
  if (!Object.values(picks).some(Boolean)) return alert('옷을 하나 이상 골라 주세요.');
  state.outfits.push({ id: uid(), name: $('outfitName').value.trim(), ...picks });
  $('outfitName').value = '';
  Object.values(SLOT_IDS).forEach(([elId]) => { $(elId).value = ''; });
  save();
  renderAll();
});

Object.values(SLOT_IDS).forEach(([elId]) => $(elId).addEventListener('change', renderPreview));
$('filterColor').addEventListener('change', renderCloset);
$('filterSeason').addEventListener('change', renderCloset);

document.addEventListener('click', e => {
  const chip = e.target.closest('[data-cat]');
  if (chip) {
    catFilter = chip.dataset.cat;
    renderChips();
    renderCloset();
    return;
  }

  const el = e.target.closest('[data-act]');
  if (!el) return;
  const { act, id } = el.dataset;

  if (act === 'delItem') {
    state.items = state.items.filter(i => i.id !== id);
    // 삭제한 옷이 들어 있던 코디 슬롯은 비움
    state.outfits.forEach(o => {
      for (const k of Object.keys(SLOT_IDS)) if (o[k] === id) o[k] = '';
    });
  } else if (act === 'delOutfit') {
    state.outfits = state.outfits.filter(o => o.id !== id);
  } else {
    return;
  }

  save();
  renderAll();
});

/* ---------- 초기화 ---------- */
fillSelect($('category'), CATS, '분류');
fillSelect($('color'), COLORS, '색상');
fillSelect($('season'), SEASONS, '계절');
fillSelect($('filterColor'), COLORS, '전체 색상');
fillSelect($('filterSeason'), SEASONS, '전체 계절');
renderChips();
renderAll();
