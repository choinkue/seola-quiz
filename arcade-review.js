/* 🎮 미니게임 복습 (타임어택 · 연속 정답 콤보)
 * 문제 데이터는 읽기만 해요: winter-vocab-data.js (중학 영단어) · seolhun/bank.js (초2 문제 은행)
 * 저장 키(localStorage): arcade_best_v1 하나만 써요 — { 게임종류: {score, combo, at} }
 * 위쪽은 화면과 상관없는 순수 함수(tests/verify_arcade.mjs 에서 검사), 아래쪽은 화면이에요. */
(function(){
  "use strict";

  var LIMIT_MS = 10000, BASE_POINT = 10, MAX_MULT = 5, ROUND = 20, BEST_KEY = "arcade_best_v1";

  /* ---------- 콤보 · 점수 ---------- */
  function newState(){ return { score: 0, combo: 0, maxCombo: 0, right: 0, total: 0 }; }
  function comboMultiplier(combo){ return Math.max(1, Math.min(MAX_MULT, combo)); }
  function applyAnswer(s, ok){
    var combo = ok ? s.combo + 1 : 0;
    var gained = ok ? BASE_POINT * comboMultiplier(combo) : 0;
    return { score: s.score + gained, combo: combo, maxCombo: Math.max(s.maxCombo, combo), right: s.right + (ok ? 1 : 0), total: s.total + 1, gained: gained };
  }
  function accuracy(s){ return s.total ? Math.round(s.right / s.total * 100) : 0; }

  /* ---------- 타이머 ---------- */
  function remainingMs(startAt, now, limit){ limit = limit || LIMIT_MS; return Math.max(0, Math.min(limit, limit - (now - startAt))); }
  function isTimeUp(startAt, now, limit){ return remainingMs(startAt, now, limit) === 0; }

  /* ---------- 최고 기록 ---------- */
  function updateBest(store, setId, s, at){
    var out = {}, k;
    store = (store && typeof store === "object" && !Array.isArray(store)) ? store : {};
    for(k in store) out[k] = store[k];
    var old = out[setId] || { score: 0, combo: 0, at: "" };
    var isNew = s.score > (old.score || 0);
    out[setId] = { score: Math.max(old.score || 0, s.score), combo: Math.max(old.combo || 0, s.maxCombo), at: isNew ? (at || "") : (old.at || "") };
    return { store: out, isNew: isNew };
  }

  /* ---------- 문제 만들기 ---------- */
  function vocabWords(raw, trackId){
    var t = raw && raw[trackId];
    if(!t) return [];
    if(Array.isArray(t.words)) return t.words.slice();
    return Object.keys(t.days || {}).reduce(function(a, d){ return a.concat(t.days[d]); }, []);
  }
  function vocabPool(raw, trackIds){
    return trackIds.reduce(function(a, id){ return a.concat(vocabWords(raw, id)); }, [])
      .map(function(w){ return { q: w.en, a: w.ko, note: "", kind: "vocab" }; });
  }
  function bankPool(bank, subject){
    var g = (bank && bank[subject]) || {};
    return Object.keys(g).reduce(function(a, u){ return a.concat(g[u]); }, [])
      .map(function(r){ return { q: r[0], a: r[1], wrongs: r[2], note: r[3] || "", kind: "bank" }; });
  }
  function shuffle(list, rng){
    rng = rng || Math.random;
    var a = list.slice();
    for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function parts(ko){ return String(ko).split(",").map(function(x){ return x.trim(); }).filter(Boolean); }
  /* 영단어 보기: 정답과 뜻이 겹치는 말은 오답 보기에서 빼요. 같은 단어가 다른 뜻으로 또 있어도 빼요 */
  function makeQuestion(item, pool, rng){
    var wrongs;
    if(item.kind === "bank") wrongs = item.wrongs.slice();
    else {
      var used = {};
      pool.forEach(function(p){ if(p.q === item.q) parts(p.a).forEach(function(x){ used[x] = true; }); });
      wrongs = [];
      var cand = shuffle(pool, rng);
      for(var i = 0; i < cand.length && wrongs.length < 3; i++){
        var ps = parts(cand[i].a);
        if(cand[i].q === item.q || ps.some(function(x){ return used[x]; })) continue;
        ps.forEach(function(x){ used[x] = true; });
        wrongs.push(cand[i].a);
      }
    }
    return { q: item.q, a: item.a, note: item.note, kind: item.kind, choices: shuffle([item.a].concat(wrongs), rng) };
  }
  function makeRound(pool, n, rng){ return shuffle(pool, rng).slice(0, n || ROUND).map(function(it){ return makeQuestion(it, pool, rng); }); }

  var core = { LIMIT_MS: LIMIT_MS, BASE_POINT: BASE_POINT, MAX_MULT: MAX_MULT, ROUND: ROUND, BEST_KEY: BEST_KEY,
    newState: newState, comboMultiplier: comboMultiplier, applyAnswer: applyAnswer, accuracy: accuracy,
    remainingMs: remainingMs, isTimeUp: isTimeUp, updateBest: updateBest,
    vocabPool: vocabPool, bankPool: bankPool, shuffle: shuffle, makeQuestion: makeQuestion, makeRound: makeRound };
  if(typeof module !== "undefined" && module.exports) module.exports = core;
  if(typeof document === "undefined") return;

  /* ---------- 화면 ---------- */
  var app = document.getElementById("arcade");
  var RAW = window.WINTER_VOCAB || {};
  var BANK = typeof SEOLHUN_BANK !== "undefined" ? SEOLHUN_BANK : {};
  var SETS = [
    { id: "mid1", name: "중학 영단어 1단계", pool: function(){ return vocabPool(RAW, ["mid1"]); } },
    { id: "mid2", name: "중학 영단어 2단계", pool: function(){ return vocabPool(RAW, ["mid2"]); } },
    { id: "mid3", name: "중학 영단어 3단계", pool: function(){ return vocabPool(RAW, ["mid3"]); } },
    { id: "midall", name: "중학 영단어 모두 섞기", pool: function(){ return vocabPool(RAW, ["mid1", "mid2", "mid3"]); } },
    { id: "ma2", name: "초2 수학", pool: function(){ return bankPool(BANK, "ma"); } },
    { id: "ko2", name: "초2 국어", pool: function(){ return bankPool(BANK, "ko"); } }
  ];
  var game = null, tick = null, later = null;

  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]; }); }
  function $(id){ return document.getElementById(id); }
  function loadBest(){ try{ return JSON.parse(localStorage.getItem(BEST_KEY)) || {}; }catch(e){ return {}; } }
  function saveBest(v){ try{ localStorage.setItem(BEST_KEY, JSON.stringify(v)); }catch(e){} }
  function stop(){ clearInterval(tick); clearTimeout(later); tick = later = null; }
  function show(html){ app.innerHTML = html; window.scrollTo(0, 0); }

  function renderHome(){
    stop(); game = null;
    var best = loadBest();
    show('<div class="card"><h1>🎮 미니게임 복습</h1>'
      + '<p class="ar-sub">한 문제에 <b>10초</b>! 이어서 맞히면 점수가 ×2, ×3 … 최대 ×' + MAX_MULT + '까지 커져요.</p>'
      + SETS.map(function(s){
          var n = s.pool().length, b = best[s.id];
          return '<button type="button" class="ar-set" data-set="' + s.id + '"' + (n ? '' : ' disabled') + '>' + esc(s.name)
            + '<small>' + (n ? n + '문제 중 ' + Math.min(ROUND, n) + '문제' : '문제를 불러오지 못했어요')
            + (b ? ' · 최고 ' + (b.score || 0) + '점 · 최고 콤보 ' + (b.combo || 0) : '') + '</small></button>';
        }).join('') + '</div>');
    app.querySelectorAll("[data-set]").forEach(function(b){ b.onclick = function(){ start(b.getAttribute("data-set")); }; });
  }

  function start(setId){
    stop();
    var set = SETS.filter(function(s){ return s.id === setId; })[0];
    var items = makeRound(set.pool(), ROUND);
    if(!items.length){ renderHome(); return; }
    game = { set: set, items: items, idx: 0, state: newState(), wrong: [], startAt: 0, open: false };
    renderQuestion();
  }

  function renderQuestion(){
    stop();
    var q = game.items[game.idx], s = game.state;
    show('<div class="ar-top"><button type="button" class="soft ar-quit" id="quit">← 그만하기</button>'
      + '<span>' + (game.idx + 1) + ' / ' + game.items.length + '</span><span>점수 <b id="score">' + s.score + '</b></span></div>'
      + '<div class="ar-time"><i id="timebar"></i></div>'
      + '<div class="ar-info"><span id="sec">10초</span><span id="combo">' + (s.combo ? '🔥 ' + s.combo + '번 연속 · 다음 ×' + comboMultiplier(s.combo + 1) : '') + '</span></div>'
      + '<div class="card"><div class="ar-sub">' + (q.kind === "vocab" ? "알맞은 뜻을 골라요" : "알맞은 답을 골라요") + '</div>'
      + '<div class="ar-q' + (q.kind === "vocab" ? ' ar-en' : '') + '">' + esc(q.q) + '</div>'
      + q.choices.map(function(c, i){ return '<button type="button" class="opt ar-opt" data-i="' + i + '">' + esc(c) + '</button>'; }).join('')
      + '<div id="fb" aria-live="polite"></div></div>');
    $("quit").onclick = renderHome;
    app.querySelectorAll("[data-i]").forEach(function(b){ b.onclick = function(){ answer(q.choices[+b.getAttribute("data-i")]); }; });
    game.startAt = Date.now(); game.open = true;
    drawTime();
    tick = setInterval(drawTime, 100);
  }

  function drawTime(){
    var left = remainingMs(game.startAt, Date.now());
    $("timebar").style.width = (left / LIMIT_MS * 100) + "%";
    $("timebar").className = left <= 3000 ? "low" : "";
    $("sec").textContent = Math.ceil(left / 1000) + "초";
    if(left === 0) answer(null);
  }

  function answer(choice){
    if(!game || !game.open) return;
    game.open = false;
    var q = game.items[game.idx];
    var late = isTimeUp(game.startAt, Date.now());
    var ok = !late && choice === q.a;
    clearInterval(tick);
    game.state = applyAnswer(game.state, ok);
    if(!ok) game.wrong.push({ q: q.q, a: q.a, mine: late || choice === null ? "시간 초과" : choice });
    app.querySelectorAll("[data-i]").forEach(function(b){
      var c = q.choices[+b.getAttribute("data-i")];
      b.disabled = true;
      if(c === q.a) b.classList.add("ok"); else if(c === choice) b.classList.add("no");
    });
    $("score").textContent = game.state.score;
    $("combo").textContent = game.state.combo ? "🔥 " + game.state.combo + "번 연속" : "";
    var fb = $("fb");
    if(ok){
      fb.innerHTML = '<div class="ar-fb ok">⭕ 정답! +' + game.state.gained + '점' + (game.state.combo > 1 ? ' (×' + comboMultiplier(game.state.combo) + ')' : '') + '</div>';
      later = setTimeout(next, 900);
    } else {
      fb.innerHTML = '<div class="ar-fb no">' + (late || choice === null ? '⏰ 시간이 다 됐어요' : '❌ 아쉬워요')
        + '<div>정답: <b>' + esc(q.a) + '</b></div>' + (q.note ? '<div class="ar-sub">' + esc(q.note) + '</div>' : '') + '</div>'
        + '<button type="button" id="next">' + (game.idx + 1 < game.items.length ? '다음 문제 →' : '결과 보기 →') + '</button>';
      $("next").onclick = next;
      $("next").scrollIntoView({ block: "nearest" });
    }
  }

  function next(){
    if(!game) return;
    game.idx++;
    if(game.idx < game.items.length) renderQuestion(); else renderResult();
  }

  function renderResult(){
    stop();
    var s = game.state, setId = game.set.id;
    var up = updateBest(loadBest(), setId, s, new Date().toISOString());
    saveBest(up.store);
    var best = up.store[setId];
    show('<div class="card"><h2>🏁 끝! ' + esc(game.set.name) + '</h2>'
      + (up.isNew ? '<div class="ar-fb ok">🎉 새 최고 점수예요!</div>' : '')
      + '<div class="ar-score">' + s.score + '점</div>'
      + '<div class="ar-stats"><div>정답률<b>' + accuracy(s) + '%</b><small>' + s.right + ' / ' + s.total + '</small></div>'
      + '<div>최고 콤보<b>' + s.maxCombo + '</b><small>이번 판</small></div>'
      + '<div>최고 점수<b>' + best.score + '</b><small>콤보 ' + best.combo + '</small></div></div>'
      + '<button type="button" id="again">한 판 더!</button><button type="button" class="soft" id="home">다른 게임 고르기</button></div>'
      + '<div class="card"><h2>📝 틀린 문제 ' + game.wrong.length + '개</h2>'
      + (game.wrong.length ? game.wrong.map(function(w){
          return '<div class="ar-wrong"><div>' + esc(w.q) + '</div><div>정답: <b>' + esc(w.a) + '</b></div><div class="ar-sub">내 답: ' + esc(w.mine) + '</div></div>';
        }).join('') : '<p class="ar-sub">하나도 안 틀렸어요! 멋져요 🌟</p>') + '</div>');
    $("again").onclick = function(){ start(setId); };
    $("home").onclick = renderHome;
  }

  renderHome();
})();
