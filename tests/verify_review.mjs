// 정적 검증: node tests/verify_review.mjs [기준 커밋, 기본 origin/main 과의 갈라진 지점]
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, statSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import vm from "node:vm";

process.chdir(path.join(path.dirname(new URL(import.meta.url).pathname), ".."));
const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 64e6 });
const BASE = process.argv[2] || git("merge-base", "HEAD", "origin/main").trim();
const files = git("ls-files", "--cached", "--others", "--exclude-standard").split("\n").filter(Boolean);
const now = (f) => readFileSync(f, "utf8");
const old = (f) => git("show", `${BASE}:${f}`);
let fail = 0;
const check = (ok, msg) => { console.log((ok ? "  OK   " : "  FAIL ") + msg); if (!ok) fail++; };

console.log(`기준: ${BASE.slice(0, 7)}\n\n[1] 문제 데이터 문항 수 (작업 전 → 후) · 파일 내용 동일`);
function countQs(o, seen = new Set()) {
  if (!o || typeof o !== "object" || seen.has(o)) return 0;
  seen.add(o);
  return Object.entries(o).reduce((s, [k, v]) => s + (k === "qs" && Array.isArray(v) ? v.length : countQs(v, seen)), 0);
}
const run = (code) => vm.runInNewContext(code, { window: {}, console });
const study = (read) => countQs(run(["study-data.js", "study-winter.js", "study-hackers.js"].map(read).join("\n;") + "\n;STUDY"));
const vocab = (read) => {
  const V = run(read("winter-vocab-data.js") + "\n;window.WINTER_VOCAB");
  return Object.values(V).reduce((s, t) => s + (t.words || []).length + Object.values(t.days || {}).reduce((a, d) => a + d.length, 0), 0);
};
const bank = (read) => {
  const B = run(read("seolhun/bank.js") + "\n;SEOLHUN_BANK");
  const n = (v) => (Array.isArray(v) ? v.length : Object.values(v).reduce((s, x) => s + n(x), 0));
  return n(B);
};
const words = (f) => (read) => {
  const m = read(f).match(/const WORDS\s*=\s*(\[[\s\S]*?\n\s*\]);/);
  return m ? run("(" + m[1] + ")").length : -1;
};
const counts = [["study-data + winter + hackers", study], ["winter-vocab (중학 영단어)", vocab], ["seolhun/bank", bank],
  ...Array.from({ length: 11 }, (_, i) => [`q${i + 1}`, words(`q${i + 1}/index.html`)])];
