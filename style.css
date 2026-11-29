:root {
  --bg: #f6f5f2;
  --card: #ffffff;
  --ink: #161616;
  --muted: #8a8a8a;
  --line: #e7e5e0;
  --soft: #fafaf8;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: var(--bg);
  color: var(--ink);
  font-family: system-ui, -apple-system, "Malgun Gothic", sans-serif;
  line-height: 1.5;
}

a { color: inherit; text-decoration: none; }

/* 상단 바 */
.topbar {
  position: sticky;
  top: 0;
  z-index: 5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 5vw;
  background: rgba(246, 245, 242, 0.9);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--line);
}
.topbar h1 { font-size: 18px; letter-spacing: 2px; }
.topbar h1 span { font-weight: 400; }
nav { display: flex; gap: 16px; font-size: 14px; color: var(--muted); }
nav a:hover { color: var(--ink); }

/* 레이아웃 */
main {
  max-width: 960px;
  margin: 0 auto;
  padding: 28px 5vw;
  display: grid;
  gap: 20px;
}

.card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 22px;
}
.card h2 {
  font-size: 17px;
  margin-bottom: 16px;
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.card h2 small { font-size: 13px; color: var(--muted); font-weight: 400; }
.card h3 { font-size: 14px; margin: 20px 0 10px; color: var(--muted); }

/* 입력 */
input, select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  font-size: 14px;
  background: #fff;
  color: var(--ink);
  font-family: inherit;
}
input:focus, select:focus { outline: none; border-color: var(--ink); }

.form { display: grid; gap: 12px; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
.row { display: flex; gap: 8px; }
.row input { flex: 1; }

/* 버튼 */
.btn, .chip, .del {
  border-radius: 999px;
  cursor: pointer;
  font-size: 13px;
  font-family: inherit;
  transition: 0.2s;
}
.btn { background: var(--ink); color: #fff; border: none; padding: 11px 18px; }
.btn:hover { opacity: 0.85; }
.chip { background: #f1f0ec; border: none; padding: 7px 14px; color: var(--muted); }
.chip.on { background: var(--ink); color: #fff; }
.del { background: none; border: 1px solid var(--line); color: var(--muted); padding: 4px 10px; }
.del:hover { border-color: #c33; color: #c33; }

/* 사진 업로드 */
.photo-drop {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 160px;
  border: 1.5px dashed #cfcdc7;
  border-radius: 14px;
  cursor: pointer;
  overflow: hidden;
  background: var(--soft);
  color: var(--muted);
  font-size: 14px;
}
.photo-drop img { max-height: 220px; object-fit: contain; }

/* 옷장 */
.filters { display: grid; gap: 10px; margin-bottom: 16px; }
.chips { display: flex; gap: 6px; flex-wrap: wrap; }
.items { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }
.item {
  border: 1px solid var(--line);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.item img { width: 100%; aspect-ratio: 3 / 4; object-fit: contain; background: var(--soft); }
.meta { display: flex; flex-direction: column; gap: 2px; padding: 10px; font-size: 13px; }
.meta span { color: var(--muted); font-size: 12px; }
.item .del { margin: 0 10px 10px; align-self: flex-start; }

/* 코디 */
.slots { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.slots label { display: grid; gap: 6px; font-size: 13px; color: var(--muted); }
.preview { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 16px 0; }
.slot {
  aspect-ratio: 3 / 4;
  border: 1px dashed #cfcdc7;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--soft);
  color: var(--muted);
  font-size: 13px;
}
.slot img { width: 100%; height: 100%; object-fit: contain; }

.outfits { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
.outfit { border: 1px solid var(--line); border-radius: 12px; padding: 12px; display: grid; gap: 10px; }
.thumbs { display: flex; gap: 6px; }
.thumbs img {
  width: 25%;
  aspect-ratio: 3 / 4;
  object-fit: contain;
  background: var(--soft);
  border-radius: 8px;
}
.outfit .meta { padding: 0; flex-direction: row; justify-content: space-between; align-items: center; }

.empty { color: var(--muted); font-size: 13px; padding: 12px 0; grid-column: 1 / -1; }

footer { text-align: center; color: var(--muted); font-size: 12px; padding: 20px; }

/* 모바일 */
@media (max-width: 600px) {
  nav { display: none; }
  .grid3, .slots, .preview { grid-template-columns: 1fr 1fr; }
}
