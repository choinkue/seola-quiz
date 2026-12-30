// 실행: node verify.mjs  (의존성 0)
import { readFileSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";
import assert from "node:assert/strict";
import vm from "node:vm";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const read = (f) => readFileSync(join(ROOT, f), "utf8");
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [relative(ROOT, p)];
});
const files = walk(ROOT);

let pass = 0, fail = 0;
function test(name, fn) {
  try { fn(); pass++; console.log("  ok   " + name); }
  catch (e) { fail++; console.log("  FAIL " + name + "\n       " + e.message.split("\n").join("\n       ")); }
}

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["config.js", "js/core.js", "js/sample.js"]) vm.runInContext(read(f), ctx, { filename: f });
const C = ctx.window.VocabCore;
const plain = (v) => JSON.parse(JSON.stringify(v)); // vm 컨텍스트의 객체를 비교 가능한 값으로
const W = (english, korean, example = "") => ({ english, korean, example });
const parse = (t) => plain(C.parseVocabCSV(t));

console.log("CSV 파서");
test("기본 헤더와 행", () => assert.deepEqual(parse("english,korean,example\napple,사과,An apple.\n").words, [W("apple", "사과", "An apple.")]));
test("BOM, CRLF, 마지막 줄바꿈 없음", () => assert.equal(parse("\uFEFFenglish,korean\r\na,가\r\nb,나").words.length, 2));
test("따옴표 안의 쉼표·따옴표·줄바꿈", () => assert.equal(parse('english,korean,example\na,가,"He said ""hi"",\nthen left."').words[0].example, 'He said "hi",\nthen left.'));
test("열 순서 무관, example 생략 가능", () => assert.deepEqual(parse("Korean, English\n사과, apple ").words, [W("apple", "사과")]));
test("빈칸·중복 행은 건너뛰고 개수 보고", () => {
  const r = parse("english,korean\napple,사과\nApple,사과\n,없음\nbanana,\n\n");
  assert.equal(r.words.length, 1); assert.equal(r.skipped, 3);
});
test("헤더 누락·빈 파일·단어 0개·닫히지 않은 따옴표는 오류", () => {
  for (const bad of ["apple,사과", "", "english,korean\n", 'english,korean\n"a,가']) assert.throws(() => C.parseVocabCSV(bad), undefined, JSON.stringify(bad));
});
test("내보내기 → 다시 읽기 왕복", () => {
  const words = [W("a,b", '따옴표 "x"', "line1\nline2"), W("plain", "평범")];
  assert.deepEqual(parse(C.toCSV(words)).words, words);
});
test("샘플: 100단어, 건너뛴 줄 0, 뜻 중복 0, 예문 있음", () => {
  const r = parse(read("sample-vocab.csv"));
  assert.equal(r.words.length, 100); assert.equal(r.skipped, 0);
  assert.equal(new Set(r.words.map((w) => w.korean)).size, 100);
  assert.ok(r.words.every((w) => w.example));
});
test("내장 샘플과 sample-vocab.csv가 동일", () => assert.equal(ctx.window.SAMPLE_CSV, read("sample-vocab.csv")));

console.log("퀴즈 채점");
test("철자: 대소문자·공백·마침표 무시", () => {
  assert.ok(C.gradeSpelling("  Apple. ", "apple"));
  assert.ok(C.gradeSpelling("take  care of", "take care of"));
  assert.ok(C.gradeSpelling("don’t", "don't"));
});
test("철자: 오타·빈 입력은 오답", () => {
  for (const s of ["aple", "apples", "", "   "]) assert.equal(C.gradeSpelling(s, "apple"), false, JSON.stringify(s));
});
test("철자: / 로 적은 복수 정답", () => {
  for (const s of ["color", "colour", "color/colour"]) assert.ok(C.gradeSpelling(s, "color/colour"), s);
});
test("4지선다 채점", () => {
  assert.ok(C.gradeChoice("사과", W("apple", "사과")));
  assert.equal(C.gradeChoice("배", W("apple", "사과")), false);
});
test("보기: 정답 1개 포함, 중복 없이 4개", () => {
  const deck = parse(read("sample-vocab.csv")).words;
  for (const w of deck) {
    const c = plain(C.makeChoices(w, deck));
    assert.equal(c.length, 4); assert.equal(new Set(c).size, 4); assert.ok(c.includes(w.korean));
  }
});
test("보기: 뜻이 같거나 단어가 적으면 있는 만큼만", () => {
  const deck = [W("big", "큰"), W("large", "큰"), W("small", "작은")];
  assert.deepEqual(plain(C.makeChoices(deck[0], deck)).sort(), ["작은", "큰"]);
});
test("오답 기록: 틀리면 추가, 연속 2번 맞히면 제외", () => {
  const p = C.asProgress(), w = W("apple", "사과"), deck = [w];
  C.record(p, w, false); assert.equal(C.wrongWords(deck, p).length, 1);
  C.record(p, w, true); assert.equal(C.wrongWords(deck, p).length, 1);
  C.record(p, w, true); assert.equal(C.wrongWords(deck, p).length, 0);
  assert.deepEqual(plain(C.stats(deck, p)), { total: 1, studied: 1, correct: 2, answered: 3, wrong: 0, accuracy: 67 });
});
test("'constructor' 같은 단어도 기록이 안전", () => {
  const p = C.asProgress({}), w = W("constructor", "생성자");
  assert.equal(C.stats([w], p).studied, 0);
  C.record(p, w, true); assert.equal(C.stats([w], p).correct, 1);
});
test("기록이 없으면 정답률은 null", () => assert.equal(C.stats([W("a", "가")], C.asProgress()).accuracy, null));
test("오늘의 단어: 안 본 단어 우선, 개수 제한", () => {
  const deck = [W("a", "가"), W("b", "나"), W("c", "다")], p = C.asProgress();
  C.record(p, deck[0], true);
  assert.deepEqual(plain(C.pickDaily(deck, p, 2)).map((w) => w.english).sort(), ["b", "c"]);
});

