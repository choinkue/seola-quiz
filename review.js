/* 📒 오답 노트 공통 코드
 * 새 저장소를 만들지 않고, 원래 쓰던 기록에 칸만 덧붙여요.
 *   펭귄 공부방: seola_review (공부 문제) · wv_wrong_mid1~3 (방학 영단어)
 *   수달 공부방: seolhun_v2 안의 wbox (오답 상자)
 * 덧붙이는 칸: n(틀린 횟수) · at(마지막으로 틀린 시각) · st(단계) · due(다음 복습 날) · sj(과목)
 * 복습 간격: 틀린 다음날 → 3일 → 7일. 세 번 모두 맞히면 졸업. */
(function (g) {
  "use strict";
  var STEPS = [1, 3, 7];
  var VOCAB_IDS = ["mid1", "mid2", "mid3"];
  var LS = g.localStorage;

  /* ---------- 날짜 ---------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return iso(new Date()); }
  function plus(days, from) { var d = from ? new Date(from) : new Date(); d.setDate(d.getDate() + days); return iso(d); }
  function numToIso(n) { n = +n; return n ? Math.floor(n / 10000) + "-" + pad(Math.floor(n % 10000 / 100)) + "-" + pad(n % 100) : ""; }
  function isoToNum(s) { return +String(s).replace(/-/g, ""); }
  function isoToTime(s) { var p = String(s || "").split("-"); return p.length === 3 ? new Date(+p[0], p[1] - 1, +p[2], 12).getTime() : 0; }

  /* ---------- 읽기 · 쓰기 (깨진 기록은 건드리지 않아요) ---------- */
  function read(key) { try { return JSON.parse(LS.getItem(key)); } catch (e) { return null; } }
  function write(key, v) { try { LS.setItem(key, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }

  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function boxId(x) { return "b" + hash([x.q, x.c && x.c[x.a], x.svg || "", x.big || "", x.bigText || ""].join("\u0001")); }

  /* ---------- 과목 이름 ---------- */
  var SUBJECT_RE = /(한국사|국어|수학|사회|과학|영어|한자)/;
  function studySubject(u) {
    var p = String(u || "").split("|"), k = p[0];
    if (k === "hist") return "한국사";
    if (k === "hanja") return "한자";
    if (k === "hackers" || k === "eng") return "영어";
    var m = String(p[1] || "").match(SUBJECT_RE);
    return m ? m[1] : "기타";
  }
  function isHanjaItem(x) { return !!x.hanjaOpts || x.tag === "훈음 고르기" || x.tag === "한자 찾기" || x.tag === "한자어 읽기" || /^한자/.test(x.from || ""); }
  function boxSubject(x) {
    if (x.sj && x.sj !== "기타") return x.sj;
    if (isHanjaItem(x)) return "한자";
    var t = (x.from || "") + " " + (x.tag || "");
    if (/계산/.test(t)) return "수학";
    var m = t.match(SUBJECT_RE);
    if (m) return m[1];
    return x.en ? "영어" : "기타";
  }

  /* ---------- 오답 목록 ---------- */
  function studyLocked(u) {
    var m = String(u || "").match(/^hanja\|한자 (\d)급/);
    if (!m) return false;
    var saved = read("seola_hanja_unlock") || {}, open = { "6": true, "5": false, "4": false };
    var v = typeof saved[m[1]] === "boolean" ? saved[m[1]] : open[m[1]];
    return v === false;
  }
  function item(src, id, raw, o) {
    return { src: src, id: id, raw: raw, subject: o.subject, n: o.n || 1, at: o.at || 0, st: o.st || 0, due: o.due || "" };
  }
  function studyItems() {
    var L = read("seola_review");
    if (!Array.isArray(L)) return [];
    return L.filter(function (x) { return x && Array.isArray(x.c) && !studyLocked(x.u); }).map(function (x) {
      return item("study", x.id, x, { subject: studySubject(x.u), n: x.n, at: x.at || isoToTime(numToIso(x.d)), st: x.st, due: numToIso(x.due) });
    });
  }
  /* 영단어 화면은 다시 틀려도 st·due를 그대로 두므로, at이 바뀌었으면 처음 단계로 봐요 */
  function vocabState(e) {
    if (e.due && e.sat === (e.at || 0)) return { st: e.st || 0, due: e.due };
    return { st: 0, due: e.at ? plus(STEPS[0], e.at) : "" };
  }
  function vocabItems() {
    var out = [];
    VOCAB_IDS.forEach(function (tid) {
      var W = read("wv_wrong_" + tid);
      if (!isObj(W)) return;
      Object.keys(W).forEach(function (en) {
        var e = W[en];
        if (!isObj(e) || !e.en || !e.ko) return;
        var s = vocabState(e);
        out.push(item("vocab:" + tid, en, e, { subject: "영단어", n: e.count, at: e.at, st: s.st, due: s.due }));
      });
    });
    return out;
  }
  function boxItems() {
    var S = read("seolhun_v2");
    if (!isObj(S) || !Array.isArray(S.wbox)) return { items: [], hidden: 0 };
    var open5 = !!S.hanja_unlock_5, seen = {}, out = [], hidden = 0;
    S.wbox.forEach(function (x) {
      if (!x || !Array.isArray(x.c)) return;
      var id = boxId(x);
      if (seen[id]) return;
      seen[id] = true;
      /* 5급 잠금: lk5 표시는 수달 공부방 화면이 붙여요. 표시가 없는 한자는 일단 숨겨요 */
      if (!open5 && isHanjaItem(x) && x.lk5 !== false) { hidden++; return; }
      var raw = !open5 && x.safe ? Object.assign({}, x, { c: x.safe.c, a: x.safe.a }) : x;
      out.push(item("box", id, raw, { subject: boxSubject(x), n: x.n, at: x.at || isoToTime(x.t), st: x.st, due: x.due }));
    });
    return { items: out, hidden: hidden };
  }
  function list(who) { return who === "seolhun" ? boxItems().items : studyItems().concat(vocabItems()); }
  function hiddenCount(who) { return who === "seolhun" ? boxItems().hidden : 0; }
  function isDue(it) { return !it.due || it.due <= today(); }
  function dueCount(who) { return list(who).filter(isDue).length; }

  /* ---------- 채점 결과 저장 ----------
   * practice(미리 연습): 맞혀도 단계를 올리지 않아요. 틀리면 처음 단계부터.
   * 돌려주는 값: "grad"(졸업) · "up"(다음 단계) · "keep"(연습) · "again"(내일 다시) · "" (저장 못 함) */
  function step(e, ok, practice) {
    if (ok && practice) return { result: "keep" };
    if (ok) {
      var st = (e.st || 0) + 1;
      return st >= STEPS.length ? { result: "grad" } : { result: "up", st: st, due: plus(STEPS[st]) };
    }
    return { result: "again", st: 0, due: plus(STEPS[0]) };
  }
  function answer(it, ok, practice, mine) {
    var now = Date.now(), r;
    if (it.src === "study") {
      var L = read("seola_review");
      if (!Array.isArray(L)) return "";
      var i = L.findIndex(function (x) { return x && x.id === it.id; });
      if (i < 0) return "";
      r = step(L[i], ok, practice);
      if (r.result === "grad") L.splice(i, 1);
      else if (r.result !== "keep") {
        L[i].st = r.st; L[i].due = isoToNum(r.due);
        if (!ok) { L[i].n = (L[i].n || 1) + 1; L[i].at = now; L[i].d = isoToNum(today()); }
      }
      return r.result === "keep" || write("seola_review", L) ? r.result : "";
    }
    if (it.src === "box") {
      var S = read("seolhun_v2");
      if (!isObj(S) || !Array.isArray(S.wbox)) return "";
      var same = S.wbox.filter(function (x) { return x && x.c && boxId(x) === it.id; });
      if (!same.length) return "";
      var x0 = same[0];
      r = step(x0, ok, practice);
      if (r.result === "keep") return r.result;
      S.wbox = S.wbox.filter(function (x) { return x === x0 || same.indexOf(x) < 0; });
      if (r.result === "grad") S.wbox.splice(S.wbox.indexOf(x0), 1);
      else {
        x0.st = r.st; x0.due = r.due;
        if (!ok) { x0.n = (x0.n || 1) + 1; x0.at = now; }
      }
      return write("seolhun_v2", S) ? r.result : "";
    }
    var key = "wv_wrong_" + it.src.split(":")[1], W = read(key);
    if (!isObj(W) || !W[it.id]) return "";
    var e = W[it.id];
    r = step(vocabState(e), ok, practice);
    if (r.result === "keep") return r.result;
    if (r.result === "grad") delete W[it.id];
    else {
      if (!ok) { e.count = (e.count || 0) + 1; e.at = now; e.mine = mine || ""; }
      e.st = r.st; e.due = r.due; e.sat = e.at || 0;
    }
    return write(key, W) ? r.result : "";
  }

  g.ReviewNote = { STEPS: STEPS, list: list, hiddenCount: hiddenCount, isDue: isDue, dueCount: dueCount, answer: answer, today: today, plus: plus, boxId: boxId };

  /* ================= 아래는 기존 화면에 붙는 부분 ================= */
  var doc = g.document;
  if (!doc || !doc.currentScript) return;
  /* 루트 review.html = 펭귄 공부방 전용. 수달 공부방은 seolhun/review.html 로 따로 가요 */
  var page = new URL("review.html", doc.currentScript.src).href;

  /* 펭귄 공부방 문제 화면: 틀릴 때마다 횟수·시각 기록 */
  if (typeof g.reviewWrong === "function" && typeof g.qid === "function") {
    var origWrong = g.reviewWrong;
    g.reviewWrong = function (o) {
      var id = g.qid(o), find = function (L) { return Array.isArray(L) ? L.find(function (x) { return x && x.id === id; }) : null; };
      var old = find(read("seola_review")), n = old ? (old.n || 1) + 1 : 1;
      var ret = origWrong.apply(this, arguments);
      var L = read("seola_review"), it = find(L);
      if (it) { it.n = n; it.at = Date.now(); write("seola_review", L); }
      return ret;
    };
  }

  /* 수달 공부방: S · save · boxAdd 는 seolhun/index.html 의 것을 그대로 써요 */
  var isBox = typeof g.boxAdd === "function" && typeof S !== "undefined" && typeof save === "function";
  function markLock(x) {
    if (!x || !isHanjaItem(x) || typeof isHJ5Item !== "function") return false;
    var lk = !!isHJ5Item(x), changed = x.lk5 !== lk;
    x.lk5 = lk;
    if (!lk && !S.hanja_unlock_5 && !x.safe && typeof hjSafeChoices === "function") {
      var y = hjSafeChoices(x);
      if (y !== x) { x.safe = { c: y.c, a: y.a }; changed = true; }
    }
    return changed;
  }
  if (isBox) {
    var origAdd = g.boxAdd;
    g.boxAdd = function (q, o) {
      var find = function () { return (S.wbox || []).find(function (x) { return wbSame(x, q); }); };
      var usable = q && q.c && q.a != null, old = usable ? find() : null, n = old ? (old.n || 1) + 1 : 1;
      var ret = origAdd.apply(this, arguments);
      var it = usable ? find() : null;
      if (it) {
        it.n = n; it.at = Date.now();
        if (o && o.bankKey && typeof bankSubject === "function") it.sj = bankSubject(o.bankKey);
        markLock(it); save();
      }
      return ret;
    };
    /* 원래 '오답 복습 상자'에서 또 틀려도 횟수를 세요 */
    var origRun = g.runMCQ;
    if (typeof origRun === "function") g.runMCQ = function (o) {
      if (o && o.review && o.bankKey === "wbox" && o.onAnswer) {
        var cb = o.onAnswer;
        o.onAnswer = function (q, good) {
          cb.apply(this, arguments);
          if (good) return;
          var it = (S.wbox || []).find(function (x) { return wbSame(x, q); });
          if (it) { it.n = (it.n || 1) + 1; it.at = Date.now(); save(); }
        };
      }
      return origRun.apply(this, arguments);
    };
    var changed = false;
    (S.wbox || []).forEach(function (x) { if (markLock(x)) changed = true; });
    if (changed) save();
  }

  /* 하단 탭에 '오답' 칸 붙이기 + 오늘 복습 배지 */
  var css = doc.createElement("style");
  css.textContent = "#tabs .rvn-tab,.tabs .rvn-tab{position:relative;border-radius:0px!important}" +
    ".rvn-tab .rvn-n{position:absolute;top:0;right:4px;min-width:20px;padding:0 4px;border-radius:0px;background:#d64545;color:#fff;font-size:12px;line-height:18px;font-style:normal;text-align:center}" +
    ".rvn-tab .rvn-i{display:block;font-style:normal;font-size:24px;line-height:32px}" +
    ".tabs .rvn-tab .rvn-i{font-size:22px;line-height:normal}";
  doc.head.appendChild(css);
  function badge(el, who) {
    var n = dueCount(who), b = el.querySelector(".rvn-n");
    el.setAttribute("aria-label", n ? "오답 노트, 오늘 복습 " + n + "개" : "오답 노트");
    if (!n) { if (b) b.remove(); return; }
    if (!b) { b = doc.createElement("b"); b.className = "rvn-n"; el.appendChild(b); }
    b.textContent = n > 99 ? "99+" : String(n);
  }
  var mainTabs = doc.getElementById("tabs");
  if (mainTabs) {
    var a = doc.createElement("a");
    a.className = "rvn-tab"; a.href = page;
    a.innerHTML = '<i class="rvn-i" aria-hidden="true">📒</i><span>오답</span>';
    mainTabs.appendChild(a);
    badge(a, "seola");
    g.addEventListener("hashchange", function () { badge(a, "seola"); });
    g.addEventListener("pageshow", function () { badge(a, "seola"); });
  }
  var app = isBox ? doc.getElementById("app") : null;
  if (app) {
    var addTab = function () {
      var nav = app.querySelector("nav.tabs");
      if (!nav || nav.querySelector(".rvn-tab")) return;
      var b = doc.createElement("button");
      b.type = "button"; b.className = "rvn-tab";
      b.innerHTML = '<i class="rvn-i" aria-hidden="true">📝</i>오답 노트';
      b.onclick = function () { g.location.href = new URL("review.html", g.location.href).href; };
      nav.appendChild(b);
      badge(b, "seolhun");
    };
    new MutationObserver(addTab).observe(app, { childList: true, subtree: true });
    addTab();
    /* 뒤로 가기로 돌아오면 옛 기록을 덮어쓰지 않게 새로 읽어요 */
    g.addEventListener("pageshow", function (e) { if (e.persisted) g.location.reload(); });
  }
})(typeof window !== "undefined" ? window : globalThis);
