/* English Talk - app logic. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var E = window.ETL;
  var VERSION = 'v1.0.0';

  var S = {
    topic: null, sceneIdx: 0, scene: null, step: 0, phase: 'idle',
    attempts: 0, correct: 0, total: 0, showText: false, finished: false,
    needsTap: false, listening: false, lastSpoken: '', lastTarget: '',
    fast: false, autoListen: true, gen: 0
  };

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var voices = [];
  var rec = null, heardFinal = '';

  /* ---------- speech out ---------- */
  function loadVoices() { try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; } }
  if ('speechSynthesis' in window) { loadVoices(); window.speechSynthesis.onvoiceschanged = loadVoices; }

  function pickVoice() {
    if (!voices.length) loadVoices();
    var pref = ['Google US English', 'Google UK English Female', 'Microsoft Aria', 'Microsoft Jenny', 'Samantha'];
    for (var i = 0; i < pref.length; i++) {
      for (var j = 0; j < voices.length; j++) {
        if ((voices[j].name || '').indexOf(pref[i]) === 0) return voices[j];
      }
    }
    var en = voices.filter(function (v) { return /^en(-|_)/i.test(v.lang || ''); });
    for (var k = 0; k < en.length; k++) if (/US/i.test(en[k].lang)) return en[k];
    return en[0] || null;
  }

  function speak(text, rate) {
    return new Promise(function (resolve) {
      var done = false;
      var fin = function () { if (done) return; done = true; resolve(); };
      window.__tts = window.__tts || [];
      window.__tts.push({ text: String(text), rate: rate || 0.95, at: Date.now() });
      if (S.fast) { setTimeout(fin, 20); return; }
      if (!('speechSynthesis' in window) || !text) { setTimeout(fin, 300); return; }
      try {
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(text);
        var v = pickVoice();
        if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'en-US'; }
        u.rate = rate || 0.95;
        u.pitch = 1;
        u.volume = 1;
        u.onend = fin;
        u.onerror = fin;
        window.speechSynthesis.speak(u);
      } catch (e) { /* fall through to the timer */ }
      setTimeout(fin, Math.min(25000, 2200 + String(text).length * 110));
    });
  }

  /* ---------- speech in ---------- */
  function setStatus(t) { var el = $('status'); if (el) el.textContent = t; }
  function micOn(on) { var b = $('btnMic'); if (b) b.classList.toggle('on', !!on); }

  function stopListening() {
    if (rec) { try { rec.onend = null; rec.onerror = null; rec.abort(); } catch (e) { } }
    rec = null; S.listening = false; micOn(false);
  }

  function startListening() {
    if (!SR) { setStatus('Speech recognition is not available in this browser. Tap Type instead.'); return; }
    if (S.listening) return;
    if (S.finished) return;
    heardFinal = '';
    try {
      rec = new SR();
      rec.lang = 'en-US';
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.continuous = false;
      rec.onstart = function () { S.listening = true; micOn(true); setStatus('Listening... speak now'); };
      rec.onresult = function (e) {
        var fin = '', int = '';
        for (var i = 0; i < e.results.length; i++) {
          var r = e.results[i];
          if (r.isFinal) fin += r[0].transcript + ' '; else int += r[0].transcript + ' ';
        }
        if (fin) heardFinal = (heardFinal + ' ' + fin).trim();
        if (int.trim()) setStatus('Hearing: "' + int.trim() + '"');
      };
      rec.onerror = function (e) {
        S.listening = false; micOn(false);
        var err = e && e.error;
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          S.needsTap = true;
          setStatus('Microphone is blocked. In Chrome tap the lock icon, allow the microphone, then tap the mic.');
        } else if (err === 'no-speech') {
          setStatus('I did not hear anything. Tap the mic and try again.');
        } else if (err === 'network') {
          setStatus('Speech needs internet. Check your connection and tap the mic again.');
        } else if (err === 'aborted') {
          /* we stopped it ourselves */
        } else {
          setStatus('Microphone problem (' + err + '). Tap the mic and try again.');
        }
      };
      rec.onend = function () {
        S.listening = false; micOn(false);
        var t = (heardFinal || '').trim();
        heardFinal = '';
        if (t && (S.phase === 'user' || S.phase === 'correct')) handleAnswer(t);
      };
      rec.start();
    } catch (err) {
      S.listening = false; micOn(false);
      setStatus('Could not start the microphone. Tap the mic and try again.');
    }
  }

  /* ---------- rendering ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function scroll() { var l = $('log'); l.scrollTop = l.scrollHeight; }
  function addBubble(who, text) {
    var d = document.createElement('div');
    d.className = 'bubble ' + who;
    d.textContent = text;
    $('log').appendChild(d); scroll();
    return d;
  }
  function updateStats() { $('chatStats').textContent = S.correct + ' / ' + S.total; }

  function showScreen(name) {
    ['home', 'scenes', 'chat'].forEach(function (n) {
      $('screen' + n.charAt(0).toUpperCase() + n.slice(1)).classList.toggle('hidden', n !== name);
    });
  }

  function buildHome() {
    var grid = $('topicGrid');
    grid.innerHTML = '';
    window.TOPICS.forEach(function (t) {
      var card = document.createElement('button');
      card.className = 'topic';
      card.innerHTML = '<span class="ic">' + t.icon + '</span><span class="tt">' + esc(t.title) +
        '</span><span class="bl">' + esc(t.blurb || '') + '</span><span class="cnt">' +
        t.scenes.length + ' scenes</span>';
      card.onclick = function () { openTopic(t.id); };
      grid.appendChild(card);
    });
  }

  function openTopic(id) {
    var t = window.TOPICS.filter(function (x) { return x.id === id; })[0];
    if (!t) return;
    stopAll();
    $('scenesTitle').textContent = t.icon + ' ' + t.title;
    var list = $('sceneList');
    list.innerHTML = '';
    t.scenes.forEach(function (sc, i) {
      var b = document.createElement('button');
      b.className = 'sceneBtn';
      var n = 0;
      sc.steps.forEach(function (s) { if (s.user) n++; });
      b.innerHTML = '<span class="st">' + esc(sc.title) + '</span><span class="sm">' +
        (sc.level ? esc(sc.level) + ' · ' : '') + n + ' answers</span>';
      b.onclick = function () { startScene(t.id, i); };
      list.appendChild(b);
    });
    showScreen('scenes');
  }

  function goHome() { stopAll(); showScreen('home'); }

  function stopAll() {
    S.gen++;
    try { window.speechSynthesis.cancel(); } catch (e) { }
    stopListening();
    S.phase = 'idle';
  }

  /* ---------- flow ---------- */
  function startScene(topicId, idx) {
    var t = window.TOPICS.filter(function (x) { return x.id === topicId; })[0];
    if (!t) return;
    stopAll();
    S.topic = t; S.sceneIdx = idx; S.scene = t.scenes[idx];
    S.step = 0; S.correct = 0; S.total = 0; S.attempts = 0;
    S.phase = 'ai'; S.finished = false; S.lastSpoken = ''; S.lastTarget = '';
    var gen = S.gen;
    $('log').innerHTML = '';
    $('chatTitle').textContent = t.title + ' · ' + S.scene.title;
    $('typeRow').classList.add('hidden');
    updateStats();
    showScreen('chat');
    setTimeout(function () { advance(gen); }, 200);
  }

  function advance(gen) {
    if (gen === undefined) gen = S.gen;
    if (gen !== S.gen) return;
    if (!S.scene || S.finished) return;
    if (S.step >= S.scene.steps.length) { finish(); return; }
    var st = S.scene.steps[S.step];
    if (st.ai) {
      S.lastSpoken = st.ai;
      addBubble('ai', st.ai);
      setStatus('Listen...');
      speak(st.ai, 0.95).then(function () {
        if (gen !== S.gen || S.finished) return;
        S.step++;
        setTimeout(function () { advance(gen); }, 180);
      });
    } else {
      S.phase = 'user'; S.attempts = 0;
      promptUser(gen);
    }
  }

  function promptUser(gen) {
    if (gen === undefined) gen = S.gen;
    if (gen !== S.gen) return;
    var st = S.scene.steps[S.step];
    if (!st || !st.user) return;
    S.lastTarget = st.user.say;
    setStatus(S.showText ? 'Your turn. Say: "' + st.user.say + '"' : 'Your turn. Tap the mic and answer.');
    if (!S.needsTap && S.autoListen) {
      setTimeout(function () { if (gen === S.gen && S.phase === 'user' && !S.finished) startListening(); }, 300);
    } else {
      setStatus('Your turn. Tap the mic and answer.');
    }
  }

  function handleAnswer(raw) {
    if (S.finished || !S.scene) return;
    var gen = S.gen;
    var st = S.scene.steps[S.step];
    if (!st || !st.user) return;
    var text = String(raw || '').trim();
    if (!text) { setStatus('I did not hear anything. Tap the mic and try again.'); return; }
    var best = E.bestScore(text, st.user.accept);
    var pass = best.score >= E.PASS;

    if (S.phase === 'user') {
      S.total++;
      if (pass) {
        S.correct++;
        updateStats();
        addBubble('user', text);
        var ok = document.createElement('div');
        ok.className = 'bubble okmark'; ok.textContent = '✔ Correct';
        $('log').appendChild(ok); scroll();
        setStatus('Correct.');
        speak('Good.').then(function () {
          if (gen !== S.gen) return;
          S.step++; S.phase = 'ai';
          setTimeout(function () { advance(gen); }, 120);
        });
      } else {
        addBubble('user', text);
        correction(text, st.user, false, gen);
      }
      return;
    }

    if (S.phase === 'correct') {
      if (pass) {
        S.correct++;
        updateStats();
        addBubble('user', text);
        setStatus('That is it.');
        speak('That is it. Good.').then(function () {
          if (gen !== S.gen) return;
          S.step++; S.phase = 'ai';
          setTimeout(function () { advance(gen); }, 120);
        });
      } else {
        S.attempts++;
        addBubble('user', text);
        if (S.attempts >= 2) {
          addBubble('ai', 'Let us come back to this one later.');
          setStatus('Moving on.');
          speak('Let us come back to this one later.').then(function () {
            if (gen !== S.gen) return;
            S.step++; S.phase = 'ai';
            setTimeout(function () { advance(gen); }, 120);
          });
        } else {
          correction(text, st.user, true, gen);
        }
      }
    }
  }

  function correction(heard, us, second, gen) {
    if (gen === undefined) gen = S.gen;
    var target = us.say;
    var miss = E.missingWords(heard, target);
    var box = document.createElement('div');
    box.className = 'bubble ai correct';
    var ar = document.createElement('div'); ar.className = 'ar'; ar.textContent = 'لأ، بتتقال كده';
    var en = document.createElement('div'); en.className = 'en';
    en.textContent = second ? 'Not quite. Listen again:' : "No, it's said like this:";
    var say = document.createElement('div'); say.className = 'say'; say.textContent = target;
    box.appendChild(ar); box.appendChild(en); box.appendChild(say);
    if (miss.length) {
      var m = document.createElement('div'); m.className = 'miss';
      m.textContent = 'You missed: ' + miss.join(', ');
      box.appendChild(m);
    }
    var h = document.createElement('div'); h.className = 'heard';
    h.textContent = 'I heard: "' + heard + '"';
    box.appendChild(h);
    $('log').appendChild(box); scroll();
    S.phase = 'correct'; S.lastSpoken = target;
    setStatus('Now you say it.');
    speak(second ? 'Not quite. Listen again.' : "No, it's said like this.")
      .then(function () { return speak(target, 0.8); })
      .then(function () {
        if (gen !== S.gen) return;
        if (S.phase === 'correct' && !S.needsTap && S.autoListen) startListening();
        else if (S.phase === 'correct') setStatus('Now you say it. Tap the mic.');
      });
  }

  function finish() {
    S.finished = true; S.phase = 'done';
    var pct = S.total ? Math.round(100 * S.correct / S.total) : 0;
    var box = document.createElement('div');
    box.className = 'bubble ai summary';
    box.innerHTML = '<div class="big">Scene finished</div><div>' + S.correct + ' of ' + S.total +
      ' correct (' + pct + '%)</div>';
    var row = document.createElement('div'); row.className = 'rowBtns';
    var b1 = document.createElement('button'); b1.className = 'primary'; b1.textContent = 'Repeat scene';
    b1.onclick = function () { startScene(S.topic.id, S.sceneIdx); };
    var b2 = document.createElement('button'); b2.className = 'ghost';
    var more = S.sceneIdx + 1 < S.topic.scenes.length;
    b2.textContent = more ? 'Next scene' : 'Topics';
    b2.onclick = function () { if (more) startScene(S.topic.id, S.sceneIdx + 1); else goHome(); };
    row.appendChild(b1); row.appendChild(b2); box.appendChild(row);
    $('log').appendChild(box); scroll();
    setTimeout(scroll, 60); setTimeout(scroll, 400);
    setStatus('Done.');
    speak('Well done. You finished this scene.');
  }

  function skip() {
    if (S.finished || !S.scene) return;
    if (S.phase !== 'user' && S.phase !== 'correct') return;
    stopListening();
    try { window.speechSynthesis.cancel(); } catch (e) { }
    var gen = S.gen;
    S.total++; updateStats();
    S.step++; S.phase = 'ai';
    addBubble('ai', 'No problem. Let us try the next one.');
    speak('No problem. Let us try the next one.').then(function () {
      if (gen !== S.gen) return;
      setTimeout(function () { advance(gen); }, 120);
    });
  }

  function replay() {
    var t = S.lastSpoken || S.lastTarget;
    if (!t) return;
    if (S.phase === 'correct' || S.phase === 'user') t = S.lastTarget || t;
    stopListening();
    speak(t, 0.8);
  }

  function toggleText() {
    S.showText = !S.showText;
    $('btnText').classList.toggle('active', S.showText);
    if (S.showText && S.phase === 'user' && S.lastTarget) setStatus('Your turn. Say: "' + S.lastTarget + '"');
    else if (S.phase === 'user') setStatus('Your turn. Tap the mic and answer.');
  }

  /* ---------- wiring ---------- */
  function init() {
    $('ver').textContent = VERSION;
    buildHome();
    showScreen('home');
    $('btnHome').onclick = goHome;
    $('btnMic').onclick = function () {
      if (S.listening) { stopListening(); setStatus('Stopped. Tap the mic to speak.'); }
      else if (S.phase === 'user' || S.phase === 'correct') startListening();
      else if (S.phase === 'ai' || S.phase === 'idle') setStatus('Wait for the app to finish speaking.');
    };
    $('btnReplay').onclick = replay;
    $('btnText').onclick = toggleText;
    $('btnSkip').onclick = skip;
    $('btnType').onclick = function () {
      var row = $('typeRow');
      row.classList.toggle('hidden');
      if (!row.classList.contains('hidden')) { $('typeInput').focus(); stopListening(); }
    };
    $('typeSend').onclick = function () {
      var v = $('typeInput').value.trim();
      if (!v) return;
      $('typeInput').value = '';
      handleAnswer(v);
    };
    $('typeInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') $('typeSend').click();
    });
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () { });
      });
    }
  }

  window.__app = {
    startScene: startScene,
    openTopic: openTopic,
    answer: handleAnswer,
    skip: skip,
    home: goHome,
    setFast: function (v) { S.fast = !!v; },
    setAutoListen: function (v) { S.autoListen = !!v; },
    tts: function () { return (window.__tts || []).slice(); },
    probeSpeech: function (text) {
      return new Promise(function (res) {
        if (!('speechSynthesis' in window)) { res({ ok: false, why: 'no speechSynthesis' }); return; }
        var t0 = Date.now(), done = false;
        var u = new SpeechSynthesisUtterance(text || 'Good evening, welcome to the table.');
        var v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; }
        u.rate = 0.95;
        u.onend = function () { if (!done) { done = true; res({ ok: true, ended: true, ms: Date.now() - t0, voice: v ? v.name : null, lang: v ? v.lang : null, voices: voices.length }); } };
        u.onerror = function (e) { if (!done) { done = true; res({ ok: false, why: 'error ' + (e && e.error), ms: Date.now() - t0, voices: voices.length }); } };
        try { window.speechSynthesis.speak(u); } catch (e) { done = true; res({ ok: false, why: 'throw ' + e.message }); return; }
        setTimeout(function () { if (!done) { done = true; res({ ok: false, why: 'timeout', speaking: window.speechSynthesis.speaking, voices: voices.length }); } }, 9000);
      });
    },
    probeRecognition: function () {
      return new Promise(function (res) {
        if (!SR) { res({ ok: false, why: 'no SpeechRecognition' }); return; }
        var r = new SR(); r.lang = 'en-US'; r.interimResults = true; r.continuous = false;
        var out = { started: false, error: null, transcript: null };
        r.onstart = function () { out.started = true; };
        r.onresult = function (e) { out.transcript = e.results[0][0].transcript; };
        r.onerror = function (e) { out.error = e && e.error; };
        r.onend = function () { setTimeout(function () { res(out); }, 300); };
        try { r.start(); } catch (e) { res({ ok: false, why: 'throw ' + e.message }); return; }
        setTimeout(function () { try { r.stop(); } catch (e) { } }, 4000);
        setTimeout(function () { res(out); }, 7000);
      });
    },
    state: function () {
      return {
        phase: S.phase, step: S.step, correct: S.correct, total: S.total,
        finished: S.finished, topic: S.topic && S.topic.id, scene: S.scene && S.scene.id,
        needsTap: S.needsTap, srAvailable: !!SR, voices: voices.length
      };
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
