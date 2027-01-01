/* ❄️ 설아 앱 터치 눈송이 효과
   - 화면을 터치·탭·클릭하면 그 자리에 눈송이(❄️)와 반짝임(✨)이 퍼져요.
   - 가끔(12%) 희귀 얼음 보석(💎)이 얼음 고리와 함께 섞여 나와요.
   - 클릭·스크롤을 가리지 않도록 전부 pointer-events:none, 조각은 애니메이션이 끝나면 스스로 사라져요.
   - prefers-reduced-motion: reduce 이면 켜지지 않아요.
   - localStorage 등 저장소는 읽지도 쓰지도 않아요. */
(() => {
  "use strict";

  const GEM_CHANCE = 0.12;   // 희귀 얼음 보석 확률 (약 10~15%)
  const MIN_GAP    = 60;     // 연속 탭 사이 최소 간격(ms)
  const MAX_LIVE   = 64;     // 화면에 동시에 떠 있을 수 있는 조각 수 상한(넘지 않게 미리 멈춰요)
  const MAX_BURST  = 13;     // 한 번에 생길 수 있는 최대 조각 수 (눈송이 5 + 반짝임 3 + 보석·고리·반짝임 5)
  const TAP_DIST   = 14;     // 이보다 더 움직이면 스크롤·드래그로 보고 효과를 내지 않아요(px)
  const TAP_MS     = 800;    // 이보다 오래 누르고 있으면 효과를 내지 않아요(ms)
  const FLAKE_MS   = 900;    // 눈송이 한 조각 수명
  const SPARK_MS   = 760;    // 반짝임 한 조각 수명
  const GEM_MS     = 1500;   // 얼음 보석 수명
  const RING_MS    = 700;    // 얼음 고리 수명
  const LAYER_ID   = "seola-snow-layer";
  const STYLE_ID   = "seola-snow-style";

  const reduceMQ = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  if (reduceMQ && reduceMQ.matches) return;   // 모션 줄이기 설정이면 아예 켜지지 않아요

  const CSS = `
#${LAYER_ID}{position:fixed;inset:0;z-index:9999;pointer-events:none;overflow:hidden}
#${LAYER_ID} .sn{position:fixed;left:0;top:0;display:block;margin:0;padding:0;pointer-events:none;opacity:0;line-height:1;white-space:nowrap;user-select:none;-webkit-user-select:none;will-change:transform,opacity;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif}
#${LAYER_ID} .sn-fl{font-size:var(--sn-sz);filter:drop-shadow(0 0 4px rgba(130,205,255,.95));animation:sn-flake var(--sn-dur) cubic-bezier(.16,.62,.3,1) var(--sn-del) forwards}
#${LAYER_ID} .sn-sp{font-size:var(--sn-sz);filter:drop-shadow(0 0 5px rgba(255,240,150,.95));animation:sn-sparkle var(--sn-dur) ease-out var(--sn-del) forwards}
#${LAYER_ID} .sn-gem{font-size:var(--sn-sz);filter:drop-shadow(0 0 6px rgba(140,220,255,.98)) drop-shadow(0 0 16px rgba(70,150,255,.7));animation:sn-gem var(--sn-dur) ease-out var(--sn-del) forwards}
#${LAYER_ID} .sn-ring{width:44px;height:44px;background:radial-gradient(circle closest-side,rgba(150,225,255,0) 0 8%,rgba(150,225,255,.12) 20%,rgba(150,225,255,.2) 26%,rgba(150,225,255,0) 27.2%),radial-gradient(circle closest-side,rgba(150,225,255,0) 0 27%,rgba(150,225,255,.95) 27.4% 40%,rgba(150,225,255,0) 41.5%),radial-gradient(circle closest-side,rgba(120,205,255,0) 0 40%,rgba(120,205,255,.55) 41.8%,rgba(120,205,255,.22) 48%,rgba(120,205,255,0) 58%);animation:sn-ring var(--sn-dur) ease-out var(--sn-del) forwards}
@keyframes sn-flake{
  0%{opacity:0;transform:translate3d(var(--sn-x0),var(--sn-y0),0) translate(-50%,-50%) scale(.3) rotate(0deg)}
  16%{opacity:1}
  58%{opacity:1;transform:translate3d(var(--sn-x1),var(--sn-y1),0) translate(-50%,-50%) scale(1.08) rotate(var(--sn-r1))}
  100%{opacity:0;transform:translate3d(var(--sn-x2),var(--sn-y2),0) translate(-50%,-50%) scale(.76) rotate(var(--sn-r2))}
}
@keyframes sn-sparkle{
  0%{opacity:0;transform:translate3d(var(--sn-x0),var(--sn-y0),0) translate(-50%,-50%) scale(.2) rotate(0deg)}
  22%{opacity:1;transform:translate3d(var(--sn-x1),var(--sn-y1),0) translate(-50%,-50%) scale(1.2) rotate(var(--sn-r1))}
  46%{opacity:.35}
  70%{opacity:1}
  100%{opacity:0;transform:translate3d(var(--sn-x2),var(--sn-y2),0) translate(-50%,-50%) scale(.68) rotate(var(--sn-r2))}
}
@keyframes sn-gem{
  0%{opacity:0;transform:translate3d(var(--sn-x0),var(--sn-y0),0) translate(-50%,-50%) scale(.15) rotate(-28deg)}
  16%{opacity:1;transform:translate3d(var(--sn-x0),calc(var(--sn-y0) - 4px),0) translate(-50%,-50%) scale(1.32) rotate(10deg)}
  30%{transform:translate3d(var(--sn-x0),calc(var(--sn-y0) - 8px),0) translate(-50%,-50%) scale(1) rotate(-7deg)}
  44%{transform:translate3d(var(--sn-x0),calc(var(--sn-y0) - 13px),0) translate(-50%,-50%) scale(1.08) rotate(5deg)}
  74%{opacity:1;transform:translate3d(var(--sn-x0),calc(var(--sn-y0) - 32px),0) translate(-50%,-50%) scale(1) rotate(0deg)}
  100%{opacity:0;transform:translate3d(var(--sn-x1),calc(var(--sn-y0) - 64px),0) translate(-50%,-50%) scale(.9) rotate(10deg)}
}
@keyframes sn-ring{
  0%{opacity:.95;transform:translate3d(var(--sn-x0),var(--sn-y0),0) translate(-50%,-50%) scale(.4)}
  100%{opacity:0;transform:translate3d(var(--sn-x0),var(--sn-y0),0) translate(-50%,-50%) scale(4.4)}
}
@media (prefers-reduced-motion:reduce){
  #${LAYER_ID} .sn{animation:none!important;opacity:0!important}
}
`;

  const P = n => (Math.round(n * 10) / 10) + "px";
  const D = n => Math.round(n) + "deg";
  const rnd = (a, b) => a + Math.random() * (b - a);
  const ri = (a, b) => a + ((Math.random() * (b - a + 1)) | 0);

  let layer = null;
  let last = 0;
  let down = null;

  function mount() {
    if (!document.getElementById(STYLE_ID)) {
      const st = document.createElement("style");
      st.id = STYLE_ID;
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    layer = document.getElementById(LAYER_ID);
    if (!layer) {
      layer = document.createElement("div");
      layer.id = LAYER_ID;
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
    }
    return layer;
  }

  /* 조각 하나를 만들고, 애니메이션이 끝나면(또는 안전 시간이 지나면) 스스로 지워요 */
  function spawn(cls, text, dur, delay, css) {
    const s = document.createElement("span");
    s.className = "sn " + cls;
    s.textContent = text;
    s.setAttribute("aria-hidden", "true");
    s.style.cssText = "--sn-dur:" + dur + "ms;--sn-del:" + delay + "ms;" + css;
    let gone = false;
    const remove = () => { if (gone) return; gone = true; s.remove(); };
    s.addEventListener("animationend", remove, { once: true });
    setTimeout(remove, dur + delay + 300);
    layer.appendChild(s);
  }

  function snow(x, y) {
    const flakes = ri(3, 5);
    for (let i = 0; i < flakes; i++) {
      const a = (Math.PI * 2 * i) / flakes + rnd(-0.4, 0.4);
      const dist = rnd(32, 84);
      const dx = Math.cos(a) * dist;
      const dy = Math.sin(a) * dist * 0.8 + 18;          // 살짝 아래로 내려앉듯
      const r1 = rnd(-80, 80), r2 = r1 + rnd(-70, 70);
      spawn("sn-fl", "❄️", FLAKE_MS + rnd(0, 120), rnd(0, 40),
        "--sn-x0:" + P(x) + ";--sn-y0:" + P(y) +
        ";--sn-x1:" + P(x + dx * 0.68) + ";--sn-y1:" + P(y + dy * 0.68 - 8) +
        ";--sn-x2:" + P(x + dx) + ";--sn-y2:" + P(y + dy) +
        ";--sn-r1:" + D(r1) + ";--sn-r2:" + D(r2) + ";--sn-sz:" + P(rnd(15, 30)));
    }
    const sparks = ri(2, 3);
    for (let i = 0; i < sparks; i++) {
      const a = (Math.PI * 2 * i) / sparks + rnd(0, 1.2);
      const dist = rnd(26, 68);
      const dx = Math.cos(a) * dist;
      const dy = Math.sin(a) * dist * 0.75 - 6;
      const r1 = rnd(-60, 60), r2 = r1 + rnd(-60, 60);
      spawn("sn-sp", "✨", SPARK_MS + rnd(0, 120), rnd(0, 50),
        "--sn-x0:" + P(x) + ";--sn-y0:" + P(y) +
        ";--sn-x1:" + P(x + dx * 0.55) + ";--sn-y1:" + P(y + dy * 0.55) +
        ";--sn-x2:" + P(x + dx) + ";--sn-y2:" + P(y + dy) +
        ";--sn-r1:" + D(r1) + ";--sn-r2:" + D(r2) + ";--sn-sz:" + P(rnd(11, 21)));
    }
  }

  /* 희귀 얼음 보석: 얼음 고리가 퍼지고, 보석이 톡 튀어나와 반짝 떠올라요 */
  function iceGem(x, y) {
    const gx = x + rnd(-7, 7);
    spawn("sn-ring", "", RING_MS, 20,
      "--sn-x0:" + P(x) + ";--sn-y0:" + P(y));
    spawn("sn-gem", "💎", GEM_MS, 0,
      "--sn-x0:" + P(gx) + ";--sn-y0:" + P(y) +
      ";--sn-x1:" + P(gx + rnd(-8, 8)) + ";--sn-sz:" + P(rnd(34, 44)));
    for (let i = 0; i < 3; i++) {
      const a = rnd(0, Math.PI * 2), dist = rnd(30, 56);
      const dx = Math.cos(a) * dist, dy = Math.sin(a) * dist;
      spawn("sn-sp", "✨", SPARK_MS + 200, 90 + i * 70,
        "--sn-x0:" + P(x) + ";--sn-y0:" + P(y) +
        ";--sn-x1:" + P(x + dx * 0.5) + ";--sn-y1:" + P(y + dy * 0.5) +
        ";--sn-x2:" + P(x + dx) + ";--sn-y2:" + P(y + dy) +
        ";--sn-r1:" + D(i * 40 - 40) + ";--sn-r2:" + D(i * 40) + ";--sn-sz:" + P(rnd(13, 21)));
    }
  }

  function burst(x, y) {
    if (reduceMQ && reduceMQ.matches) return;   // 켜져 있는 동안 설정이 바뀌어도 즉시 멈춰요
    const now = performance.now();
    if (now - last < MIN_GAP) return;
    if (!layer || !layer.isConnected) mount();
    if (layer.childElementCount > MAX_LIVE - MAX_BURST) return;   // 조각이 너무 많으면 잠시 쉬어요
    last = now;
    snow(x, y);
    if (Math.random() < GEM_CHANCE) iceGem(x, y);      // 12% 확률로 얼음 보석이 섞여 나와요
  }

  /* 탭/클릭 판정: 누른 자리에서 거의 안 움직이고 짧게 끝난 경우에만 터뜨려요 (스크롤·드래그는 제외) */
  document.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" && e.button !== 0) { down = null; return; }
    down = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
  }, true);

  document.addEventListener("pointerup", e => {
    if (!down || e.pointerId !== down.id) return;
    const d = down; down = null;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (dx * dx + dy * dy > TAP_DIST * TAP_DIST) return;   // 스크롤·드래그
    if (performance.now() - d.t > TAP_MS) return;          // 길게 누르기
    burst(e.clientX, e.clientY);
  }, true);

  document.addEventListener("pointercancel", () => { down = null; }, true);

  /* PointerEvent가 없는 아주 오래된 브라우저만 클릭으로 대신해요 */
  if (!window.PointerEvent) {
    document.addEventListener("click", e => {
      if (e.clientX || e.clientY) burst(e.clientX, e.clientY);
    }, true);
  }
})();