console.log("판매 규칙");
const offenders = (re) => files.flatMap((f) => (read(f).match(re) || []).map((m) => f + ": " + m));
test("border-radius 는 0만", () => {
  const all = files.filter((f) => /\.(css|html|js)$/.test(f))
    .flatMap((f) => [...read(f).matchAll(/(?:border(?:-[a-z]+)*-radius|borderRadius)\s*[:=]\s*([^;}\n"']+)/g)].map((m) => [f, m[1].trim()]));
  assert.ok(all.length > 0, "border-radius 선언이 하나도 없음");
  assert.deepEqual(all.filter(([, v]) => !/^0(px)?(\s*!important)?$/.test(v)), []);
});
test("외부 URL·원격 로딩 0", () => {
  assert.deepEqual(offenders(/\b(?:https?|wss?|ftp):\/\/\S+/gi), []);
  assert.deepEqual(offenders(/(?:src|href)\s*=\s*["']\/\/|url\(\s*["']?\/\/|@import\s|\bfetch\(|XMLHttp[R]equest|send[B]eacon/g), []);
});
test("index.html 이 부르는 파일은 모두 키트 안에 있음", () => {
  for (const m of read("index.html").matchAll(/(?:src|href)="([^"]+)"/g)) assert.ok(files.includes(m[1]), m[1]);
});
test("판매 문구: 금지어 0, '유료 템플릿' 표기", () => {
  assert.deepEqual(offenders(new RegExp("\uBB34\uB8CC", "g")), []);
  assert.ok(read("README.md").includes("유료 템플릿"));
});

// 비식별: 금지어를 평문으로 배포하지 않도록 SHA-256 앞 16자리 + 글자 수로만 보관
const DENY = [[2,"a1068cda03babe99"],[2,"161cef6d13360126"],[3,"ae899bb0a4adf9c4"],[3,"72a5b796553f8824"],[5,"4d4f1c9ac8d8a52b"],[7,"c6312bc16aad0d34"],[8,"57832558876048ec"],[10,"6f76ae38135a017e"],[12,"166f29d172a068a7"],[13,"268a18ff9f44045e"],[12,"0215292d5c5e183c"],[10,"96475d6ebdfb8931"],[8,"5da0b22e7738d282"],[5,"0eb3e35c2656973c"],[5,"0af6b4c17a5b83a2"],[8,"3c9e2e454f7e1eab"]];
test("비식별: 실명·기존 앱 이름·기존 데이터 파일명 0", () => {
  const banned = new Set(DENY.map(([, h]) => h)), sizes = [...new Set(DENY.map(([n]) => n))];
  const hits = [];
  for (const f of files) {
    const text = (f + "\n" + read(f)).normalize("NFC").toLowerCase();
    for (const n of sizes) for (let i = 0; i + n <= text.length; i++) {
      const h = createHash("sha256").update(text.slice(i, i + n)).digest("hex").slice(0, 16);
      if (banned.has(h)) hits.push(`${f} (위치 ${i}, ${n}글자)`);
    }
  }
  assert.deepEqual(hits, []);
});
test("비식별: 나이·학년·학교, 이메일, 토큰 형태 0", () => {
  assert.deepEqual(offenders(/\d+\s*(?:살|학년)|[가-힣]+(?:초등학교|중학교)/g), []);
  assert.deepEqual(offenders(/[\w.+-]+@[\w-]+\.[a-z]{2,}|gh[pousr]_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9_-]{20,}|AIza[\w-]{30,}/g), []);
});

console.log(`\n${pass} passed, ${fail} failed (검사 파일 ${files.length}개)`);
process.exit(fail ? 1 : 0);