for (const [name, f] of counts) {
  const a = f(old), b = f(now);
  check(a > 0 && a === b, `${name}: ${a} → ${b}`);
}
const data = files.filter((f) => /^(study-data|study-winter|study-hackers|winter-vocab-data)\.js$|^seolhun\/(bank|preview)\.js$|^seolhun\/.*\.json$|^q\d+\//.test(f));
const touched = data.filter((f) => old(f) !== now(f));
check(data.length > 0 && !touched.length, `데이터 파일 ${data.length}개 한 글자도 안 바뀜 ${touched.join(" ")}`);
// 화면 파일에 문제가 직접 들어 있는 경우(seolhun/index.html 등): review.js 캐시 번호 한 줄 말고는 그대로여야 함
// (설아 앱 터치 눈송이 PR #14 가 index.html·study.html 에 넣은 seola-snow.js 한 줄만 예외로 정규화해서 비교)
const rvTag = /<script src="(\.\.\/)?review\.js\?v=\d+"><\/script>/;
const snowTag = /<script src="seola-snow\.js\?v=\d+"><\/script>\n/;
const sameExceptScripts = (s) => s.replace(rvTag, "").replace(snowTag, "");
for (const f of ["index.html", "study.html", "seolhun/index.html"]) {
  const src = f === "seolhun/index.html" ? "../" : "";
  check(now(f).includes(`<script src="${src}review.js?v=2"></script>`), `${f}: review.js?v=2 로 불러옴`);
  check(sameExceptScripts(now(f)) === sameExceptScripts(old(f)), `${f}: review.js 캐시 번호 한 줄 외에는 기준과 동일`);
}
for (const f of ["index.html", "study.html"]) {
  check(now(f).includes('<script src="seola-snow.js?v=1"></script>\n'), `${f}: seola-snow.js?v=1 로 불러옴`);
}
for (const f of ["seolhun/index.html", "seolhun/review.html"]) {
  check(existsSync(f) && !now(f).includes("seola-snow"), `${f}: seola-snow.js 없음`);
}

console.log("\n[2] JS 구문 (node --check)");
const tmp = mkdtempSync(path.join(tmpdir(), "rv-"));
let n = 0, bad = [];
const syntax = (file, label) => { n++; try { execFileSync(process.execPath, ["--check", file], { stdio: "pipe" }); } catch { bad.push(label); } };
for (const f of files) {
  if (/\.m?js$/.test(f)) syntax(f, f);
  if (f.endsWith(".html")) [...now(f).matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].forEach((m, i) => {
    const t = path.join(tmp, `s${n}.js`); writeFileSync(t, m[1]); syntax(t, `${f}#${i}`);
  });
}
rmSync(tmp, { recursive: true });
check(!bad.length, `스크립트 ${n}개 검사, 오류 ${bad.length}개 ${bad.join(" ")}`);

console.log("\n[3] HTML 내부 링크");
let links = 0; const broken = [];
for (const f of files.filter((f) => f.endsWith(".html"))) {
  for (const m of now(f).matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const u = m[1].split(/[?#]/)[0];
    if (!u || /^(https?:|mailto:|sms:|data:|tel:|\/\/)|\$\{|['+]/.test(m[1])) continue;
    links++;
    let p = path.join(path.dirname(f), u);
    if (existsSync(p) && statSync(p).isDirectory()) p = path.join(p, "index.html");
    if (!existsSync(p)) broken.push(`${f} → ${m[1]}`);
  }
}
check(!broken.length, `링크 ${links}개 검사, 깨짐 ${broken.length}개 ${broken.join(", ")}`);

console.log("\n[4] 둥근 모서리(border-radius) 새로 들이지 않기");
const added = git("diff", "-U0", BASE, "--", "*.html", "*.css", "*.js").split("\n").filter((l) => l.startsWith("+") && !l.startsWith("+++"));
const mine = ["review.js", "review.html", "seolhun/review.html"].flatMap((f) => now(f).split("\n"));
const round = [...added, ...mine].flatMap((l) => [...l.matchAll(/border-(?:[a-z]+-)*radius\s*:\s*([^;}"'!]+)/g)].map((m) => m[1].trim())).filter((v) => !/^0(px)?$/.test(v));
check(!round.length, `0px 이 아닌 값 ${round.length}개 ${round.join(" ")}`);

console.log("\n[5] 오답 기록 · 간격 반복 (가짜 저장소)");
const mem = new Map();
const ls = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
const sandbox = { localStorage: ls, URL, console };
sandbox.window = sandbox;
vm.runInNewContext(now("review.js"), sandbox);
const R = sandbox.ReviewNote;
const get = (k) => JSON.parse(ls.getItem(k)), put = (k, v) => ls.setItem(k, JSON.stringify(v));
const num = (s) => +s.replace(/-/g, "");
const one = (who, src) => R.list(who).find((i) => i.src.startsWith(src));

put("seola_review", [{ id: "a", q: "1+1", c: ["1", "2"], a: 1, u: "elem|수학|덧셈", d: 20260101, st: 0, due: 20260102, extra: "keep" },
  { id: "h", q: "한자", c: ["x"], a: 0, u: "hanja|한자 5급|1", st: 0, due: 20260102 }]);
check(R.list("seola").length === 1, "잠긴 급수 한자는 목록에서 제외");
let it = one("seola", "study");
check(it.subject === "수학" && it.n === 1 && R.isDue(it), "예전 기록(횟수 없음)은 1번 틀림 · 오늘 복습");
check(R.answer(it, true, false) === "up" && get("seola_review")[0].due === num(R.plus(3)), "1번째 정답 → 3일 뒤");
check(R.answer(it, true, false) === "up" && get("seola_review")[0].due === num(R.plus(7)), "2번째 정답 → 7일 뒤");
check(R.answer(it, false, false) === "again" && get("seola_review")[0].due === num(R.plus(1)) && get("seola_review")[0].n === 2 && get("seola_review")[0].st === 0, "틀리면 내일 · 횟수 +1 · 처음 단계");
check(R.answer(it, true, true) === "keep" && get("seola_review")[0].st === 0, "미리 연습은 단계 유지");
R.answer(it, true, false); R.answer(it, true, false);
check(R.answer(it, true, false) === "grad" && get("seola_review").length === 1 && get("seola_review")[0].id === "h", "3번째 정답 → 졸업, 다른 기록은 그대로");

put("wv_wrong_mid1", { apple: { en: "apple", ko: "사과", count: 3, at: Date.now() - 2 * 864e5, type: "spell" } });
it = one("seola", "vocab");
check(it.subject === "영단어" && it.n === 3 && R.isDue(it), "영단어: 틀린 다음날부터 복습, 횟수는 기존 count");
R.answer(it, true, false);
let e = get("wv_wrong_mid1").apple;
check(e.st === 1 && e.due === R.plus(3) && e.count === 3, "영단어 정답 → 3일 뒤");
e.at = Date.now(); e.count = 4; put("wv_wrong_mid1", { apple: e });
it = one("seola", "vocab");
check(it.st === 0 && it.due === R.plus(1) && it.n === 4, "영단어 화면에서 다시 틀리면 처음 단계로");
R.answer(it, true, false); R.answer(it, true, false);
check(R.answer(it, true, false) === "grad" && !get("wv_wrong_mid1").apple, "영단어 졸업");

const box = { q: "뜻은?", c: ["a", "b"], a: 0, t: "2026-01-01", from: "국어 · 낱말" };
put("seolhun_v2", { xp: 7, wbox: [box, { ...box }, { q: "한자?", c: ["一"], a: 0, tag: "한자 찾기" }] });
check(R.list("seolhun").length === 1 && R.hiddenCount("seolhun") === 1, "중복은 하나로 · 급수 확인 전 한자는 숨김");
it = one("seolhun", "box");
check(it.subject === "국어" && R.answer(it, false, false) === "again", "오답 상자 다시 틀림");
let S = get("seolhun_v2");
check(S.xp === 7 && S.wbox.length === 2 && S.wbox[0].n === 2 && S.wbox[0].due === R.plus(1), "다른 저장값 보존 · 횟수 +1");

mem.set("seola_review", "{깨짐");
check(R.answer({ src: "study", id: "a" }, true, false) === "" && mem.get("seola_review") === "{깨짐", "깨진 기록은 덮어쓰지 않음");

console.log("\n[6] 펭귄 공부방 · 수달 공부방 오답 노트 분리");
const seolaPage = now("review.html");
const hasSt = existsSync("seolhun/review.html");
const seolhunPage = hasSt ? now("seolhun/review.html") : "";
check(hasSt, "seolhun/review.html 파일 있음");
check(!/seolhun|수달/i.test(seolaPage), "review.html: seolhun · 수달 공부방 언급 없음");
check(!/id="other"/.test(seolaPage) && !/review\.html\?/.test(seolaPage), "review.html: 공부방 전환 링크 없음");
check(seolaPage.includes("<title>🐧 펭귄 공부방 오답 노트</title>") && seolaPage.includes(">🐧 펭귄 공부방 오답 노트</h1>"), "review.html: 제목 '🐧 펭귄 공부방 오답 노트'");
check(seolaPage.includes('<a id="home" href="index.html">'), "review.html: 홈 링크 index.html");
check(seolaPage.includes('var who = "seola";') && !/location\.search|URLSearchParams/.test(seolaPage), "review.html: who 는 seola 고정, 주소의 ?who= 를 읽지 않음");

check(!/seola|펭귄|mid[1-3]|wv_wrong|winter-vocab/i.test(seolhunPage), "seolhun/review.html: seola · 펭귄 · mid1~3 · winter-vocab 언급 없음");
check(seolhunPage.includes("<title>🦦 수달 공부방 오답 노트</title>") && seolhunPage.includes(">🦦 수달 공부방 오답 노트</h1>"), "seolhun/review.html: 제목 '🦦 수달 공부방 오답 노트'");
check(seolhunPage.includes('<a id="home" href="index.html">') && seolhunPage.includes('<link rel="stylesheet" href="../theme.css">'), "seolhun/review.html: 홈 index.html · ../theme.css");
check(seolhunPage.includes('<script src="../review.js?v=2"></script>') && !/winter-vocab-data\.js/.test(seolhunPage), "seolhun/review.html: ../review.js?v=2 만 불러옴 (winter-vocab-data 없음)");
check(seolhunPage.includes('var who = "seolhun";') && !/location\.search|URLSearchParams/.test(seolhunPage), "seolhun/review.html: who 는 seolhun 고정, 주소의 ?who= 를 읽지 않음");
check(!/href="[^"]*review\.html/.test(seolhunPage), "seolhun/review.html: 루트 review.html 로 가는 링크 없음");
const stRadii = seolhunPage.match(/border-radius\s*:\s*[^;}!"']+/g) || [];
check(stRadii.length > 0 && stRadii.every((v) => /^border-radius\s*:\s*0px$/.test(v.trim())), `seolhun/review.html: 모서리 전부 0px (${stRadii.length}개)`);

const rvjs = now("review.js");
check(!rvjs.includes("?who=seolhun") && rvjs.includes('new URL("review.html", g.location.href).href'), "review.js: 수달 공부방 '오답' 탭은 seolhun/review.html 로 이동");
check(rvjs.includes('a.className = "rvn-tab"; a.href = page;'), "review.js: 펭귄 공부방 '오답' 탭은 루트 review.html 유지");

console.log(fail ? `\n실패 ${fail}개` : "\n모두 통과");
process.exit(fail ? 1 : 0);
