// 390px 브라우저 확인: node tests/e2e_review.mjs [스크린샷 폴더]   (playwright 필요, 외부 전송은 차단)
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const SHOTS = process.argv[2];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png" };
const server = createServer(async (req, res) => {
  let p = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  try {
    if ((await stat(p)).isDirectory()) p = path.join(p, "index.html");
    const body = await readFile(p);
    res.writeHead(200, { "content-type": (TYPES[path.extname(p)] || "application/octet-stream") + "; charset=utf-8" }); res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const URL0 = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
await ctx.route((u) => u.hostname !== "127.0.0.1", (r) => r.abort());
const page = await ctx.newPage();
const errors = []; page.on("pageerror", (e) => errors.push(page.url() + " " + e.message));
let fail = 0;
const check = (ok, msg) => { console.log((ok ? "  OK   " : "  FAIL ") + msg); if (!ok) fail++; };
const go = (u) => page.goto(URL0 + u, { waitUntil: "load" });
const ls = (k) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || "null"), k);
const shot = async (n) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, n + ".png") }); };
const noOverflow = async (n) => check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${n}: 390px 가로 넘침 없음`);

console.log("[펭귄 공부방]");
await go("study.html?s=hist");
for (let i = 0; i < 3 && !(await page.locator("#unk").count()); i++) await page.locator("#app button.opt").last().click();
await page.click("#unk");
let L = await ls("seola_review");
check(L?.length === 1 && L[0].n === 1 && L[0].at > 0, "study.html에서 틀리면 횟수·시각 기록");
await page.evaluate(() => reviewWrong({ q: localStorage && JSON.parse(localStorage.seola_review)[0].q, c: JSON.parse(localStorage.seola_review)[0].c, a: JSON.parse(localStorage.seola_review)[0].a }));
L = await ls("seola_review");
check(L.length === 1 && L[0].n === 2, "같은 문제를 또 틀리면 횟수 2");

await go("winter-vocab.html");
for (let i = 0; i < 6 && !(await page.locator("#unk").count()); i++) {
  const b = page.locator("#app button:visible", { hasText: /시작|이어/ }).first();
  await ((await b.count()) ? b : page.locator("#app button:visible").first()).click();
}
await page.click("#unk");
const vk = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("wv_wrong_")));
check(vk.length === 1, "winter-vocab.html에서 틀린 영단어 기록 " + vk.join());

// 하루 지난 것처럼 날짜를 당기고, 영단어 하나는 3번 틀린 것으로
await page.evaluate((k) => {
  const y = new Date(Date.now() - 864e5), n = y.getFullYear() * 10000 + (y.getMonth() + 1) * 100 + y.getDate();
  const L = JSON.parse(localStorage.seola_review); L[0].due = n; localStorage.seola_review = JSON.stringify(L);
  const W = JSON.parse(localStorage[k]); for (const e of Object.values(W)) { e.at -= 864e5; e.count = 3; } localStorage[k] = JSON.stringify(W);
}, vk[0]);

await go("index.html#home");
check((await page.locator("#tabs .rvn-tab .rvn-n").textContent()) === "2", "하단 탭 '오답'에 오늘 복습 2개 배지");
await noOverflow("홈"); await shot("home");
await page.click("#tabs .rvn-tab");
await page.waitForURL(/review\.html$/);
check((await page.locator(".row").count()) === 2 && (await page.locator(".row.often").count()) === 1, "목록 2개, 3번 이상 틀림 1개 강조");
check((await page.locator(".row").first().textContent()).includes("3번 틀림"), "많이 틀린 순 정렬");
await page.click('[data-sort="recent"]');
check((await page.locator(".row").first().textContent()).includes("2번 틀림"), "최근 순 정렬");
await page.click('[data-sub="영단어"]');
check((await page.locator(".row").count()) === 1, "과목 필터(영단어)");
await page.click('[data-sub="전체"]');
const radius = () => page.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => !e.closest("svg") && getComputedStyle(e).borderRadius !== "0px").map((e) => e.tagName + "." + e.className));
check((await radius()).length === 0, "목록: 모든 모서리 직각(0px)");
await noOverflow("오답 노트"); await shot("list");

await page.click("#go");
check((await radius()).length === 0, "문제: 모든 모서리 직각(0px)");
await noOverflow("복습 문제"); await shot("quiz");
for (let i = 0; i < 2; i++) {
  // 저장된 정답을 읽어 맞혀요
  const ans = await page.evaluate(() => {
    const spell = document.getElementById("ti");
    const all = [...ReviewNote.list("seola")];
    if (spell) return { spell: all.find((x) => x.src.startsWith("vocab")).raw.en };
    const texts = [...document.querySelectorAll(".opt")].map((b) => b.textContent);
    const it = all.find((x) => { const c = x.src === "study" ? x.raw.c[x.raw.a] : x.raw.ko; return texts.includes(c) && (x.src !== "study" || document.querySelector(".q").textContent === x.raw.q); });
    return { k: texts.indexOf(it.src === "study" ? it.raw.c[it.raw.a] : it.raw.ko) };
  });
  if (ans.spell) { await page.fill("#ti", ans.spell); await page.click("#ok"); } else await page.locator(".opt").nth(ans.k).click();
  await page.click("#nx");
}
check((await page.locator(".score").textContent()) === "2 / 2", "복습 2문제 정답");
await page.click("#back");
check((await page.locator(".today").textContent()).includes("0개") && (await page.locator("#practice").count()) === 1, "맞힌 문제는 3일 뒤로, 오늘 예정 0개");
L = await ls("seola_review");
check(L[0].st === 1 && L[0].n === 2, "같은 저장소(seola_review)에 단계 반영");

// 주소에 ?who=seolhun 을 붙여도 루트 review.html 은 펭귄 공부방만 보여요
await go("review.html?who=seolhun");
check((await page.title()) === "🐧 펭귄 공부방 오답 노트" && (await page.locator("h1").textContent()) === "🐧 펭귄 공부방 오답 노트", "review.html?who=seolhun: 제목은 펭귄 공부방 오답 노트");
check((await page.locator("#other").count()) === 0 && (await page.locator('a[href*="seolhun"]').count()) === 0, "review.html: 수달 공부방 전환 링크 없음");
check(!(await page.locator("body").innerText()).includes("수달"), "review.html: 화면에 '수달' 글자 없음");
check((await page.locator(".row").count()) === 2 && (await page.locator(".row").first().textContent()).includes("번 틀림"), "review.html?who=seolhun: 설아 기록 2개 그대로 보임(수달 아님)");

console.log("[수달 공부방]");
await page.evaluate(() => localStorage.clear());
await go("seolhun/");
await page.evaluate(() => startHanja("7"));
await page.click("#unk");
let S = await ls("seolhun_v2");
check(S?.wbox.length === 1 && S.wbox[0].n === 1 && S.wbox[0].at > 0 && S.wbox[0].sj === "한자" && S.wbox[0].lk5 === false, "한자 틀림 → 오답 상자에 횟수·시각·과목 기록");
await page.evaluate(() => { S.wbox[0].due = "2026-01-01"; save(); });
await page.evaluate(() => renderWrongBox());
await page.click("#go1");
await page.click("#unk");
S = await ls("seolhun_v2");
check(S.wbox[0].n === 2, "원래 오답 복습 상자에서 또 틀려도 횟수 +1");
await page.evaluate(() => { S.wbox[0].due = "2026-01-01"; save(); });
await go("seolhun/");
check((await page.locator("nav.tabs .rvn-tab .rvn-n").textContent()) === "1", "수달 공부방 하단 탭 배지 1개");
await noOverflow("수달 홈"); await shot("seolhun-home");
await page.click("nav.tabs .rvn-tab");
await page.waitForURL(/seolhun\/review\.html$/);
check((await page.locator(".row").count()) === 1 && (await page.locator(".meta").textContent()).includes("한자"), "수달 오답 노트에 한자 표시");
check((await page.title()) === "🦦 수달 공부방 오답 노트" && (await page.locator("h1").textContent()) === "🦦 수달 공부방 오답 노트", "수달 오답 노트: 제목은 수달 공부방 오답 노트");
check((await page.locator("#home").getAttribute("href")) === "index.html" && (await page.locator('a[href*="seola"], a[href="review.html"], a[href="../review.html"]').count()) === 0, "수달 오답 노트: 홈은 seolhun/index.html, 펭귄 공부방 링크 없음");
check(!(await page.locator("body").innerText()).includes("펭귄"), "수달 오답 노트: 화면에 '펭귄' 글자 없음");
const stRes = await page.evaluate(() => performance.getEntriesByType("resource").map((r) => r.name));
check((await page.evaluate(() => typeof window.WINTER_VOCAB === "undefined")) && !stRes.some((u) => /winter-vocab-data\.js/.test(u)), "수달 오답 노트: winter-vocab-data.js 를 불러오지 않음");
await noOverflow("수달 오답 노트"); await shot("seolhun-list");
await go("seolhun/review.html?who=seola");
check((await page.title()) === "🦦 수달 공부방 오답 노트" && (await page.locator(".row").count()) === 1, "seolhun/review.html?who=seola: 여전히 수달 공부방만");
await page.click("#go");
const k = await page.evaluate(() => { const x = ReviewNote.list("seolhun")[0].raw; return [...document.querySelectorAll(".opt")].findIndex((b) => b.textContent === x.c[x.a]); });
await page.locator(".opt").nth(k).click();
await noOverflow("수달 복습"); await shot("seolhun-quiz");
S = await ls("seolhun_v2");
check(S.wbox[0].st === 1 && S.wbox[0].due > "2026-01-01", "정답 → 다음 단계");

// 수달 기록이 있어도 루트 review.html(?who=seolhun 포함)에는 보이지 않아요
await go("review.html?who=seolhun");
check((await page.locator(".row").count()) === 0 && (await page.locator("body").innerText()).includes("아직 틀린 문제가 없어요"), "review.html?who=seolhun: 수달 기록이 있어도 펭귄 화면엔 안 보임");

console.log("[미니게임 복습]");
await go("arcade-review.html");
const setLabels = await page.locator("[data-set]").allInnerTexts();
check(setLabels.length === 4 && setLabels.every((t) => t.includes("중학 영단어")), "미니게임 복습: 중학 영단어 세트 4개만 보임 " + setLabels.length + "개");
check(!setLabels.some((t) => /초2|수학|국어/.test(t)), "미니게임 복습: 초2 수학 · 초2 국어 없음");
const arRes = await page.evaluate(() => performance.getEntriesByType("resource").map((r) => r.name));
check((await page.evaluate(() => typeof window.SEOLHUN_BANK === "undefined")) && !arRes.some((u) => /seolhun|bank\.js/.test(u)), "미니게임 복습: seolhun/bank.js 를 불러오지 않음");
// 예전 최고 기록(arcade_best_v1)은 그대로 읽어요 (ma2 키가 섞여 있어도 보존)
await page.evaluate(() => localStorage.setItem("arcade_best_v1", JSON.stringify({ mid1: { score: 123, combo: 4, at: "2026-12-31T00:00:00Z" }, ma2: { score: 88, combo: 3, at: "2026-12-31T00:00:00Z" } })));
await go("arcade-review.html");
check((await page.locator('[data-set="mid1"]').innerText()).includes("최고 123점"), "미니게임 복습: 예전 최고 기록(mid1 123점) 그대로 표시");
await noOverflow("미니게임 복습"); await shot("arcade-home");
await page.click('[data-set="mid1"]');
check((await page.locator(".opt").count()) === 4 && (await page.locator(".ar-q").count()) === 1, "미니게임 복습: 영단어 문제 4지선다 시작");
await page.click("#quit");
await page.click('[data-set="midall"]');
check((await page.locator(".opt").count()) === 4, "미니게임 복습: 모두 섞기 시작");
check((await page.evaluate(() => JSON.parse(localStorage.arcade_best_v1).ma2.score)) === 88, "미니게임 복습: arcade_best_v1 의 예전 키 그대로");

check(errors.length === 0, "페이지 오류 0개 " + errors.join(" | "));
await browser.close(); server.close();
console.log(fail ? `\n실패 ${fail}개` : "\n모두 통과");
process.exit(fail ? 1 : 0);
