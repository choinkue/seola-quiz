// 실행: node tests/verify_arcade.mjs   (기준 커밋 바꾸기: BASE=<ref> node tests/verify_arcade.mjs)
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 });
const BASE = process.env.BASE || git("merge-base", "HEAD", "origin/main").trim();
const read = f => readFileSync(path.join(ROOT, f), "utf8");
const A = createRequire(import.meta.url)("../arcade-review.js");
let pass = 0, fail = 0;
function test(name, fn) {
  try { const r = fn(); pass++; console.log("  ok   " + name + (r ? " — " + r : "")); }
  catch (e) { fail++; console.log("  FAIL " + name + "\n       " + e.message); }
}
const load = (src, name) => { const c = { window: {} }; vm.createContext(c); return vm.runInContext(src + "\n;" + name, c); };
const sum = a => a.reduce((s, x) => s + x, 0);
const arrays = v => Array.isArray(v) ? [v] : Object.values(v).flatMap(arrays);

console.log("데이터 무손실 (기준 " + BASE.slice(0, 7) + ")");
const COUNTS = {
  "winter-vocab-data.js": s => { const v = load(s, "window.WINTER_VOCAB"); return A.vocabPool(v, ["mid1", "mid2", "mid3"]).length; },
  "seolhun/bank.js": s => sum(arrays(load(s, "SEOLHUN_BANK")).map(a => a.length)),
  // study-data.js 는 문제 객체의 "q" 개수를 셉니다
  "study-data.js": s => (s.match(/(["']?)\bq\1\s*:/g) || []).length,
};
for (const [f, count] of Object.entries(COUNTS)) {
  test(f + " 문항 수 전후 동일", () => {
    const before = count(git("show", BASE + ":" + f)), after = count(read(f));
    assert.ok(before > 0); assert.equal(after, before);
    return before + " → " + after;
  });
}
test("중학 영단어 1,400문항", () => assert.equal(COUNTS["winter-vocab-data.js"](read("winter-vocab-data.js")), 1400));
const DATA_PATHS = ["study-data.js", "winter-vocab-data.js", "seolhun/bank.js", "seolhun/preview.js", "seolhun/meal.json", "seolhun/notes.json",
  ...Array.from({ length: 11 }, (_, i) => "q" + (i + 1))];
test("데이터 파일(study-data · winter-vocab-data · seolhun/bank·json · q1~q11) 변경 없음", () => {
  assert.equal(git("diff", "--name-only", BASE, "--", ...DATA_PATHS).trim(), "");
});
test("seolhun/ 에서 새로 생긴 파일은 오답 노트(review.html) 하나뿐", () => {
  const changed = git("diff", "--name-only", "--diff-filter=A", BASE, "--", "seolhun").trim().split("\n").filter(Boolean);
  // 기준 커밋이 PR #13 이후(이미 review.html 이 있는 커밋)면 새로 생긴 파일이 없어도 통과해야 해요
  assert.ok(changed.every((f) => f === "seolhun/review.html"), changed.join(", "));
  assert.ok(existsSync(path.join(ROOT, "seolhun/review.html")));
  return changed.length ? changed.join(", ") : "기준에 이미 있음";
});

console.log("정적 검사");
const NEW = ["arcade-review.html", "arcade-review.js"];
test("node --check 구문 오류 0", () => {
  const files = [...readdirSync(ROOT).filter(f => f.endsWith(".js")), "seolhun/bank.js", "tests/verify_arcade.mjs", "tests/verify_review.mjs", "tests/e2e_review.mjs"];
  files.forEach(f => execFileSync(process.execPath, ["--check", path.join(ROOT, f)], { stdio: "pipe" }));
  return files.length + "개 파일";
});
test("arcade-review.html: 수달 공부방 문제 은행(seolhun/bank.js)을 불러오지 않음", () => {
  const html = read("arcade-review.html");
  const srcs = [...html.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(srcs, ["winter-vocab-data.js", "arcade-review.js"]);
  assert.doesNotMatch(html, /seolhun|bank\.js/i);
  return srcs.join(" → ");
});
test("arcade-review.js: 설아 화면 세트는 중학 영단어 1~3단계 · 모두 섞기 뿐", () => {
  const js = read("arcade-review.js");
  const sets = [...js.matchAll(/\{\s*id:\s*"(\w+)",\s*name:\s*"([^"]+)"/g)].map(m => [m[1], m[2]]);
  assert.deepEqual(sets, [["mid1", "중학 영단어 1단계"], ["mid2", "중학 영단어 2단계"], ["mid3", "중학 영단어 3단계"], ["midall", "중학 영단어 모두 섞기"]]);
  for (const bad of ["초2 수학", "초2 국어", "bankPool", "SEOLHUN_BANK", "seolhun", "\"ma2\"", "\"ko2\""]) assert.ok(!js.includes(bad), bad + " 가 남아 있음");
  assert.ok(!("bankPool" in A));
  return sets.map(s => s[0]).join(", ");
});
test("기존 미니게임 최고 기록 그대로 (arcade_best_v1 · mid1~midall 키)", () => {
  assert.equal(A.BEST_KEY, "arcade_best_v1");
  // 예전 기록에 ma2·ko2 가 섞여 있어도 updateBest 가 다른 키를 지우지 않아요
  const oldStore = { mid1: { score: 120, combo: 4, at: "2026-12-30T00:00:00Z" }, ma2: { score: 90, combo: 5, at: "2026-12-30T00:00:00Z" }, ko2: { score: 70, combo: 3, at: "2026-12-30T00:00:00Z" } };
  const r = A.updateBest(oldStore, "mid2", { score: 50, maxCombo: 2 }, "d1");
  assert.deepEqual(Object.keys(r.store).sort(), ["ko2", "ma2", "mid1", "mid2"]);
  assert.deepEqual(r.store.mid1, oldStore.mid1);
  assert.deepEqual(r.store.ma2, oldStore.ma2);
  assert.deepEqual(r.store.ko2, oldStore.ko2);
});
test("깨진 링크 0", () => {
  const refs = [...read("arcade-review.html").matchAll(/(?:href|src)="([^"#?]+)/g)].map(m => m[1]);
  assert.deepEqual(refs.filter(r => /^https?:/.test(r) || !existsSync(path.join(ROOT, r))), []);
  return refs.length + "개 확인";
});
test("새 코드의 border-radius 는 모두 0px", () => {
  const all = NEW.map(read).join("\n");
  const vals = [...all.matchAll(/border-radius\s*:\s*([^;}"']+)/g)].map(m => m[1].replace("!important", "").trim());
  assert.ok(vals.length); assert.deepEqual(vals.filter(v => v !== "0px"), []);
  assert.doesNotMatch(all, /borderRadius|roundRect/);
});

console.log("콤보 · 점수 · 타이머 단위 테스트");
const play = seq => seq.reduce((s, ok) => A.applyAnswer(s, ok), A.newState());
test("배수 ×1,×2,×3…최대 ×5", () => assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 99].map(A.comboMultiplier), [1, 1, 2, 3, 4, 5, 5, 5]));
test("연속 정답 점수 10+20+30", () => { const s = play([true, true, true]); assert.deepEqual([s.score, s.combo, s.maxCombo, s.gained], [60, 3, 3, 30]); });
test("오답이면 콤보 리셋, 최고 콤보 유지", () => {
  const s = play([true, true, true, false]); assert.deepEqual([s.score, s.combo, s.maxCombo, s.gained], [60, 0, 3, 0]);
  const t = A.applyAnswer(s, true); assert.deepEqual([t.score, t.combo, t.maxCombo], [70, 1, 3]);
});
test("applyAnswer 는 입력을 바꾸지 않음", () => { const s = A.newState(); A.applyAnswer(s, true); assert.deepEqual(s, A.newState()); });
test("정답률", () => { assert.equal(A.accuracy(A.newState()), 0); assert.equal(A.accuracy(play([true, false, true])), 67); });
test("10초 타이머", () => {
  assert.equal(A.LIMIT_MS, 10000);
  assert.deepEqual([0, 1, 9999, 10000, 20000, -50].map(d => A.remainingMs(1000, 1000 + d)), [10000, 9999, 1, 0, 0, 10000]);
  assert.equal(A.isTimeUp(0, 9999), false); assert.equal(A.isTimeUp(0, 10000), true);
});
test("최고점 갱신 규칙", () => {
  const a = A.updateBest(null, "mid1", { score: 60, maxCombo: 3 }, "d1");
  assert.deepEqual(a.store.mid1, { score: 60, combo: 3, at: "d1" }); assert.equal(a.isNew, true);
  const b = A.updateBest(a.store, "mid1", { score: 40, maxCombo: 4 }, "d2");
  assert.deepEqual(b.store.mid1, { score: 60, combo: 4, at: "d1" }); assert.equal(b.isNew, false);
  assert.equal(a.store.mid1.combo, 3);
});

console.log("문제 만들기 (전 문항)");
const vocab = load(read("winter-vocab-data.js"), "window.WINTER_VOCAB");
const pools = { mid1: A.vocabPool(vocab, ["mid1"]), mid2: A.vocabPool(vocab, ["mid2"]), mid3: A.vocabPool(vocab, ["mid3"]),
  midall: A.vocabPool(vocab, ["mid1", "mid2", "mid3"]) };
for (const [id, pool] of Object.entries(pools)) {
  test(id + ": 모든 문항이 서로 다른 보기 4개 + 정답 1개", () => {
    assert.ok(pool.length >= A.ROUND);
    for (const it of pool) {
      const q = A.makeQuestion(it, pool);
      assert.equal(q.choices.length, 4, it.q);
      assert.equal(new Set(q.choices).size, 4, it.q);
      assert.equal(q.choices.filter(c => c === it.a).length, 1, it.q);
    }
    assert.equal(A.makeRound(pool).length, A.ROUND);
    return pool.length + "문항";
  });
}

console.log(`\n결과: ${pass} 통과, ${fail} 실패`);
process.exit(fail ? 1 : 0);
