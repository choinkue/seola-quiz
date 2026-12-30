/* DOM·저장소에 의존하지 않는 순수 로직 (verify.mjs가 그대로 테스트합니다) */
(function (root) {
  "use strict";

  function parseRows(text) {
    var rows = [], row = [], cell = "", quoted = false;
    text = String(text).replace(/^\uFEFF/, "");
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (quoted) {
        if (c === '"') {
          if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false;
        } else cell += c;
      } else if (c === '"' && cell === "") quoted = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else cell += c;
    }
    if (quoted) throw new Error("닫히지 않은 따옴표(\")가 있습니다.");
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (v) { return v.trim() !== ""; }); });
  }

  function wordKey(w) { return normalize(w.english); }

  function parseVocabCSV(text) {
    var rows = parseRows(text);
    if (!rows.length) throw new Error("빈 파일입니다.");
    var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
    var en = head.indexOf("english"), ko = head.indexOf("korean"), ex = head.indexOf("example");
    if (en < 0 || ko < 0) throw new Error("첫 줄에 english,korean 헤더가 필요합니다.");
    var words = [], seen = new Set(), skipped = 0;
    rows.slice(1).forEach(function (r) {
      var w = {
        english: (r[en] || "").trim(),
        korean: (r[ko] || "").trim(),
        example: ex < 0 ? "" : (r[ex] || "").trim()
      };
      var k = wordKey(w);
      if (!k || !w.korean || seen.has(k)) { skipped++; return; }
      seen.add(k); words.push(w);
    });
    if (!words.length) throw new Error("읽을 수 있는 단어가 없습니다.");
    return { words: words, skipped: skipped };
  }

  function toCSV(words) {
    function esc(v) {
      v = String(v == null ? "" : v);
      return /[",\r\n]/.test(v) || v !== v.trim() ? '"' + v.replace(/"/g, '""') + '"' : v;
    }
    return ["english,korean,example"].concat(words.map(function (w) {
      return [w.english, w.korean, w.example].map(esc).join(",");
    })).join("\r\n") + "\r\n";
  }

  function normalize(s) {
    return String(s).normalize("NFC").toLowerCase().replace(/[’‘]/g, "'")
      .replace(/\s+/g, " ").trim().replace(/[.!?]+$/, "");
  }

  /* 'color/colour'처럼 /로 적은 철자는 어느 쪽이든 정답 */
  function gradeSpelling(input, answer) {
    var got = normalize(input);
    if (!got) return false;
    return got === normalize(answer) || String(answer).split("/").some(function (a) { return got === normalize(a); });
  }

  function gradeChoice(picked, word) { return picked === word.korean; }

  function shuffle(list, rand) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor((rand || Math.random)() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function makeChoices(word, deck, rand) {
    var others = new Set();
    deck.forEach(function (w) { if (w.korean !== word.korean) others.add(w.korean); });
    return shuffle([word.korean].concat(shuffle(Array.from(others), rand).slice(0, 3)), rand);
  }

  /* 진도 기록: prototype 없는 객체라서 'constructor' 같은 단어도 안전 */
  function asProgress(raw) { return Object.assign(Object.create(null), raw || {}); }

  /* 틀리면 오답 목록에 올라가고, 연속 2번 맞히면 빠집니다. */
  function record(progress, word, correct) {
    var k = wordKey(word), p = progress[k] || { c: 0, w: 0, streak: 0, wrong: false };
    if (correct) { p.c++; p.streak++; if (p.streak >= 2) p.wrong = false; }
    else { p.w++; p.streak = 0; p.wrong = true; }
    progress[k] = p;
    return p;
  }

  function stats(deck, progress) {
    var s = { total: deck.length, studied: 0, correct: 0, answered: 0, wrong: 0, accuracy: null };
    deck.forEach(function (w) {
      var p = progress[wordKey(w)];
      if (!p) return;
      s.studied++; s.correct += p.c; s.answered += p.c + p.w;
      if (p.wrong) s.wrong++;
    });
    if (s.answered) s.accuracy = Math.round(s.correct / s.answered * 100);
    return s;
  }

  function wrongWords(deck, progress) {
    return deck.filter(function (w) { var p = progress[wordKey(w)]; return p && p.wrong; });
  }

  /* 아직 안 본 단어를 먼저, 남는 자리는 나머지에서 */
  function pickDaily(deck, progress, count, rand) {
    var fresh = [], old = [];
    deck.forEach(function (w) { (progress[wordKey(w)] ? old : fresh).push(w); });
    return shuffle(fresh, rand).concat(shuffle(old, rand)).slice(0, count);
  }

  root.VocabCore = {
    parseRows: parseRows, parseVocabCSV: parseVocabCSV, toCSV: toCSV, normalize: normalize, wordKey: wordKey,
    gradeSpelling: gradeSpelling, gradeChoice: gradeChoice, shuffle: shuffle, makeChoices: makeChoices,
    asProgress: asProgress, record: record, stats: stats, wrongWords: wrongWords, pickDaily: pickDaily
  };
})(typeof window !== "undefined" ? window : globalThis);
