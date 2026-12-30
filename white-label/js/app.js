(function () {
  "use strict";
  var C = window.VocabCore, CFG = window.APP_CONFIG;
  var view = document.getElementById("view"), warn = document.getElementById("warn");
  var KEY = { deck: CFG.STORAGE_PREFIX + ".deck", progress: CFG.STORAGE_PREFIX + ".progress", daily: CFG.STORAGE_PREFIX + ".daily" };

  function showWarn(msg) { warn.textContent = msg; warn.hidden = !msg; }
  function load(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { showWarn("이 브라우저에는 저장할 수 없습니다. 창을 닫으면 내용이 사라집니다."); return false; }
  }

  function sampleDeck() { return C.parseVocabCSV(window.SAMPLE_CSV).words; }
  var saved = load(KEY.deck);
  var deck = Array.isArray(saved) && saved.length ? saved : sampleDeck();
  var progress = C.asProgress(load(KEY.progress));

  function answer(word, correct) { C.record(progress, word, correct); save(KEY.progress, progress); }

  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function dailyWords() {
    var d = load(KEY.daily), byKey = new Map(deck.map(function (w) { return [C.wordKey(w), w]; }));
    if (d && d.date === today()) {
      var list = d.keys.map(function (k) { return byKey.get(k); }).filter(Boolean);
      if (list.length) return list;
    }
    var picked = C.pickDaily(deck, progress, CFG.DAILY_COUNT);
    save(KEY.daily, { date: today(), keys: picked.map(C.wordKey) });
    return picked;
  }

  /* ---------- 음성 ---------- */
  var synth = window.speechSynthesis || null, voice = null;
  function findVoice() {
    if (!synth) return;
    var lang = CFG.SPEECH_LANG.toLowerCase(), list = synth.getVoices();
    function norm(v) { return v.lang.replace("_", "-").toLowerCase(); }
    voice = list.find(function (v) { return norm(v) === lang; }) ||
      list.find(function (v) { return norm(v).split("-")[0] === lang.split("-")[0]; }) || null;
  }
  findVoice();
  if (synth && synth.addEventListener) synth.addEventListener("voiceschanged", function () {
    var had = !!voice;
    findVoice();
    if (!had && voice && current === "quiz" && !session) render();
  });
  function speak(text) {
    if (!synth || !voice) return;
    synth.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.voice = voice; u.lang = voice.lang; u.rate = CFG.SPEECH_RATE;
    synth.speak(u);
  }

  /* ---------- DOM ---------- */
  function el(tag, attrs, kids) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "onclick" || k === "onchange" || k === "onsubmit") node[k] = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }
  function p(text, cls) { return el("p", { "class": cls || "", text: text }); }
  function btn(text, onclick, cls) { return el("button", { type: "button", "class": cls || "btn", text: text, onclick: onclick }); }
  function show(nodes) { view.replaceChildren.apply(view, nodes.filter(Boolean)); }
  function speakBtn(word) { return voice ? btn("발음 듣기", function () { speak(word.english); }) : null; }
  function wordList(words) {
    return el("ul", { "class": "list" }, words.map(function (w) {
      return el("li", {}, [el("b", { text: w.english }), el("span", { text: w.korean })]);
    }));
  }
  function stat(value, label) { return el("div", { "class": "stat" }, [el("b", { text: value }), el("span", { text: label })]); }
  function bar(done, total) {
    var fill = el("i");
    fill.style.width = (total ? done / total * 100 : 0) + "%";
    return el("div", { "class": "bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(total), "aria-valuenow": String(done) }, [fill]);
  }

  /* ---------- 화면 ---------- */
  var current = "home", session = null, cards = null;

  var VIEWS = {
    home: function () {
      var s = C.stats(deck, progress);
      show([
        el("div", { "class": "stats" }, [
          stat(String(s.total), "전체 단어"), stat(s.studied + " / " + s.total, "학습한 단어"),
          stat(s.accuracy === null ? "–" : s.accuracy + "%", "정답률"), stat(String(s.wrong), "복습할 오답")
        ]),
        bar(s.studied, s.total),
        btn("오늘의 단어 보기", function () { go("today"); }, "btn primary"),
        btn("퀴즈 풀기", function () { go("quiz"); })
      ]);
    },
    today: function () {
      var words = dailyWords();
      show([
        el("h2", { text: "오늘의 단어 " + words.length + "개" }),
        wordList(words),
        btn("플래시카드로 외우기", function () { startCards(words); }, "btn primary"),
        btn("이 단어로 4지선다", function () { startQuiz("choice", words); })
      ]);
    },
    cards: function () {
      if (!cards) cards = { words: C.shuffle(deck), i: 0, open: false };
      var w = cards.words[cards.i];
      if (!w) {
        show([el("h2", { text: "카드를 모두 넘겼습니다" }),
          btn("처음부터 다시", function () { cards = null; render(); }, "btn primary")]);
        return;
      }
      function next(known) {
        /* 모르는 카드만 오답에 올리고, '알아요'는 정답률에 넣지 않습니다. */
        if (!known) answer(w, false);
        cards.i++; cards.open = false; render();
      }
      show([
        p((cards.i + 1) + " / " + cards.words.length, "muted"), bar(cards.i, cards.words.length),
        el("button", { type: "button", "class": "card flash", onclick: function () { cards.open = !cards.open; render(); } }, [
          el("span", { "class": "word", text: w.english }),
          el("span", { "class": cards.open ? "meaning" : "muted", text: cards.open ? w.korean : "눌러서 뜻 보기" }),
          cards.open && w.example ? el("span", { "class": "example", text: w.example }) : null
        ]),
        speakBtn(w),
        el("div", { "class": "row" }, [
          btn("모르겠어요", function () { next(false); }, ""),
          btn("알아요", function () { next(true); }, "primary")
        ])
      ]);
    },
    quiz: function () {
      if (session) return renderQuestion();
      var few = deck.length < 2;
      show([
        el("h2", { text: "퀴즈 고르기" }),
        p(deck.length + "개 단어 중 " + Math.min(CFG.QUIZ_COUNT, deck.length) + "문제", "muted"),
        el("button", { type: "button", "class": "btn", text: "4지선다 · 뜻 고르기", onclick: function () { startQuiz("choice", deck); } }),
        btn("철자 입력 · 영어로 쓰기", function () { startQuiz("spell", deck); }),
        el("button", { type: "button", "class": "btn", text: "듣기 · 발음 듣고 뜻 고르기", onclick: function () { startQuiz("listen", deck); } }),
        voice ? null : p("영어 음성이 없는 브라우저라 듣기 퀴즈는 건너뜁니다.", "muted"),
        few ? p("퀴즈에는 단어가 2개 이상 필요합니다.", "warn") : null
      ]);
      var buttons = view.querySelectorAll("button");
      if (few) buttons.forEach(function (b) { b.disabled = true; });
      if (!voice) buttons[2].disabled = true;
    },
    wrong: function () {
      var words = C.wrongWords(deck, progress);
      if (!words.length) { show([el("h2", { text: "오답 복습" }), p("복습할 오답이 없습니다.", "muted")]); return; }
      show([
        el("h2", { text: "오답 복습 " + words.length + "개" }),
        p("연속으로 2번 맞히면 목록에서 빠집니다.", "muted"),
        btn("4지선다로 복습", function () { startQuiz("choice", words); }, "btn primary"),
        btn("철자로 복습", function () { startQuiz("spell", words); }),
        btn("카드로 복습", function () { startCards(words); }),
        wordList(words)
      ]);
    },
    deck: function () {
      var file = el("input", { type: "file", id: "csv", accept: ".csv,text/csv" });
      file.onchange = function () { if (file.files[0]) importFile(file.files[0]); };
      show([
        el("h2", { text: "단어장 " + deck.length + "개" }),
        el("label", { "for": "csv", text: "CSV 업로드 (첫 줄: english,korean,example) · 지금 단어장을 교체합니다" }),
        file,
        notice ? p(notice, "muted") : null,
        btn("지금 단어장 내보내기 (CSV)", function () { download("vocab-export.csv", C.toCSV(deck)); }, "btn primary"),
        btn("샘플 CSV 받기", function () { download("sample-vocab.csv", window.SAMPLE_CSV); }),
        btn("샘플 단어장으로 되돌리기", function () {
          if (!confirm("지금 단어장을 샘플로 바꿉니다. 필요하면 먼저 내보내세요.")) return;
          setDeck(sampleDeck()); notice = "샘플 단어장을 불러왔습니다."; render();
        }),
        btn("학습 기록 지우기", function () {
          if (!confirm("정답률과 오답 기록을 모두 지웁니다. 되돌릴 수 없습니다.")) return;
          progress = C.asProgress(); save(KEY.progress, progress);
          notice = "학습 기록을 지웠습니다."; render();
        }),
        wordList(deck)
      ]);
    }
  };

  var notice = "";
  function setDeck(words) {
    deck = words; cards = null; session = null; showWarn("");
    save(KEY.deck, deck); save(KEY.daily, null);
  }
  function decode(buffer) {
    /* 국내 엑셀의 'CSV(쉼표로 분리)'는 EUC-KR(CP949)로 저장됩니다. */
    try { return new TextDecoder("utf-8", { fatal: true }).decode(buffer); }
    catch (e) { return new TextDecoder("euc-kr").decode(buffer); }
  }
  function importFile(f) {
    f.arrayBuffer().then(function (buf) {
      var result = C.parseVocabCSV(decode(buf));
      setDeck(result.words);
      notice = result.words.length + "개를 불러왔습니다." +
        (result.skipped ? " (빈칸·중복 " + result.skipped + "줄 제외)" : "");
      render();
    }).catch(function (e) {
      notice = "불러오기 실패: " + e.message; render();
    });
  }
  function download(name, text) {
    var url = URL.createObjectURL(new Blob(["\uFEFF" + text.replace(/^\uFEFF/, "")], { type: "text/csv;charset=utf-8" }));
    var a = el("a", { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function startCards(words) { cards = { words: C.shuffle(words), i: 0, open: false }; session = null; setView("cards"); }
  function startQuiz(type, words) {
    session = { type: type, words: C.shuffle(words).slice(0, CFG.QUIZ_COUNT), i: 0, score: 0, done: null };
    setView("quiz");
    autoSpeak();
  }
  function autoSpeak() {
    if (session && session.type === "listen" && session.words[session.i]) speak(session.words[session.i].english);
  }

  function renderQuestion() {
    var s = session, w = s.words[s.i];
    if (!w) {
      show([
        el("h2", { text: "결과" }),
        el("div", { "class": "card" }, [el("p", { "class": "word", text: s.score + " / " + s.words.length })]),
        btn("다른 퀴즈 고르기", function () { session = null; render(); }, "btn primary"),
        btn("오답 복습으로", function () { go("wrong"); })
      ]);
      return;
    }
    var head = [p((s.i + 1) + " / " + s.words.length + " · 맞힌 문제 " + s.score, "muted"), bar(s.i, s.words.length)];
    function submit(correct, picked) {
      if (s.done) return;
      s.done = { correct: correct, picked: picked };
      if (correct) s.score++;
      answer(w, correct);
      render();
    }
    function advance() { s.i++; s.done = null; render(); autoSpeak(); }

    var body = [];
    if (s.type === "spell") {
      var input = el("input", { type: "text", id: "spell", autocomplete: "off", autocapitalize: "off", autocorrect: "off", spellcheck: "false" });
      if (s.done) { input.value = s.done.picked; input.disabled = true; }
      body.push(el("div", { "class": "card" }, [el("p", { "class": "meaning", text: w.korean }),
        p(w.english.split("/")[0].length + "글자 · 첫 글자 " + w.english.charAt(0), "muted")]));
      body.push(el("form", { onsubmit: function (e) {
        e.preventDefault();
        if (input.value.trim()) submit(C.gradeSpelling(input.value, w.english), input.value);
      } }, [
        el("label", { "for": "spell", text: "영어 단어를 입력하세요" }), input,
        s.done ? null : el("button", { type: "submit", "class": "btn primary", text: "확인" })
      ]));
    } else {
      if (!s.choices || s.choicesAt !== s.i) { s.choices = C.makeChoices(w, deck); s.choicesAt = s.i; }
      body.push(el("div", { "class": "card" }, s.type === "listen"
        ? [p("발음을 듣고 뜻을 고르세요", "muted"), btn("다시 듣기", function () { speak(w.english); })]
        : [el("p", { "class": "word", text: w.english })]));
      s.choices.forEach(function (c) {
        var cls = "btn choice";
        if (s.done && c === w.korean) cls += " right";
        else if (s.done && c === s.done.picked) cls += " wrong";
        var b = btn(c, function () { submit(C.gradeChoice(c, w), c); }, cls);
        if (s.done) b.disabled = true;
        body.push(b);
      });
      if (s.type === "listen" && !s.done) body.push(btn("안 들려요 · 건너뛰기", function () {
        s.words.splice(s.i, 1); render(); autoSpeak();
      }));
    }

    if (s.done) {
      body.push(el("div", { "class": "fb" + (s.done.correct ? "" : " no"), role: "status" }, [
        el("b", { text: s.done.correct ? "정답" : "오답" }),
        p(w.english + " — " + w.korean), w.example ? p(w.example, "example") : null
      ]));
      body.push(speakBtn(w));
      body.push(btn(s.i + 1 < s.words.length ? "다음 문제" : "결과 보기", advance, "btn primary"));
    }
    show(head.concat(body));
    var first = view.querySelector("#spell:not(:disabled)");
    if (first) first.focus();
  }

  function render() {
    VIEWS[current]();
    document.querySelectorAll("#nav button").forEach(function (b) {
      if (b.dataset.view === current) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
  }
  function setView(name) { current = name; render(); window.scrollTo(0, 0); }
  function go(name) {
    session = null; cards = null; notice = "";
    if (synth) synth.cancel();
    setView(name);
  }

  Object.keys(CFG.THEME).forEach(function (k) { document.documentElement.style.setProperty("--" + k, CFG.THEME[k]); });
  document.title = CFG.APP_NAME;
  document.getElementById("appName").textContent = CFG.APP_NAME;
  document.getElementById("subtitle").textContent = CFG.SUBTITLE;
  document.getElementById("nav").addEventListener("click", function (e) {
    if (e.target.dataset.view) go(e.target.dataset.view);
  });
  render();
})();
