(() => {
  const DATA = window.SPEAK_DATA;
  const STORAGE_KEY = 'speakdaily_state_v1';

  const defaultState = {
    activeTab: 'pelajaran',
    activeDayId: 'day6',
    streak: 2,
    minutesDone: 1,
    minutesGoal: 10,
    completed: { day1: { morning: true }, day3: { morning: true }, day4: { morning: true }, day5: { morning: true } },
    masteredWords: ['wake up', 'brush (my teeth)', 'take (a shower)', 'messy', 'crowded', 'right now'],
    customWords: [],
    customVideos: [],
    dynamicDays: [],
    lastVideoId: 'v0',
    videoCategory: 'Semua',
    videoSearch: '',
    chatHistory: {},
    weeklyDays: [true, false, false, true, false, false, false],
    sessionsDone: 2,
    profileName: 'Kamu',
    levelCode: 'A2',
    levelLabel: 'Dasar–Menengah',
    ttsRate: 0.95,
    geminiApiKey: ''
  };

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch {
      return { ...defaultState };
    }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  // ==================== HELPERS ====================
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function addStudyMinutes(mins = 1) {
    state.minutesDone = Math.min(99, state.minutesDone + mins);
    const todayIdx = (new Date().getDay() + 6) % 7; // Mon=0..Sun=6
    state.weeklyDays[todayIdx] = true;
    saveState();
    renderTopBar();
  }

  function speakText(text, lang = 'en-US', slow = false) {
    if (!('speechSynthesis' in window)) {
      showToast('Browser ini belum mendukung suara TTS.');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = slow ? 0.68 : state.ttsRate;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find((v) => v.lang === lang && /Google|Samantha|Microsoft|Natural/i.test(v.name))
      || voices.find((v) => v.lang.startsWith(lang.slice(0, 2)));
    if (preferred) utter.voice = preferred;
    window.speechSynthesis.speak(utter);
  }

  let activeRecorderCleanup = null;
  let activeMicSession = null;

  // Patient manual Start/Stop recorder with live volume detection, proper SpeechRecognition
  // flush wait, honest error diagnostics, and full audio Blob recording.
  function togglePatientMic(sessionKey, { lang = 'en-US', onLive, onResult, onState }) {
    if (activeMicSession && activeMicSession.key === sessionKey) {
      activeMicSession.stop();
      return;
    }
    if (activeMicSession) {
      activeMicSession.cancel();
    }

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const hasMedia = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== 'undefined');
    if (!SR && !hasMedia) {
      showToast('Mic tidak didukung di browser ini. Coba pakai Chrome.');
      return;
    }

    let userStopped = false;
    let cancelled = false;
    let finished = false;
    let finalParts = [];
    let latestInterim = '';
    let speechError = null;
    let speechActive = false;
    let mediaRecorder = null;
    let mediaStream = null;
    let audioChunks = [];
    let audioCtx = null;
    let volTimer = null;
    let peakVol = 0;
    let startedAt = Date.now();
    let rec = null;
    let restartTimer = null;
    let pendingAudioUrl = null;
    let mediaDone = false;
    let speechDone = !SR;

    const getFullText = () => [...finalParts, latestInterim].join(' ').replace(/\s+/g, ' ').trim();

    const tryFinish = () => {
      if (finished || !userStopped) return;
      if (!mediaDone || !speechDone) return;
      finished = true;
      clearTimeout(restartTimer);
      clearInterval(volTimer);
      if (audioCtx) { try { audioCtx.close(); } catch {} }
      if (mediaStream) mediaStream.getTracks().forEach((t) => t.stop());
      if (activeMicSession && activeMicSession.key === sessionKey) activeMicSession = null;
      activeRecorderCleanup = null;
      if (onState) onState(false);
      if (!cancelled) {
        const text = getFullText();
        const durationSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
        onResult(text, pendingAudioUrl, { speechError, hadAudio: peakVol > 6 || !!text, durationSec });
      }
    };

    const stopAll = () => {
      if (userStopped) return;
      userStopped = true;
      clearTimeout(restartTimer);
      clearInterval(volTimer);

      if (rec && speechActive) {
        try { rec.stop(); } catch { speechDone = true; }
        // Safety timeout so we never hang waiting for SpeechRecognition flush
        setTimeout(() => { speechDone = true; tryFinish(); }, 650);
      } else {
        speechDone = true;
      }

      if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.onstop = () => {
          const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
          pendingAudioUrl = blob.size > 0 ? URL.createObjectURL(blob) : null;
          mediaDone = true;
          tryFinish();
        };
        try { mediaRecorder.stop(); } catch { mediaDone = true; tryFinish(); }
      } else {
        mediaDone = true;
        tryFinish();
      }
    };

    const cancelAll = () => {
      cancelled = true;
      stopAll();
    };

    activeMicSession = { key: sessionKey, stop: stopAll, cancel: cancelAll };
    activeRecorderCleanup = cancelAll;
    if (onState) onState(true);

    const startSpeech = () => {
      if (!SR || userStopped) { speechDone = true; return; }
      rec = new SR();
      rec.lang = lang;
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.onstart = () => { speechActive = true; };
      rec.onresult = (e) => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const t = e.results[i][0].transcript;
          if (e.results[i].isFinal) finalParts.push(t.trim());
          else interim += t;
        }
        latestInterim = interim.trim();
        if (onLive) onLive(getFullText(), peakVol);
      };
      rec.onerror = (e) => {
        speechError = e.error;
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
          showToast('Izin mic ditolak browser. Aktifkan izin mikrofon dulu.');
          cancelAll();
        }
      };
      rec.onend = () => {
        speechActive = false;
        if (!userStopped && !cancelled) {
          // Do not spin-loop if browser has no speech service (network error)
          if (speechError === 'network' || speechError === 'service-not-allowed') {
            speechDone = true;
            return;
          }
          restartTimer = setTimeout(() => {
            if (!userStopped && !cancelled) {
              try { startSpeech(); } catch {}
            }
          }, 200);
        } else {
          speechDone = true;
          tryFinish();
        }
      };
      try { rec.start(); } catch { speechDone = true; }
    };

    if (hasMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
        if (userStopped || cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        mediaStream = stream;
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) audioChunks.push(e.data); };
        mediaRecorder.start();

        // Live mic volume meter so user immediately sees mic hears their voice
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) {
            audioCtx = new AC();
            const src = audioCtx.createMediaStreamSource(stream);
            const analyser = audioCtx.createAnalyser();
            analyser.fftSize = 256;
            src.connect(analyser);
            const dataArr = new Uint8Array(analyser.frequencyBinCount);
            volTimer = setInterval(() => {
              analyser.getByteTimeDomainData(dataArr);
              let maxDev = 0;
              for (let i = 0; i < dataArr.length; i++) {
                const dev = Math.abs(dataArr[i] - 128);
                if (dev > maxDev) maxDev = dev;
              }
              if (maxDev > peakVol) peakVol = maxDev;
              if (onLive && !userStopped) onLive(getFullText(), maxDev);
            }, 180);
          }
        } catch {}

        startSpeech();
      }).catch((err) => {
        speechError = err?.name === 'NotAllowedError' ? 'not-allowed' : 'audio-capture';
        startSpeech();
      });
    } else {
      startSpeech();
    }
  }

  function renderVolBars(vol = 0) {
    const lvl = Math.min(5, Math.max(1, Math.ceil(vol / 10)));
    return '▁▂▃▅▇'.slice(0, lvl).padEnd(5, '·');
  }

  function getAllDays() {
    return [...(state.dynamicDays || []), ...DATA.days];
  }

  function getAllVocab() {
    const list = [];
    getAllDays().forEach((d) => d.vocab.forEach((v) => list.push({ ...v, source: d.label })));
    DATA.extraCollections.forEach((c) => c.words.forEach((v) => list.push({ ...v, source: c.title })));
    state.customWords.forEach((v) => list.push({ ...v, source: 'Kata Sendiri' }));
    return list;
  }

  function getActiveDay() {
    const days = getAllDays();
    return days.find((d) => d.id === state.activeDayId) || days[0];
  }

  // Automatic phonetic anti-medhok analyzer for ANY English word
  function getPhoneticCorrection(rawWord) {
    const w = rawWord.toLowerCase().replace(/[^a-z']/g, '');
    const dict = DATA.quickDict[w];
    const vocabHit = getAllVocab().find((v) => v.word.toLowerCase().split(/[\s(]/)[0] === w);
    if (dict) return { word: rawWord, ipa: dict.ipa || '', tip: dict.desc, meaning: dict.meaning };
    if (vocabHit) return { word: rawWord, ipa: vocabHit.ipa || '', tip: vocabHit.tip || vocabHit.usage, meaning: vocabHit.meaning };

    const tips = [];
    if (/th/.test(w)) tips.push('Bunyi "th": lidah dijepit tipis di antara gigi atas-bawah (jangan jadi t/d keras).');
    if (/v/.test(w)) tips.push('Bunyi "v": bibir bawah tempel gigi atas sambil bergetar (bukan f/p).');
    if (/f|ph/.test(w)) tips.push('Bunyi "f": hembusan tipis gigi atas ke bibir bawah (bukan p).');
    if (/^[bdg]/.test(w)) tips.push('Huruf awal b/d/g ringan ala Amerika (kurangi tekanan berat medhok).');
    if (/(st|nd|ks|ts|ed|t|d|k|s)$/.test(w)) tips.push('Konsonan akhir jangan hilang/tertelan—ucapkan tipis sampai tuntas.');
    if (!tips.length) tips.push('Dengar tombol 🔊 di samping lalu tirukan ritme & vokal Amerikanya.');
    return { word: rawWord, ipa: '', tip: tips.join(' '), meaning: '' };
  }

  // Extract all meaningful words from any Video transcript or Chat messages
  const STOP_WORDS = new Set([
    'the','a','an','and','or','but','if','in','on','at','to','for','of','is','am','are','was','were',
    'be','been','being','i','you','he','she','it','we','they','me','him','her','us','them','my','your',
    'his','our','their','this','that','these','those','do','does','did','have','has','had','so','just',
    'all','not','no','yes','can','will','would','could','should','about','what','when','where','who','how',
    'why','with','from','as','by','of','up','out','into','too','very','really','more','than','then','now',
    'there','here','its','im','dont','cant','didnt','wasnt','youre','theyre','hes','shes','thats','ive','id','ill',
    'one','two','some','any','much','many','like','get','got','go','going','make','say','said','see','know','want','need'
  ]);

  function extractVocabCandidates(lines) {
    const map = new Map();
    lines.forEach((line) => {
      const en = line.en || line.text || '';
      const id = line.id || line.idText || '';
      const tokens = en.split(/\s+/);
      tokens.forEach((raw) => {
        const clean = raw.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
        if (!clean || clean.length < 3) return;
        const noApos = clean.replace(/'/g, '');
        if (STOP_WORDS.has(noApos)) return;
        if (map.has(clean)) return;

        const dict = DATA.quickDict[clean];
        const existing = getAllVocab().find((v) => v.word.toLowerCase().replace(/[^a-z\s]/g, '').split(' ')[0] === clean);
        const phon = getPhoneticCorrection(clean);
        map.set(clean, {
          word: existing ? existing.word : clean,
          speak: existing ? existing.speak : clean,
          meaning: dict?.meaning || existing?.meaning || '(pilih untuk hafalan — ketuk suara US)',
          ipa: dict?.ipa || existing?.ipa || '',
          tip: dict?.desc || existing?.tip || phon.tip,
          usage: dict ? 'Dari sumber belajarmu' : (existing?.usage || 'Dari sumber belajarmu'),
          ex: en,
          exId: id,
          mastered: state.masteredWords.some((m) => m.toLowerCase().includes(clean))
        });
      });
    });
    return Array.from(map.values());
  }

  function detectImportantGrammar(lines) {
    const fullText = lines.map((l) => l.en || l.text || '').join(' ');
    const matched = (DATA.grammarDetectorRules || []).filter((r) => r.pattern.test(fullText));
    if (matched.length >= 2) return matched.slice(0, 2);
    const fallback = (DATA.grammarDetectorRules || []).slice(0, 2);
    return matched.length === 1 ? [matched[0], fallback.find((x) => x.id !== matched[0].id) || fallback[0]] : fallback;
  }

  function openVocabPicker(sourceTitle, sourceType, lines, onBack = null, ytId = null) {
    const candidates = extractVocabCandidates(lines);
    if (!candidates.length) {
      showToast('Belum ada kosakata yang cukup untuk diekstrak.');
      return;
    }
    // Pre-select up to 10 unmastered words
    const selected = new Set(
      candidates.filter((c) => !c.mastered).slice(0, 10).map((c) => c.word)
    );
    if (!selected.size) candidates.slice(0, 8).forEach((c) => selected.add(c.word));

    function renderPicker() {
      const listHtml = candidates.map((c, idx) => {
        const isSel = selected.has(c.word);
        return `
          <div class="picker-item ${isSel ? 'selected' : ''}" data-pick-idx="${idx}">
            <div class="picker-check">${isSel ? '✓' : ''}</div>
            <div style="flex:1; min-width:0;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                <strong style="font-size:15px;">${esc(c.word)}</strong>
                <button class="btn-mini orange" data-p-speak="${esc(c.speak)}" type="button">🔊</button>
              </div>
              <div style="font-size:13px; color:#ff9c52; font-weight:600;">${esc(c.meaning)} ${c.ipa ? `<span class="muted" style="font-family:monospace; font-size:11.5px;">${esc(c.ipa)}</span>` : ''}</div>
              <div class="muted" style="font-size:11.5px; margin-top:3px;">🗣️ ${esc(c.tip)}</div>
              <div class="muted" style="font-size:11.5px; margin-top:2px; font-style:italic;">"${esc(c.ex)}"</div>
            </div>
          </div>
        `;
      }).join('');

      openModal(`Pilih Kosakata (${sourceType})`, `
        <p class="muted" style="margin:0 0 10px; font-size:12.5px;">
          Sumber: <b>${esc(sourceTitle)}</b><br/>
          Centang kosakata yang mau kamu hafalin hari ini (yang udah tahu tidak usah dicentang). Nanti otomatis dibikinkan <b>Pagi (Vocab + Grammar) → Siang (Latihan) → Malam (Speaking)</b>!
        </p>
        <div style="display:flex; gap:8px; margin-bottom:12px;">
          <button class="btn-mini" id="pickAllBtn" type="button">Pilih Semua (${candidates.length})</button>
          <button class="btn-mini" id="pickNoneBtn" type="button">Kosongkan</button>
          ${onBack ? '<button class="btn-mini" id="pickBackBtn" type="button" style="margin-left:auto;">← Kembali</button>' : ''}
        </div>
        <div style="padding-bottom:74px;">${listHtml}</div>
        <div style="position:sticky; bottom:4px; background:#0e0e11; padding-top:8px;">
          <button class="btn-primary-orange" id="buildDailyPlanBtn" type="button">✨ Jadikan Materi Hari Ini (${selected.size} kata)</button>
        </div>
      `, `${selected.size} dipilih`);

      $('modalBody').querySelectorAll('[data-p-speak]').forEach((b) => {
        b.addEventListener('click', (e) => { e.stopPropagation(); speakText(b.dataset.pSpeak, 'en-US', false); });
      });
      $('modalBody').querySelectorAll('[data-pick-idx]').forEach((el) => {
        el.addEventListener('click', () => {
          const item = candidates[Number(el.dataset.pickIdx)];
          if (selected.has(item.word)) selected.delete(item.word);
          else selected.add(item.word);
          renderPicker();
        });
      });
      $('pickAllBtn').onclick = () => { candidates.forEach((c) => selected.add(c.word)); renderPicker(); };
      $('pickNoneBtn').onclick = () => { selected.clear(); renderPicker(); };
      if ($('pickBackBtn')) $('pickBackBtn').onclick = onBack;

      $('buildDailyPlanBtn').onclick = () => {
        const chosen = candidates.filter((c) => selected.has(c.word));
        if (!chosen.length) { showToast('Pilih minimal 1 kosakata dulu ya!'); return; }

        const formulas = detectImportantGrammar(lines);
        // Build shadowing lines from source lines containing chosen words
        const chosenSet = new Set(chosen.map((c) => c.word.toLowerCase().split(' ')[0]));
        let relevantLines = lines.filter((l) => {
          const txt = (l.en || l.text || '').toLowerCase();
          return Array.from(chosenSet).some((w) => txt.includes(w));
        });
        if (!relevantLines.length) relevantLines = lines.slice(0, 5);
        relevantLines = relevantLines.slice(0, 6);

        const shadowing = relevantLines.map((l, rIdx) => {
          const en = l.en || l.text || '';
          const matchedWord = chosen.find((c) => en.toLowerCase().includes(c.word.toLowerCase().split(' ')[0]));
          const origPos = lines.indexOf(l);
          const nextOrig = origPos >= 0 ? lines[origPos + 1] : null;
          const startT = typeof l.t === 'number' ? l.t : null;
          const endT = (startT !== null && nextOrig && typeof nextOrig.t === 'number' && nextOrig.t > startT)
            ? nextOrig.t
            : (startT !== null ? startT + Math.max(4, en.split(' ').length * 0.45) : null);
          return {
            en,
            t: startT,
            endT,
            ipa: matchedWord?.ipa ? `Fokus kata "${matchedWord.word}" ${matchedWord.ipa}` : 'Ikuti ritme & konsonan akhir ala Amerika',
            tip: matchedWord?.tip || 'Perhatikan konsonan akhir & b/d/g ringan.'
          };
        });

        const exercises = relevantLines.map((l) => {
          const en = l.en || l.text || '';
          const idPrompt = (l.id || l.idText)
            ? (l.id || l.idText)
            : `Susun/terjemahkan kalimat pakai kata kunci: ${chosen.filter((c) => en.toLowerCase().includes(c.word.toLowerCase().split(' ')[0])).map((c) => c.word).join(', ') || chosen[0].word}`;
          const kws = chosen
            .filter((c) => en.toLowerCase().includes(c.word.toLowerCase().split(' ')[0]))
            .map((c) => c.word.split(' ')[0])
            .slice(0, 3);
          return { id: idPrompt, ans: en, keywords: kws };
        });

        const shortTitle = sourceTitle.length > 26 ? sourceTitle.slice(0, 26) + '…' : sourceTitle;
        const newDayId = 'dyn-' + Date.now();
        const newDay = {
          id: newDayId,
          label: `Paket ${sourceType}`,
          type: `${chosen.length} Kata`,
          title: shortTitle,
          ytId: ytId || null,
          mascotTip: `Paket dari ${sourceType}: kuasai ${chosen.length} kosakata pilihanmu + ${formulas[0].title}!`,
          formulas,
          vocab: chosen,
          shadowing,
          exercises
        };

        state.dynamicDays = [newDay, ...(state.dynamicDays || [])].slice(0, 10);
        state.activeDayId = newDayId;
        saveState();
        closeModal();
        switchTab('pelajaran');
        showToast(`Paket harian (${chosen.length} kata + grammar) siap di Pelajaran!`);
      };
    }

    renderPicker();
  }

  // ==================== STRICT GRAMMAR CHECKER ====================
  function checkSentenceStrict(userRaw, exercise = null) {
    const text = (userRaw || '').trim();
    if (!text) return { grade: 'Salah', cls: 'grade-salah', notes: ['Kalimat masih kosong.'] };

    const low = text.toLowerCase();
    const notes = [];
    let isWrong = false;
    let isUnnatural = false;

    if (/\bbecause\b.*\bso\b/.test(low)) {
      isWrong = true;
      notes.push('Jangan gabung "because" dan "so" dalam satu kalimat—pilih salah satu.');
    }
    if (/\bi\s+(waiting|finding|looking|working|eating|watching|cleaning|charging)\b/.test(low)) {
      isWrong = true;
      notes.push('Wajib pasang "I\'m" / "I am" sebelum Verb-ing (Kotak 2).');
    }
    if (/\bwaiting\s+(my|the|a|him|her|you)\b/.test(low)) {
      isWrong = true;
      notes.push('"wait" wajib pakai "for" kalau ada objek → "waiting for ...".');
    }
    if (/\bmassage\b/.test(low)) {
      isWrong = true;
      notes.push('"massage" artinya pijat! Pesan makanan = "order food".');
    }
    if (/\bfood\s+are\b/.test(low)) {
      isWrong = true;
      notes.push('"food" tak terhitung → pakai "the food is", bukan "are".');
    }
    if (/\bthe food\s+(too|really|very|so|salty|greasy|expensive|pricey)\b/.test(low)) {
      isWrong = true;
      notes.push('Hilang "is" sebelum kata sifat → "the food is ...".');
    }
    if (/\bbecause\s+(always|already|still|wet|noisy|crowded|quiet|too|really)\b/.test(low)) {
      isWrong = true;
      notes.push('Hilang subjek + be setelah "because" → wajib "because it\'s ...".');
    }
    if (/\bat home\s+is\b/.test(low) || /\bthis home\b/.test(low)) {
      isWrong = true;
      notes.push('Jangan jadikan "at home" subjek → mulai dengan "It\'s ... at home".');
    }
    if (/\bto\s*night\s+later\b/.test(low) || /\btonight\s+later\b/.test(low)) {
      isWrong = true;
      notes.push('Urutan kebalik → yang benar "later tonight" (tonight 1 kata).');
    }
    if (/\bspend\b.*\bfor\s+food\b/.test(low) || /\bover my money\b/.test(low)) {
      isWrong = true;
      notes.push('Polanya "spend too much money on food" (pakai "on", bukan "for").');
    }
    if (/\bgreazy\b/.test(low)) {
      isWrong = true;
      notes.push('Salah eja: yang benar "greasy" (pakai s).');
    }
    if (/\bbecausse\b/.test(low)) {
      isWrong = true;
      notes.push('Typo: yang benar "because" (s-nya satu).');
    }
    if (/\bhandphone\b/.test(low)) {
      isUnnatural = true;
      notes.push('Native Amerika bilang "phone", bukan "handphone".');
    }
    if (/\btake a bath\b/.test(low)) {
      isUnnatural = true;
      notes.push('Mandi harian di Amerika pakai "take a shower" (take a bath = berendam).');
    }
    if (/\b(take|get) a rest\b/.test(low)) {
      isUnnatural = true;
      notes.push('Cukup pakai "rest" atau "get some rest" (tanpa "a").');
    }
    if (/\bdont\b/.test(low)) {
      isWrong = true;
      notes.push('Kurang tanda petik: "don\'t".');
    }

    if (exercise) {
      const missing = (exercise.keywords || []).filter((kw) => !low.includes(kw.toLowerCase()));
      if (missing.length > 0 && !isWrong) {
        // Check close similarity
        const cleanUser = low.replace(/[^a-z0-9\s']/g, '').replace(/\s+/g, ' ').trim();
        const cleanAns = exercise.ans.toLowerCase().replace(/[^a-z0-9\s']/g, '').replace(/\s+/g, ' ').trim();
        if (cleanUser !== cleanAns) {
          isWrong = true;
          notes.push(`Bagian kunci yang belum pas/hilang: ${missing.map((k) => `"${k}"`).join(', ')}.`);
        }
      }
    }

    if (isWrong) return { grade: 'Salah', cls: 'grade-salah', notes };
    if (isUnnatural) return { grade: 'Kurang natural', cls: 'grade-kurang', notes };
    return { grade: 'Bener', cls: 'grade-bener', notes: ['Struktur & pilihan kata sudah tepat.'] };
  }

  function renderGaugeHtml(targetText, heardText, audioUrl = null, ytClip = null, meta = {}) {
    const cleanWord = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, '');
    const origWords = targetText.split(/\s+/);
    const hasTranscript = !!(heardText && heardText.trim() && !heardText.startsWith('(Suara terekam'));

    let pct = 0;
    let spans = '';
    let focusWords = [];

    if (hasTranscript) {
      const heardSet = new Set(heardText.split(/\s+/).map(cleanWord).filter(Boolean));
      let hits = 0;
      spans = origWords.map((w) => {
        const cw = cleanWord(w);
        const ok = !cw || heardSet.has(cw);
        if (ok && cw) hits++;
        if (!ok && cw && !focusWords.includes(cw)) focusWords.push(cw);
        return `<span class="${ok ? 'gw-ok' : 'gw-fix'}">${esc(w)}</span>`;
      }).join(' ');
      const total = Math.max(1, origWords.filter((w) => cleanWord(w)).length);
      pct = Math.round((hits / total) * 100);
    } else {
      // Pick the trickiest anti-medhok words from the target sentence so user ALWAYS gets pronunciation feedback
      spans = origWords.map((w) => `<span style="color:#e4e4e7;">${esc(w)}</span>`).join(' ');
      focusWords = origWords
        .map(cleanWord)
        .filter((cw) => cw.length >= 4 && !STOP_WORDS.has(cw.replace(/'/g, '')))
        .filter((cw, idx, arr) => arr.indexOf(cw) === idx)
        .slice(0, 5);
    }

    const arcLen = 220;
    const offset = (arcLen * (1 - pct / 100)).toFixed(1);

    let diagBanner = '';
    if (!hasTranscript) {
      if (meta.speechError === 'network') {
        diagBanner = `<div class="vocab-tip" style="text-align:left; background:rgba(245,158,11,0.14); color:#fde68a;">⚠️ Browser yang dipakai sekarang tidak terhubung ke mesin transkrip suara otomatis (error: network). Rekaman suaramu tetap tersimpan di bawah untuk dibandingin langsung dengan <b>🎬 Asli YT</b>. Untuk skor <b>% otomatis</b>, buka link ini di <b>Google Chrome / Safari HP</b>.</div>`;
      } else if (meta.speechError === 'not-allowed') {
        diagBanner = `<div class="vocab-tip" style="text-align:left; background:rgba(239,68,68,0.16); color:#fca5a5;">⚠️ Izin mikrofon masih diblokir browser. Klik ikon gembok di address bar lalu izinkan Mikrofon.</div>`;
      } else if (meta.hadAudio === false) {
        diagBanner = `<div class="vocab-tip" style="text-align:left; background:rgba(245,158,11,0.14); color:#fde68a;">⚠️ Suara mic belum terdeteksi masuk (terlalu pelan atau mic sedang mute). Coba bicara lebih dekat ke mic lalu tekan <b>⏹ Selesai</b>.</div>`;
      } else {
        diagBanner = `<div class="vocab-tip" style="text-align:left; background:rgba(245,158,11,0.14); color:#fde68a;">⚠️ Teks belum terbaca otomatis, tapi rekaman suaramu sudah tersimpan di bawah—putar <b>🎬 Asli YT</b> lalu bandingkan langsung sama suaramu!</div>`;
      }
    }

    const fixHtml = focusWords.length
      ? `
        <div class="speech-fix-list">
          <div style="font-size:12px; font-weight:700; color:#ff9c52;">🔍 ${hasTranscript ? `Koreksi Pengucapan (${focusWords.length} kata masih meleset)` : `Fokus Cek Pengucapan Anti-Medhok (${focusWords.length} kata kunci)`}:</div>
          ${focusWords.slice(0, 5).map((mw) => {
            const c = getPhoneticCorrection(mw);
            return `
              <div class="speech-fix-row">
                <div class="speech-fix-top">
                  <span><strong>${esc(c.word)}</strong> ${c.ipa ? `<span style="color:#ff9c52; font-family:monospace;">${esc(c.ipa)}</span>` : ''}</span>
                  <button class="btn-mini orange" data-fix-speak="${esc(c.word)}" type="button">🔊 Latih</button>
                </div>
                <div class="muted">${esc(c.tip)}</div>
              </div>
            `;
          }).join('')}
        </div>
      `
      : `<div style="margin-top:10px; font-size:12.5px; color:#4ade80; font-weight:700;">✓ Semua kata tertangkap jelas! Bandingkan intonasimu lewat rekaman di bawah.</div>`;

    return `
      <div class="gauge-card">
        <div class="muted" style="font-size:11.5px; margin-bottom:10px; text-align:left;">✨ Umpan balik &amp; koreksi suara</div>
        ${hasTranscript ? `
          <div class="gauge-svg-wrap">
            <svg viewBox="0 0 180 105" width="170" height="98">
              <path d="M 20 90 A 70 70 0 0 1 160 90" fill="none" stroke="#2c2c34" stroke-width="12" stroke-linecap="round" />
              <path d="M 20 90 A 70 70 0 0 1 160 90" fill="none" stroke="#ff7300" stroke-width="12" stroke-linecap="round" stroke-dasharray="${arcLen}" stroke-dashoffset="${offset}" />
            </svg>
            <div class="gauge-pct">${pct}%</div>
          </div>
        ` : ''}
        <div class="gauge-words">${spans}</div>
        ${hasTranscript ? `<div class="muted" style="font-size:12px; margin-top:10px;">Terdengar: <em>"${esc(heardText)}"</em></div>` : diagBanner}
        ${audioUrl ? `
          <div style="margin-top:12px; padding-top:10px; border-top:1px solid var(--border);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
              <span class="muted" style="font-size:11.5px;">🎧 Rekaman suaramu:</span>
              <div style="display:flex; gap:5px;">
                ${ytClip && typeof ytClip.startT === 'number' ? `
                  <button class="btn-mini orange" data-yt-play="${ytClip.startT}" data-yt-end="${ytClip.endT}" data-yt-rate="1" type="button">🎬 Asli YT</button>
                  <button class="btn-mini" data-yt-play="${ytClip.startT}" data-yt-end="${ytClip.endT}" data-yt-rate="0.75" type="button">🐢 0.75x</button>
                ` : `
                  <button class="btn-mini" data-fix-speak="${esc(targetText)}" type="button">🔊 Bandingkan US</button>
                `}
              </div>
            </div>
            <audio controls src="${audioUrl}" style="width:100%; height:36px;"></audio>
          </div>
        ` : ''}
        ${fixHtml}
      </div>
    `;
  }

  function openWordLookup(rawWord, onBack) {
    const clean = rawWord.toLowerCase().replace(/[^a-z']/g, '');
    const dictHit = DATA.quickDict[clean];
    const vocabHit = getAllVocab().find((v) => v.word.toLowerCase().includes(clean) && clean.length >= 3);
    const info = dictHit || (vocabHit ? {
      meaning: vocabHit.meaning,
      ipa: vocabHit.ipa,
      desc: vocabHit.tip || vocabHit.usage,
      ex: vocabHit.ex || '',
      exId: vocabHit.meaning
    } : {
      meaning: 'Ketuk tombol suara untuk melatih pelafalan',
      ipa: '',
      desc: 'Kata dari subtitle video. Kamu bisa simpan ke Kosakata untuk dilatih nanti.',
      ex: rawWord,
      exId: ''
    });

    const isSaved = state.customWords.some((x) => x.word.toLowerCase() === clean);
    openModal('Arti Kata', `
      <div class="word-popup-card">
        <div class="word-popup-top">
          <button class="bookmark-circle" id="wpSpeakBtn" type="button">🔊</button>
          <div>
            <div class="word-popup-word">${esc(clean || rawWord)}</div>
            <div class="word-popup-meaning">${esc(info.meaning)}</div>
            ${info.ipa ? `<div class="vocab-ipa" style="margin-top:4px;">${esc(info.ipa)}</div>` : ''}
          </div>
          <button class="bookmark-circle ${isSaved ? 'saved' : ''}" id="wpSaveBtn" type="button">🔖</button>
        </div>
        <p class="muted" style="font-size:13.5px; line-height:1.45; margin:8px 0;">${esc(info.desc)}</p>
        ${info.ex ? `
          <div class="word-popup-example">
            <div style="font-weight:700; font-size:14.5px;">${esc(info.ex)}</div>
            ${info.exId ? `<div class="muted" style="font-size:12.5px; margin-top:4px;">${esc(info.exId)}</div>` : ''}
          </div>
        ` : ''}
      </div>
      <button class="btn-primary-orange" id="wpBackBtn" type="button" style="margin-top:16px;">Lanjut</button>
    `, 'Kamus');

    $('wpSpeakBtn').onclick = () => speakText(clean || rawWord, 'en-US', false);
    $('wpSaveBtn').onclick = () => {
      if (!state.customWords.some((x) => x.word.toLowerCase() === clean)) {
        state.customWords.unshift({ word: clean || rawWord, speak: clean || rawWord, meaning: info.meaning, ipa: info.ipa || '', tip: info.desc, usage: 'Disimpan dari Video', ex: info.ex || '' });
        saveState();
        $('wpSaveBtn').classList.add('saved');
        showToast(`"${clean}" disimpan ke Kosakata!`);
      } else {
        showToast('Sudah tersimpan di Kosakata.');
      }
    };
    $('wpBackBtn').onclick = () => { if (onBack) onBack(); else closeModal(); };
  }

  function openRoadmapModal() {
    openModal('Rencana Belajarmu', `
      <h2 style="margin:0 0 12px; font-size:20px; line-height:1.25;">Target bicara bahasa Inggris lebih natural dalam 30 hari</h2>
      <div class="roadmap-card">
        <svg viewBox="0 0 340 165" width="100%" height="165">
          <defs>
            <linearGradient id="rmGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stop-color="#8b7d72" />
              <stop offset="100%" stop-color="#ff7300" />
            </linearGradient>
          </defs>
          <path d="M 24 140 Q 95 110 150 92 T 292 34" fill="none" stroke="url(#rmGrad)" stroke-width="4" stroke-linecap="round" />
          <circle cx="24" cy="140" r="6" fill="#a1a1aa" />
          <text x="12" y="158" fill="#9a9aa6" font-size="10">Hari ini</text>
          <circle cx="95" cy="112" r="6" fill="#b49078" />
          <text x="72" y="132" fill="#e4e4e7" font-size="11" font-weight="700">2 Kotak</text>
          <circle cx="178" cy="82" r="6" fill="#df884a" />
          <text x="150" y="102" fill="#e4e4e7" font-size="11" font-weight="700">Anti-Medhok</text>
          <rect x="246" y="12" width="76" height="54" rx="14" fill="#18120e" stroke="#ff7300" stroke-width="2" />
          <text x="284" y="37" fill="#fff" font-size="18" font-weight="800" text-anchor="middle">30</text>
          <text x="284" y="53" fill="#ff851b" font-size="11" font-weight="700" text-anchor="middle">Hari</text>
          <text x="284" y="84" fill="#ff851b" font-size="11" font-weight="700" text-anchor="middle">Lancar Harian</text>
        </svg>
      </div>
      <div class="dark-card">
        <div style="font-weight:800; font-size:15px; margin-bottom:6px;">📶 Level kamu: ${esc(state.levelCode)} (${esc(state.levelLabel)})</div>
        <p class="muted" style="font-size:13px; margin:0; line-height:1.5;">Fokus saat ini: refleks pasang <b>I'm / is / It's</b>, pasangan kata ala native Amerika, dan latihan shadowing 5–10 menit tiap hari.</p>
      </div>
      <button class="btn-primary-orange" id="closeRoadmapBtn" type="button">Mulai rencanaku</button>
    `);
    $('closeRoadmapBtn').onclick = closeModal;
  }

  // ==================== MODAL ENGINE ====================
  function openModal(title, html, rightText = '') {
    $('modalTitle').textContent = title;
    $('modalRight').textContent = rightText;
    $('modalBody').innerHTML = html;
    $('modalBackdrop').classList.remove('hidden');
  }

  let activeYtSyncTimer = null;
  let activeYtPlayer = null;
  let activeYtSnippetEnd = null;
  let activeYtSnippetTimer = null;

  function playYouTubeSnippet(startT, endT, rate = 1) {
    if (!activeYtPlayer || typeof activeYtPlayer.seekTo !== 'function') {
      showToast('Pemutar YouTube belum siap, coba tekan putar di video dulu.');
      return;
    }
    clearInterval(activeYtSnippetTimer);
    activeYtSnippetEnd = Number(endT);
    try {
      if (activeYtPlayer.setPlaybackRate) activeYtPlayer.setPlaybackRate(Number(rate) || 1);
      activeYtPlayer.seekTo(Number(startT), true);
      activeYtPlayer.playVideo();
    } catch {}
    activeYtSnippetTimer = setInterval(() => {
      if (!activeYtPlayer || typeof activeYtPlayer.getCurrentTime !== 'function') {
        clearInterval(activeYtSnippetTimer);
        return;
      }
      if (activeYtPlayer.getCurrentTime() >= activeYtSnippetEnd) {
        activeYtPlayer.pauseVideo();
        activeYtSnippetEnd = null;
        clearInterval(activeYtSnippetTimer);
      }
    }, 120);
  }

  function closeModal() {
    window.speechSynthesis && window.speechSynthesis.cancel();
    if (activeRecorderCleanup) { activeRecorderCleanup(); activeRecorderCleanup = null; }
    if (activeYtSyncTimer) { clearInterval(activeYtSyncTimer); activeYtSyncTimer = null; }
    if (activeYtSnippetTimer) { clearInterval(activeYtSnippetTimer); activeYtSnippetTimer = null; }
    activeYtSnippetEnd = null;
    if (activeYtPlayer && activeYtPlayer.destroy) { try { activeYtPlayer.destroy(); } catch {} activeYtPlayer = null; }
    $('modalBackdrop').classList.add('hidden');
    $('modalBody').innerHTML = '';
  }

  $('modalCloseBtn').addEventListener('click', closeModal);
  $('modalBackdrop').addEventListener('click', (e) => {
    if (e.target === $('modalBackdrop')) closeModal();
  });

  // ==================== RENDER TOP BAR & NAV ====================
  function renderTopBar() {
    const isProfile = state.activeTab === 'profil';
    $('topBar').classList.toggle('hidden', isProfile);
    $('streakCount').textContent = state.streak;
    $('minutesDone').textContent = state.minutesDone;
    $('minutesGoal').textContent = state.minutesGoal;
    const ratio = Math.min(1, state.minutesDone / state.minutesGoal);
    const circ = 87.96;
    $('goalRingFg').style.strokeDashoffset = (circ * (1 - ratio)).toFixed(2);
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    saveState();
    document.querySelectorAll('.tab-view').forEach((el) => el.classList.remove('active'));
    const target = $(`tab-${tabId}`);
    if (target) target.classList.add('active');
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    renderTopBar();
    if (tabId === 'pelajaran') renderPelajaran();
    if (tabId === 'video') renderVideo();
    if (tabId === 'chat') renderChatTab();
    if (tabId === 'kosakata') renderKosakata();
    if (tabId === 'profil') renderProfil();
  }

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // ==================== GRAMMAR 2 KOTAK CHEATSHEET ====================
  $('openGrammarCheatBtn').addEventListener('click', () => {
    openModal('Rumus 2 Kotak + Trik It\'s', `
      <div class="formula-box">
        <strong>Kotak 1 — Ada AKSI biasa (mau, perlu, bawa, lupa)</strong><br/>
        <span class="muted">NGGAK pakai am / is / are</span><br/>
        • <code>I need to charge my phone.</code><br/>
        • <code>I usually bring lunch to work.</code>
      </div>
      <div class="formula-box" style="border-color: rgba(74,163,255,0.45); background: rgba(74,163,255,0.1);">
        <strong>Kotak 2 — Cuma SIFAT, TEMPAT, atau LAGI (-ing)</strong><br/>
        <span class="muted">WAJIB pakai lem am / is / are</span><br/>
        • <b>I → am (I'm):</b> <code>I'm waiting for my friend.</code> / <code>I'm at home.</code><br/>
        • <b>1 benda / food / It → is:</b> <code>The food is salty.</code> / <code>My phone is broken.</code><br/>
        • <b>Banyak benda → are:</b> <code>My shoes are wet.</code>
      </div>
      <div class="formula-box" style="border-color: rgba(166,120,255,0.45); background: rgba(166,120,255,0.1);">
        <strong>Trik "Di luar / Di rumah / Di sini ..."</strong><br/>
        Depannya WAJIB <b>It's</b>, tempat taruh di <b>belakang</b>:<br/>
        • <code>It's wet outside.</code> <span class="muted">(bukan wet outside)</span><br/>
        • <code>It's quiet at home.</code> <span class="muted">(bukan at home is quiet)</span><br/>
        • <code>Because it's crowded, ...</code> <span class="muted">(jangan gabung so!)</span>
      </div>
    `, 'Cek 10 Detik');
  });

  // Delegated click for per-word pronunciation training & YouTube snippet compare buttons inside any modal
  $('modalBody').addEventListener('click', (e) => {
    const ytBtn = e.target.closest('[data-yt-play]');
    if (ytBtn) {
      e.stopPropagation();
      playYouTubeSnippet(ytBtn.dataset.ytPlay, ytBtn.dataset.ytEnd, ytBtn.dataset.ytRate);
      return;
    }
    const btn = e.target.closest('[data-fix-speak]');
    if (btn) {
      e.stopPropagation();
      speakText(btn.dataset.fixSpeak, 'en-US', true);
    }
  });

  // ==================== TAB 1: PELAJARAN ====================
  function renderPelajaran() {
    const allDays = getAllDays();
    const day = getActiveDay();
    const strip = $('dayStrip');
    strip.innerHTML = allDays.map((d) => {
      const done = state.completed[d.id] || {};
      const pct = ((done.morning ? 1 : 0) + (done.speech ? 1 : 0) + (done.translate ? 1 : 0)) / 3 * 100;
      return `
        <button class="day-chip ${d.id === day.id ? 'active' : ''}" data-day="${d.id}" type="button">
          <div class="day-chip-bar"><div class="day-chip-fill" style="width:${pct}%"></div></div>
          <div class="day-chip-label">${esc(d.label)} · ${esc(d.type)}</div>
        </button>
      `;
    }).join('');
    strip.querySelectorAll('.day-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeDayId = btn.dataset.day;
        saveState();
        renderPelajaran();
      });
    });

    $('mascotTip').innerHTML = esc(day.mascotTip);
    $('heroTitle').textContent = day.title;
    $('heroArtSub').textContent = `${day.label} (${day.type}) · ${day.vocab.length} Vocab + Rumus`;
    $('speechCardTitle').textContent = `Shadowing ${day.label} (${day.shadowing.length} kalimat)`;
    $('translateCardTitle').textContent = `Terjemah ${day.exercises.length} Kalimat + Koreksi`;
    $('unitLabel').textContent = `${day.label} (${day.type})`;

    const done = state.completed[day.id] || {};
    $('nodeSpeech').className = `rail-node ring-blue ${done.speech ? 'done' : ''}`;
    $('nodeSpeech').textContent = done.speech ? '✓' : '';
    $('nodeTranslate').className = `rail-node ring-purple ${done.translate ? 'done' : ''}`;
    $('nodeTranslate').textContent = done.translate ? '✓' : '';
  }

  // Morning Lesson Modal (Vocab + Rumus + Audio)
  $('startMorningBtn').addEventListener('click', () => {
    const day = getActiveDay();
    const formulasHtml = day.formulas.map((f) => `
      <div class="formula-box">
        <strong>${esc(f.title)}</strong><br/>
        <code>${esc(f.rule)}</code><br/>
        <span class="muted">Contoh: ${esc(f.example)}</span>
      </div>
    `).join('');

    const vocabHtml = day.vocab.map((v, i) => {
      const mastered = state.masteredWords.includes(v.word);
      return `
        <div class="vocab-item-card">
          <div class="vocab-item-top">
            <div>
              <div class="vocab-word">${i + 1}. ${esc(v.word)}</div>
              <div class="vocab-ipa">${esc(v.ipa)}</div>
            </div>
            <div class="btn-audio-row">
              <button class="btn-mini orange" data-speak="${esc(v.speak)}" type="button">🔊 US</button>
              <button class="btn-mini" data-slow="${esc(v.speak)}" type="button">🐢</button>
              <button class="btn-mini ${mastered ? 'orange' : ''}" data-master="${esc(v.word)}" type="button">${mastered ? '✓ Hafal' : '+ Hafal'}</button>
            </div>
          </div>
          <div class="vocab-meaning"><strong>Arti:</strong> ${esc(v.meaning)}</div>
          <div class="vocab-tip">🗣️ <strong>Anti-medhok:</strong> ${esc(v.tip)}</div>
          <div class="vocab-example">
            <strong>Pakai:</strong> ${esc(v.usage)}<br/>
            <strong>Contoh:</strong> <em>${esc(v.ex)}</em>
          </div>
        </div>
      `;
    }).join('');

    openModal(`${day.label} — Vocab & Rumus`, `
      ${formulasHtml}
      <h4 style="margin:14px 0 10px;">Daftar ${day.vocab.length} Vocab</h4>
      ${vocabHtml}
      <button class="btn-primary-orange" id="finishMorningBtn" type="button" style="margin-top:8px;">✓ Tandai Sesi Pagi Selesai</button>
    `, `${day.vocab.length} kata`);

    $('modalBody').querySelectorAll('[data-speak]').forEach((b) =>
      b.addEventListener('click', () => speakText(b.dataset.speak, 'en-US', false))
    );
    $('modalBody').querySelectorAll('[data-slow]').forEach((b) =>
      b.addEventListener('click', () => speakText(b.dataset.slow, 'en-US', true))
    );
    $('modalBody').querySelectorAll('[data-master]').forEach((b) =>
      b.addEventListener('click', () => {
        const w = b.dataset.master;
        if (state.masteredWords.includes(w)) {
          state.masteredWords = state.masteredWords.filter((x) => x !== w);
          b.textContent = '+ Hafal';
          b.classList.remove('orange');
        } else {
          state.masteredWords.push(w);
          b.textContent = '✓ Hafal';
          b.classList.add('orange');
        }
        saveState();
      })
    );
    $('finishMorningBtn').addEventListener('click', () => {
      state.completed[day.id] = { ...(state.completed[day.id] || {}), morning: true };
      addStudyMinutes(3);
      renderPelajaran();
      closeModal();
      showToast(`${day.label} Sesi Pagi selesai! +3 menit`);
    });
  });

  // Speech / Shadowing Modal
  $('startSpeechBtn').addEventListener('click', () => {
    const day = getActiveDay();
    const hasYt = !!day.ytId;
    const cardsHtml = day.shadowing.map((s, idx) => {
      const hasClip = hasYt && typeof s.t === 'number';
      const endT = typeof s.endT === 'number' ? s.endT : (hasClip ? s.t + 6 : null);
      return `
      <div class="vocab-item-card">
        <div class="vocab-word" style="font-size:15.5px; line-height:1.4;">${idx + 1}. ${esc(s.en)}</div>
        <div class="vocab-ipa" style="margin:6px 0;">${esc(s.ipa)}</div>
        <div class="vocab-tip">🗣️ ${esc(s.tip)}</div>
        <div class="btn-audio-row" style="margin-top:10px; flex-wrap:wrap;">
          ${hasClip ? `
            <button class="btn-mini orange" data-yt-play="${s.t}" data-yt-end="${endT}" data-yt-rate="1" type="button">🎬 Asli YT</button>
            <button class="btn-mini" data-yt-play="${s.t}" data-yt-end="${endT}" data-yt-rate="0.75" type="button">🐢 0.75x</button>
          ` : `
            <button class="btn-mini orange" data-speak="${esc(s.en)}" type="button">🔊 Dengar (1x)</button>
            <button class="btn-mini" data-slow="${esc(s.en)}" type="button">🐢 Pelan (0.7x)</button>
          `}
          <button class="btn-mini" data-rec="${idx}" type="button">🎙️ Coba Ucapkan</button>
        </div>
        <div id="recResult-${idx}" style="margin-top:8px; font-size:12.5px;"></div>
      </div>
    `;
    }).join('');

    const vocabChips = day.vocab.slice(0, 8).map((v) => `<span class="tag-pill">${esc(v.word)}</span>`).join(' ');
    openModal(`${day.label} — Speaking & Shadowing`, `
      ${hasYt ? '<div class="yt-frame" id="ytShadowPlayerMount" style="margin-bottom:10px;"></div>' : ''}
      <div style="display:flex; gap:8px; margin-bottom:12px;">
        <button class="btn-primary-orange" id="playAllShadowBtn" type="button" style="flex:1; padding:10px 14px; font-size:13.5px;">▶ Putar Semua Kalimat</button>
        <button class="btn-outline" id="stopAllShadowBtn" type="button" style="padding:10px 14px; font-size:13.5px;">⏹ Stop</button>
      </div>
      <p class="muted" style="margin-top:0; font-size:12.5px;">Dengarkan ${hasYt ? 'suara asli YouTube-nya' : 'dulu'}, lalu klik <b>🎙️ Coba Ucapkan</b>—suaramu akan direkam + dikoreksi per kata yang meleset.</p>
      ${cardsHtml}
      <div class="formula-box" style="margin-top:14px;">
        <strong>🌙 Tantangan Speaking Malam (Pakai Grammar &amp; Vocab Hari Ini)</strong><br/>
        <span class="muted" style="font-size:12.5px;">Ucapkan 1–2 kalimat bahasa Inggris bebas memakai rumus <b>${esc(day.formulas[0]?.title || 'hari ini')}</b> dan minimal 1 vocab ini:</span>
        <div style="display:flex; flex-wrap:wrap; gap:5px; margin:8px 0;">${vocabChips}</div>
        <button class="btn-primary-orange" id="freeSpeakBtn" type="button" style="padding:11px; font-size:13.5px;">🎙️ Rekam Kalimat Speaking-mu</button>
        <div id="freeSpeakOut" style="margin-top:10px;"></div>
      </div>
      <button class="btn-primary-orange" id="finishSpeechBtn" type="button" style="margin-top:8px;">✓ Selesai Sesi Malam</button>
    `, 'Malam');

    if (hasYt && window.YT && window.YT.Player && document.getElementById('ytShadowPlayerMount')) {
      activeYtPlayer = new window.YT.Player('ytShadowPlayerMount', {
        width: '100%',
        height: '100%',
        videoId: day.ytId,
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1, origin: window.location.origin }
      });
    }

    $('freeSpeakBtn').onclick = () => {
      togglePatientMic('freeSpeak', {
        lang: 'en-US',
        onState: (recOn) => {
          if ($('freeSpeakBtn')) $('freeSpeakBtn').textContent = recOn ? '⏹ Selesai Rekam (ketuk kalau udah)' : '🎙️ Rekam Kalimat Speaking-mu';
          if (recOn) $('freeSpeakOut').innerHTML = '<div class="muted" style="font-size:12.5px;">🔴 Merekam... santai aja bicaranya, ketuk tombol merah di atas kalau udah selesai.</div>';
        },
        onLive: (txt) => {
          if ($('freeSpeakOut')) $('freeSpeakOut').innerHTML = `<div class="muted" style="font-size:12.5px;">🔴 Merekam: <em>"${esc(txt)}"</em></div>`;
        },
        onResult: (heard, audioUrl) => {
          const gCheck = checkSentenceStrict(heard);
          const usedVocab = day.vocab.filter((v) => heard.toLowerCase().includes(v.word.toLowerCase().split(/[\s(]/)[0])).map((v) => v.word);
          $('freeSpeakOut').innerHTML = `
            <div class="vocab-item-card" style="margin-bottom:0;">
              <span class="grade-pill ${gCheck.cls}">Grammar: ${gCheck.grade}</span>
              <div style="font-size:13.5px; margin:4px 0;"><strong>Terdengar:</strong> <em>"${esc(heard)}"</em></div>
              <div style="font-size:12.5px; color:#d4d4d8;">${gCheck.notes.map((n) => `• ${esc(n)}`).join('<br/>')}</div>
              <div style="font-size:12px; color:#ff9c52; margin-top:6px;"><strong>Vocab hari ini yang kepakai:</strong> ${usedVocab.length ? usedVocab.join(', ') : 'Belum ada — coba selipkan minimal 1 kata dari daftar di atas!'}</div>
              ${audioUrl ? `<audio controls src="${audioUrl}" style="width:100%; height:36px; margin-top:8px;"></audio>` : ''}
            </div>
          `;
        }
      });
    };

    $('playAllShadowBtn').onclick = () => {
      const fullText = day.shadowing.map((s) => s.en).join('. ');
      speakText(fullText, 'en-US', false);
    };
    $('stopAllShadowBtn').onclick = () => window.speechSynthesis && window.speechSynthesis.cancel();

    $('modalBody').querySelectorAll('[data-speak]').forEach((b) =>
      b.addEventListener('click', () => speakText(b.dataset.speak, 'en-US', false))
    );
    $('modalBody').querySelectorAll('[data-slow]').forEach((b) =>
      b.addEventListener('click', () => speakText(b.dataset.slow, 'en-US', true))
    );
    $('modalBody').querySelectorAll('[data-rec]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.rec);
        const target = day.shadowing[idx].en;
        const out = $(`recResult-${idx}`);
        togglePatientMic(`shadow-${idx}`, {
          lang: 'en-US',
          onState: (recOn) => {
            b.textContent = recOn ? '⏹ Selesai' : '🎙️ Coba Ucapkan';
            b.classList.toggle('orange', recOn);
            if (recOn) out.innerHTML = '<span class="muted">🔴 Merekam... santai aja, klik <b>⏹ Selesai</b> kalau udah beres ngomong.</span>';
          },
          onLive: (txt, vol) => {
            out.innerHTML = `<span class="muted">🔴 Mic aktif <code style="color:#ff851b;">${renderVolBars(vol)}</code> ${txt ? `<em>"${esc(txt)}"</em>` : '(lagi dengerin...)'} · klik <b>⏹ Selesai</b></span>`;
          },
          onResult: (heard, audioUrl, meta) => {
            const sItem = day.shadowing[idx];
            const clip = (hasYt && typeof sItem.t === 'number')
              ? { startT: sItem.t, endT: typeof sItem.endT === 'number' ? sItem.endT : sItem.t + 6 }
              : null;
            out.innerHTML = renderGaugeHtml(target, heard, audioUrl, clip, meta);
          }
        });
      });
    });
    $('finishSpeechBtn').addEventListener('click', () => {
      state.completed[day.id] = { ...(state.completed[day.id] || {}), speech: true };
      addStudyMinutes(3);
      renderPelajaran();
      closeModal();
      showToast('Shadowing selesai! +3 menit');
    });
  });

  // Translation Exercise Modal
  $('startTranslateBtn').addEventListener('click', () => {
    const day = getActiveDay();
    const cheatHtml = day.vocab.map((v) => `<span class="tag-pill">${esc(v.word)} = ${esc(v.meaning)}</span>`).join(' ');
    const itemsHtml = day.exercises.map((ex, i) => `
      <div class="vocab-item-card">
        <div style="font-size:14px; font-weight:600; margin-bottom:8px;">${i + 1}. ${esc(ex.id)}</div>
        <input class="input-dark" id="trInput-${i}" type="text" placeholder="Tulis terjemahan Inggrisnya..." autocomplete="off" />
        <div id="trFeedback-${i}" style="margin-top:8px; font-size:12.5px;"></div>
      </div>
    `).join('');

    openModal(`${day.label} — Latihan Terjemah`, `
      <details style="margin-bottom:12px;">
        <summary style="cursor:pointer; font-size:13px; color:#ff9442; font-weight:700;">📖 Lirik Daftar Vocab ${day.label} (boleh buka!)</summary>
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">${cheatHtml}</div>
      </details>
      ${itemsHtml}
      <button class="btn-primary-orange" id="gradeAllBtn" type="button">Cek Jawaban Tegas</button>
      <div id="gradeSummary" style="margin-top:12px; font-size:13.5px; text-align:center;"></div>
    `, `${day.exercises.length} soal`);

    $('gradeAllBtn').addEventListener('click', () => {
      let bener = 0;
      day.exercises.forEach((ex, i) => {
        const val = $(`trInput-${i}`).value;
        const res = checkSentenceStrict(val, ex);
        if (res.grade === 'Bener') bener++;
        $(`trFeedback-${i}`).innerHTML = `
          <span class="grade-pill ${res.cls}">${res.grade}</span>
          <div>${res.notes.map((n) => `• ${esc(n)}`).join('<br/>')}</div>
          ${res.grade !== 'Bener' ? `<div style="margin-top:4px; color:#a1a1aa;"><strong>Benernya:</strong> ${esc(ex.ans)}</div>` : ''}
        `;
      });
      $('gradeSummary').innerHTML = `<strong>Skor: ${bener} / ${day.exercises.length} Bener.</strong>`;
      state.completed[day.id] = { ...(state.completed[day.id] || {}), translate: true };
      state.sessionsDone += 1;
      addStudyMinutes(4);
      renderPelajaran();
    });
  });

  $('unitSwitcherBtn').addEventListener('click', () => {
    const html = getAllDays().map((d) => `
      <button class="lesson-card" data-pick-day="${d.id}" type="button" style="width:100%; margin-bottom:10px; background:var(--surface);">
        <div class="card-icon-circle" style="background:var(--orange-soft); color:var(--orange-bright); font-weight:800; font-size:14px;">${esc(d.label.replace('Hari ', 'H'))}</div>
        <div class="card-meta">
          <span class="card-kicker">${esc(d.type.toUpperCase())} · ${d.vocab.length} VOCAB</span>
          <span class="card-title">${esc(d.title)}</span>
        </div>
      </button>
    `).join('');
    openModal('Pilih Hari Belajar', html);
    $('modalBody').querySelectorAll('[data-pick-day]').forEach((b) => {
      b.addEventListener('click', () => {
        state.activeDayId = b.dataset.pickDay;
        saveState();
        renderPelajaran();
        closeModal();
      });
    });
  });

  // ==================== TAB 2: VIDEO ====================
  function getAllVideos() {
    return [...state.customVideos, ...DATA.videos];
  }

  function renderVideo() {
    const cats = ['Semua', 'Most viral', 'Movies & Cartoons', 'Learn English', 'Vlogs & Bloggers', 'TED & Ideas'];
    $('videoCategoryChips').innerHTML = cats.map((c) => `
      <button class="chip-btn ${state.videoCategory === c ? 'active' : ''}" data-cat="${esc(c)}" type="button">${esc(c)}</button>
    `).join('');
    $('videoCategoryChips').querySelectorAll('.chip-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.videoCategory = b.dataset.cat;
        renderVideo();
      });
    });

    const allVids = getAllVideos();
    const lastVid = allVids.find((v) => v.id === state.lastVideoId) || allVids[0];
    if (lastVid) {
      $('continueWatchingCard').innerHTML = `
        <div class="video-card large" data-vid="${esc(lastVid.id)}" style="max-width:240px;">
          <div class="video-thumb">
            <img src="https://img.youtube.com/vi/${esc(lastVid.ytId)}/hqdefault.jpg" alt="${esc(lastVid.title)}" />
            <span class="thumb-speak">🎧 Lanjutkan</span>
            <span class="thumb-dur">${esc(lastVid.duration)}</span>
          </div>
          <div class="video-title">${esc(lastVid.title)}</div>
        </div>
      `;
    }

    const q = state.videoSearch.trim().toLowerCase();
    const filtered = allVids.filter((v) => {
      const catOk = state.videoCategory === 'Semua' || v.category === state.videoCategory;
      const qOk = !q || v.title.toLowerCase().includes(q) || v.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    const groups = state.videoCategory === 'Semua'
      ? ['Vlogs & Bloggers', 'Movies & Cartoons', 'Most viral', 'Learn English', 'TED & Ideas']
      : [state.videoCategory];

    const sectionsHtml = groups.map((g) => {
      const items = filtered.filter((v) => v.category === g);
      if (!items.length) return '';
      const emoji = { 'Most viral': '🔥', 'Movies & Cartoons': '🎬', 'Learn English': '📚', 'Vlogs & Bloggers': '🤳', 'TED & Ideas': '💡' }[g] || '🎬';
      return `
        <div class="section-block">
          <div class="section-header">
            <h3>${emoji} ${esc(g)}</h3>
          </div>
          <div class="video-row">
            ${items.map((v) => `
              <div class="video-card" data-vid="${esc(v.id)}">
                <div class="video-thumb">
                  <img src="https://img.youtube.com/vi/${esc(v.ytId)}/hqdefault.jpg" alt="${esc(v.title)}" />
                  <span class="thumb-level">${esc(v.level)}</span>
                  ${v.speakTag ? '<span class="thumb-speak">🎙️ Bicara</span>' : ''}
                  <span class="thumb-dur">${esc(v.duration)}</span>
                </div>
                <div class="video-title">${esc(v.title)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    $('videoSectionsContainer').innerHTML = sectionsHtml || '<p class="muted">Tidak ada video yang cocok.</p>';

    document.querySelectorAll('[data-vid]').forEach((card) => {
      card.addEventListener('click', () => openVideoPlayer(card.dataset.vid));
    });
  }

  function openVideoPlayer(vidId, initialChapterIdx = 0) {
    const vid = getAllVideos().find((v) => v.id === vidId);
    if (!vid) return;
    state.lastVideoId = vid.id;
    addStudyMinutes(2);

    const allLines = (vid.transcript && vid.transcript.length)
      ? vid.transcript
      : [{ t: 0, en: 'Putar video YouTube di atas. Tambahkan transkrip dari tombol "+ Tambah URL" untuk subtitle sinkron.', id: '' }];

    // Build chapters (~3 min each) for long videos
    const fmtT = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
    let chapters = [];
    if (vid.chapters && vid.chapters.length) {
      chapters = vid.chapters;
    } else {
      const maxT = Math.max(...allLines.map((l) => (typeof l.t === 'number' ? l.t : 0)));
      if (maxT > 210) {
        const chunk = 180; // 3 minutes per chapter
        const count = Math.ceil((maxT + 10) / chunk);
        for (let c = 0; c < count; c++) {
          const s = c * chunk;
          const e = (c + 1) * chunk;
          chapters.push({ label: `Ch ${c + 1}`, title: `${fmtT(s)}–${fmtT(Math.min(e, maxT + 10))}`, start: s, end: e });
        }
      }
    }

    let chapterIdx = Math.min(initialChapterIdx, Math.max(0, chapters.length - 1));
    function getChapterLines() {
      if (!chapters.length) return allLines;
      const ch = chapters[chapterIdx];
      const sub = allLines.filter((l) => typeof l.t === 'number' && l.t >= ch.start && l.t < ch.end);
      return sub.length ? sub : allLines;
    }

    let lines = getChapterLines();
    let activeIdx = 0;
    let activeWordIdx = 0;
    let showSub = true;
    let slowMode = false;
    let isYtPlaying = false;
    let chapterPausedEnd = false;

    const chapterBarHtml = chapters.length
      ? `<div class="chapter-strip" id="chapterStrip"></div>`
      : '';

    openModal('Tonton & Shadowing', `
      <div class="yt-frame" id="ytPlayerMount"></div>
      ${chapterBarHtml}
      <button class="action-banner-btn" id="extractVideoVocabBtn" type="button">
        <span id="extractVocabLabel">📚 Pilih Kosakata dari ${chapters.length ? chapters[chapterIdx].label : 'Video Ini'} → Paket Harian</span>
        <span>›</span>
      </button>
      <p class="muted" style="margin:0 0 10px; font-size:12px;">💡 Putar video YouTube di atas—highlight oranye jalan <b>per kata</b>! Ketuk kata untuk arti, atau pencet <b>🎙️ Shadow</b> untuk rekam &amp; koreksi suaramu.</p>
      <div class="transcript-list" id="ytTranscriptList"></div>
      <div id="ytShadowResult"></div>
      <div class="video-control-bar">
        <button class="vc-btn" id="vcSpeedBtn" type="button"><span>⏱️</span><span id="vcSpeedLabel">1.0x</span></button>
        <button class="vc-btn active" id="vcSubBtn" type="button"><span>💬</span><span>Subtitle</span></button>
        <div class="vc-play-group">
          <button class="vc-btn" id="vcPrevBtn" type="button"><span>‹</span></button>
          <button class="vc-play-main" id="vcPlayBtn" type="button">▶</button>
          <button class="vc-btn" id="vcNextBtn" type="button"><span>›</span></button>
        </div>
        <button class="vc-btn" id="vcShadowBtn" type="button"><span>🎙️</span><span>Shadow</span></button>
      </div>
    `, vid.duration);

    function renderChapters() {
      const strip = $('chapterStrip');
      if (!strip || !chapters.length) return;
      strip.innerHTML = chapters.map((ch, idx) => `
        <button class="chapter-pill ${idx === chapterIdx ? 'active' : ''}" data-ch="${idx}" type="button">
          ${esc(ch.label)} · ${fmtT(ch.start)}
          <small>${esc(ch.title)}</small>
        </button>
      `).join('');
      strip.querySelectorAll('[data-ch]').forEach((b) => {
        b.addEventListener('click', () => {
          chapterIdx = Number(b.dataset.ch);
          lines = getChapterLines();
          activeIdx = 0;
          activeWordIdx = 0;
          chapterPausedEnd = false;
          $('ytShadowResult').innerHTML = '';
          $('extractVocabLabel').textContent = `📚 Pilih Kosakata dari ${chapters[chapterIdx].label} (${lines.length} baris) → Paket Harian`;
          renderChapters();
          renderTranscript();
          if (activeYtPlayer && activeYtPlayer.seekTo && typeof lines[0]?.t === 'number') {
            activeYtPlayer.seekTo(lines[0].t, true);
            activeYtPlayer.playVideo();
          }
        });
      });
    }

    $('extractVideoVocabBtn').onclick = () => {
      if (activeYtPlayer && activeYtPlayer.pauseVideo) activeYtPlayer.pauseVideo();
      const chTag = chapters.length ? ` (${chapters[chapterIdx].label})` : '';
      openVocabPicker(`${vid.title}${chTag}`, 'Video', lines, () => openVideoPlayer(vidId, chapterIdx), vid.ytId);
    };

    function updateWordHighlightOnly() {
      const wordEls = $('ytTranscriptList')?.querySelectorAll('.transcript-line.active .t-word');
      if (!wordEls || !wordEls.length) return;
      wordEls.forEach((el, idx) => el.classList.toggle('hl', idx === activeWordIdx));
    }

    function renderTranscript() {
      const container = $('ytTranscriptList');
      if (!container) return;
      container.innerHTML = lines.map((line, i) => {
        const timeTag = typeof line.t === 'number' ? fmtT(line.t) : '';
        if (i !== activeIdx) {
          return `<div class="transcript-line" data-line="${i}"><span class="muted" style="font-size:11px; margin-right:6px;">${timeTag}</span>${esc(line.en)}</div>`;
        }
        const wordsHtml = line.en.split(' ').map((w, wi) =>
          `<span class="t-word ${wi === activeWordIdx ? 'hl' : ''}" data-tap-word="${esc(w)}">${esc(w)}</span>`
        ).join(' ');
        const isSaved = state.customWords.some((x) => x.word === line.en);
        return `
          <div class="transcript-line active" data-line="${i}">
            <div style="flex:1;">
              <div class="transcript-en">${wordsHtml}</div>
              ${showSub && line.id ? `<div class="transcript-id">${esc(line.id)}</div>` : ''}
            </div>
            <button class="bookmark-circle ${isSaved ? 'saved' : ''}" id="saveLineBtn" type="button" title="Simpan kalimat">🔖</button>
          </div>
        `;
      }).join('');

      const activeCard = container.querySelector('.transcript-line.active');
      if (activeCard) activeCard.scrollIntoView({ block: 'nearest', behavior: 'smooth' });

      container.querySelectorAll('[data-line]').forEach((el) => {
        el.addEventListener('click', (e) => {
          if (e.target.closest('[data-tap-word]') || e.target.closest('#saveLineBtn')) return;
          activeIdx = Number(el.dataset.line);
          activeWordIdx = 0;
          chapterPausedEnd = false;
          $('ytShadowResult').innerHTML = '';
          if (activeYtPlayer && activeYtPlayer.seekTo && typeof lines[activeIdx].t === 'number') {
            activeYtPlayer.seekTo(lines[activeIdx].t, true);
            activeYtPlayer.playVideo();
          }
          renderTranscript();
        });
      });

      container.querySelectorAll('[data-tap-word]').forEach((wEl) => {
        wEl.addEventListener('click', (e) => {
          e.stopPropagation();
          if (activeYtPlayer && activeYtPlayer.pauseVideo) activeYtPlayer.pauseVideo();
          openWordLookup(wEl.dataset.tapWord, () => openVideoPlayer(vidId, chapterIdx));
        });
      });

      const saveBtn = $('saveLineBtn');
      if (saveBtn) {
        saveBtn.onclick = (e) => {
          e.stopPropagation();
          const cur = lines[activeIdx];
          if (!state.customWords.some((x) => x.word === cur.en)) {
            state.customWords.unshift({ word: cur.en, speak: cur.en, meaning: cur.id || 'Kalimat dari YouTube', ipa: '', tip: 'Disimpan dari subtitle YouTube.', usage: vid.title, ex: '' });
            saveState();
            showToast('Kalimat disimpan ke Kosakata!');
            renderTranscript();
          }
        };
      }
    }

    function mountYt() {
      if (!document.getElementById('ytPlayerMount')) return;
      const pVars = { rel: 0, modestbranding: 1, cc_load_policy: 1, playsinline: 1, origin: window.location.origin };
      if (chapters.length && chapters[chapterIdx].start > 0) pVars.start = chapters[chapterIdx].start;
      else if (typeof vid.clipStart === 'number') pVars.start = vid.clipStart;
      if (!chapters.length && typeof vid.clipEnd === 'number') pVars.end = vid.clipEnd;
      activeYtPlayer = new window.YT.Player('ytPlayerMount', {
        width: '100%',
        height: '100%',
        videoId: vid.ytId,
        playerVars: pVars,
        events: {
          onStateChange: (e) => {
            isYtPlaying = e.data === window.YT.PlayerState.PLAYING;
            if ($('vcPlayBtn')) $('vcPlayBtn').textContent = isYtPlaying ? '⏸' : '▶';
          }
        }
      });
      activeYtSyncTimer = setInterval(() => {
        if (!activeYtPlayer || typeof activeYtPlayer.getCurrentTime !== 'function') return;
        const now = activeYtPlayer.getCurrentTime();

        // Pause cleanly at end of chapter so user can digest 3-min chunks
        if (chapters.length && isYtPlaying && !chapterPausedEnd && now >= chapters[chapterIdx].end) {
          chapterPausedEnd = true;
          activeYtPlayer.pauseVideo();
          const nextCh = chapters[chapterIdx + 1];
          showToast(nextCh ? `Selesai ${chapters[chapterIdx].label}! Klik ${nextCh.label} untuk lanjut.` : 'Semua chapter selesai!');
          return;
        }

        let matched = 0;
        for (let i = 0; i < lines.length; i++) {
          if (typeof lines[i].t === 'number' && now >= lines[i].t - 0.15) matched = i;
        }
        const curLine = lines[matched];
        const words = curLine.en.split(' ');
        const startT = typeof curLine.t === 'number' ? curLine.t : 0;
        const nextLine = lines[matched + 1];
        const chEnd = chapters.length ? chapters[chapterIdx].end : vid.clipEnd;
        const endT = (nextLine && typeof nextLine.t === 'number' && nextLine.t > startT)
          ? nextLine.t
          : (typeof chEnd === 'number' && chEnd > startT ? chEnd : startT + Math.max(3, words.length * 0.42));
        const progress = Math.max(0, Math.min(0.999, (now - startT) / Math.max(0.5, endT - startT)));
        const nextWordIdx = Math.floor(progress * words.length);

        if (matched !== activeIdx) {
          activeIdx = matched;
          activeWordIdx = nextWordIdx;
          renderTranscript();
        } else if (nextWordIdx !== activeWordIdx) {
          activeWordIdx = nextWordIdx;
          updateWordHighlightOnly();
        }
      }, 100);
    }

    function initYouTubePlayer() {
      if (window.YT && window.YT.Player) {
        mountYt();
      } else {
        const prevReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (prevReady) prevReady();
          mountYt();
        };
        setTimeout(() => {
          if (!activeYtPlayer && window.YT && window.YT.Player) mountYt();
        }, 1200);
      }
    }

    $('vcSpeedBtn').onclick = () => {
      slowMode = !slowMode;
      $('vcSpeedLabel').textContent = slowMode ? '0.75x' : '1.0x';
      $('vcSpeedBtn').classList.toggle('active', slowMode);
      if (activeYtPlayer && activeYtPlayer.setPlaybackRate) {
        activeYtPlayer.setPlaybackRate(slowMode ? 0.75 : 1);
      }
    };
    $('vcSubBtn').onclick = () => {
      showSub = !showSub;
      $('vcSubBtn').classList.toggle('active', showSub);
      renderTranscript();
    };
    $('vcPrevBtn').onclick = () => {
      activeIdx = (activeIdx - 1 + lines.length) % lines.length;
      activeWordIdx = 0;
      $('ytShadowResult').innerHTML = '';
      if (activeYtPlayer && activeYtPlayer.seekTo && typeof lines[activeIdx].t === 'number') {
        activeYtPlayer.seekTo(lines[activeIdx].t, true);
      }
      renderTranscript();
    };
    $('vcNextBtn').onclick = () => {
      activeIdx = (activeIdx + 1) % lines.length;
      activeWordIdx = 0;
      $('ytShadowResult').innerHTML = '';
      if (activeYtPlayer && activeYtPlayer.seekTo && typeof lines[activeIdx].t === 'number') {
        activeYtPlayer.seekTo(lines[activeIdx].t, true);
      }
      renderTranscript();
    };
    $('vcPlayBtn').onclick = () => {
      if (!activeYtPlayer) return;
      chapterPausedEnd = false;
      if (isYtPlaying) activeYtPlayer.pauseVideo();
      else activeYtPlayer.playVideo();
    };
    $('vcShadowBtn').onclick = () => {
      if (activeYtPlayer && activeYtPlayer.pauseVideo) activeYtPlayer.pauseVideo();
      const curLine = lines[activeIdx];
      const nextLine = lines[activeIdx + 1];
      const startT = typeof curLine.t === 'number' ? curLine.t : 0;
      const chEnd = chapters.length ? chapters[chapterIdx].end : vid.clipEnd;
      const endT = (nextLine && typeof nextLine.t === 'number' && nextLine.t > startT)
        ? nextLine.t
        : (typeof chEnd === 'number' && chEnd > startT ? chEnd : startT + Math.max(4, curLine.en.split(' ').length * 0.45));
      const target = curLine.en;
      togglePatientMic('yt-shadow', {
        lang: 'en-US',
        onState: (recOn) => {
          if ($('vcShadowBtn')) {
            $('vcShadowBtn').innerHTML = recOn ? '<span>⏹</span><span>Selesai</span>' : '<span>🎙️</span><span>Shadow</span>';
            $('vcShadowBtn').classList.toggle('active', recOn);
          }
          if (recOn) {
            $('ytShadowResult').innerHTML = '<div class="dark-card" style="padding:12px; font-size:12.5px;">🔴 <strong>Mic nyala — santai aja ngomongnya!</strong><br/><span class="muted">Pencet <b>⏹ Selesai</b> di kanan bawah kalau udah selesai bicara.</span></div>';
            $('ytShadowResult').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        },
        onLive: (txt, vol) => {
          if ($('ytShadowResult')) {
            $('ytShadowResult').innerHTML = `<div class="dark-card" style="padding:12px; font-size:12.5px;">🔴 <strong>Mic aktif</strong> <code style="color:#ff851b;">${renderVolBars(vol)}</code> ${txt ? `<em>"${esc(txt)}"</em>` : '<span class="muted">(suara masuk...)</span>'}<br/><span class="muted">Pencet <b>⏹ Selesai</b> di kanan bawah kalau udah.</span></div>`;
          }
        },
        onResult: (heard, audioUrl, meta) => {
          $('ytShadowResult').innerHTML = renderGaugeHtml(target, heard, audioUrl, { startT, endT }, meta);
          $('ytShadowResult').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    };

    renderChapters();
    renderTranscript();
    initYouTubePlayer();
  }

  $('addCustomVideoBtn').addEventListener('click', () => {
    openModal('Tambah Video YouTube', `
      <p class="muted" style="margin-top:0; font-size:12.5px;">Tempel link YouTube + (opsional) copy-paste transkrip dari tombol <b>"Show transcript"</b> di YouTube biar subtitle-nya langsung sinkron!</p>
      <input class="input-dark" id="ytUrlInput" type="url" placeholder="https://www.youtube.com/watch?v=..." style="margin-bottom:10px;" />
      <input class="input-dark" id="ytTitleInput" type="text" placeholder="Judul video (opsional)" style="margin-bottom:10px;" />
      <textarea class="textarea-dark" id="ytTranscriptInput" rows="5" placeholder="Opsional — tempel transkrip YouTube di sini, contoh:&#10;0:05&#10;Hello everyone, welcome back.&#10;0:10&#10;Today we are talking about..." style="margin-bottom:14px;"></textarea>
      <button class="btn-primary-orange" id="saveYtBtn" type="button">Simpan Video</button>
    `);
    $('saveYtBtn').addEventListener('click', () => {
      const url = $('ytUrlInput').value.trim();
      const match = url.match(/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/);
      if (!match) { showToast('Link YouTube tidak valid.'); return; }
      const title = $('ytTitleInput').value.trim() || 'Video Latihan Sendiri';
      const rawTr = $('ytTranscriptInput').value.trim();
      const parsed = [];
      if (rawTr) {
        const rawLines = rawTr.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
        let curT = 0;
        for (const l of rawLines) {
          const tm = l.match(/^(\d+):(\d{2})(?:\s+(.*))?$/);
          if (tm) {
            curT = Number(tm[1]) * 60 + Number(tm[2]);
            if (tm[3]) parsed.push({ t: curT, en: tm[3].trim(), id: '' });
          } else {
            parsed.push({ t: curT, en: l, id: '' });
            curT += 5;
          }
        }
      }
      const newVid = { id: 'custom-' + Date.now(), ytId: match[1], title, category: 'Learn English', level: 'Kustom', duration: 'YT', speakTag: true, transcript: parsed };
      state.customVideos.unshift(newVid);
      state.lastVideoId = newVid.id;
      saveState();
      closeModal();
      renderVideo();
      showToast('Video berhasil ditambahkan!');
    });
  });

  $('videoSearchFab').addEventListener('click', () => {
    openModal('Cari Video', `
      <input class="input-dark" id="vidSearchInput" type="text" value="${esc(state.videoSearch)}" placeholder="Ketik kata kunci (mis. Zootopia, TED, Daily)..." />
      <div style="display:flex; gap:8px; margin-top:12px;">
        <button class="btn-primary-orange" id="applySearchBtn" type="button">Cari</button>
        <button class="btn-outline" id="clearSearchBtn" type="button" style="min-width:90px;">Reset</button>
      </div>
    `);
    $('applySearchBtn').addEventListener('click', () => {
      state.videoSearch = $('vidSearchInput').value;
      closeModal();
      renderVideo();
    });
    $('clearSearchBtn').addEventListener('click', () => {
      state.videoSearch = '';
      closeModal();
      renderVideo();
    });
  });

  // ==================== TAB 3: CHAT ====================
  function renderChatTab() {
    const clara = DATA.personas[0];
    const hist = state.chatHistory[clara.id];
    const lastText = hist && hist.length ? hist[hist.length - 1].text : clara.greeting;

    $('recentChatCard').innerHTML = `
      <div class="avatar-circle-md">${clara.emoji}</div>
      <div class="recent-chat-body">
        <div class="recent-chat-top">
          <strong>${esc(clara.name)}</strong>
          <span class="muted" style="font-size:11.5px;">Hari ini</span>
        </div>
        <div class="recent-chat-msg">${esc(lastText)}</div>
      </div>
    `;
    $('recentChatCard').onclick = () => openChatSession(clara.id);

    $('personaGrid').innerHTML = DATA.personas.slice(1).map((p) => `
      <div class="persona-card" data-persona="${esc(p.id)}">
        <div class="persona-cover" style="background:${p.bg};">${p.emoji}</div>
        <div class="persona-info">
          <div class="persona-name">${esc(p.name)}</div>
          <div class="persona-bio">${esc(p.bio)}</div>
          <div class="persona-tags">
            ${p.tags.map((t) => `<span class="tag-pill">${esc(t)}</span>`).join('')}
            <span class="tag-pill">💬 ${esc(p.chatsCount)}</span>
          </div>
        </div>
      </div>
    `).join('');

    $('personaGrid').querySelectorAll('.persona-card').forEach((card) => {
      card.addEventListener('click', () => openChatSession(card.dataset.persona));
    });
  }

  function openChatSession(personaId) {
    const p = DATA.personas.find((x) => x.id === personaId);
    if (!p) return;
    if (!state.chatHistory[p.id] || !state.chatHistory[p.id].length) {
      state.chatHistory[p.id] = [{ role: 'ai', text: p.greeting, idText: p.greetingId }];
      saveState();
    }

    openModal(`${p.emoji} ${p.name}`, `
      <div class="chat-wrap">
        <button class="action-banner-btn" id="extractChatVocabBtn" type="button" style="margin-bottom:4px;">
          <span>📚 Pilih Kosakata dari Percakapan Ini → Paket Harian</span>
          <span>›</span>
        </button>
        <div class="chat-messages" id="chatMessages"></div>
        <div class="chat-composer">
          <button class="btn-mini" id="chatMicBtn" type="button" title="Bicara">🎙️</button>
          <input class="input-dark" id="chatInput" type="text" placeholder="Balas pakai bahasa Inggris..." autocomplete="off" />
          <button class="btn-mini orange" id="chatSendBtn" type="button">Kirim</button>
        </div>
      </div>
    `, state.geminiApiKey ? 'Gemini AI' : 'Gratis');

    $('extractChatVocabBtn').onclick = () => {
      const chatLines = (state.chatHistory[p.id] || []).map((m) => ({ en: m.text, id: m.idText || '' }));
      openVocabPicker(`Chat dengan ${p.name}`, 'Chat', chatLines, () => openChatSession(p.id));
    };

    function renderMsgs() {
      const msgs = state.chatHistory[p.id];
      const box = $('chatMessages');
      box.innerHTML = msgs.map((m, i) => `
        <div class="bubble ${m.role}">
          <div>${esc(m.text)}</div>
          ${m.role === 'ai' ? `
            <div style="margin-top:6px; display:flex; gap:6px;">
              <button class="btn-mini" data-chat-speak="${i}" type="button">🔊</button>
              ${m.idText ? `<button class="btn-mini" data-chat-tr="${i}" type="button">🇮🇩 Arti</button>` : ''}
            </div>
            <div id="chatTr-${i}" class="muted" style="font-size:12px; margin-top:4px; display:none;">${esc(m.idText || '')}</div>
          ` : ''}
          ${m.feedback ? `<div class="bubble-feedback">${esc(m.feedback)}</div>` : ''}
        </div>
      `).join('');
      box.scrollTop = box.scrollHeight;
      box.querySelectorAll('[data-chat-speak]').forEach((b) =>
        b.addEventListener('click', () => speakText(msgs[Number(b.dataset.chatSpeak)].text, p.accent, false))
      );
      box.querySelectorAll('[data-chat-tr]').forEach((b) =>
        b.addEventListener('click', () => {
          const el = $(`chatTr-${b.dataset.chatTr}`);
          el.style.display = el.style.display === 'none' ? 'block' : 'none';
        })
      );
    }

    async function sendMsg() {
      const inp = $('chatInput');
      const text = inp.value.trim();
      if (!text) return;
      inp.value = '';

      const check = checkSentenceStrict(text);
      const fb = check.grade === 'Bener' ? null : `[${check.grade}] ${check.notes[0]}`;
      state.chatHistory[p.id].push({ role: 'user', text, feedback: fb });
      saveState();
      renderMsgs();
      addStudyMinutes(1);

      if (state.geminiApiKey) {
        try {
          const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(state.geminiApiKey)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{
                role: 'user',
                parts: [{ text: `You are ${p.name} (${p.bio}). Reply naturally in 1-2 short everyday English sentences to: "${text}". Keep it simple for an A2-B1 learner.` }]
              }]
            })
          });
          const json = await resp.json();
          const aiText = json?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (aiText) {
            state.chatHistory[p.id].push({ role: 'ai', text: aiText });
            saveState();
            renderMsgs();
            return;
          }
        } catch {}
      }

      const userTurns = state.chatHistory[p.id].filter((m) => m.role === 'user').length;
      const reply = p.replies[(userTurns - 1) % p.replies.length];
      setTimeout(() => {
        state.chatHistory[p.id].push({ role: 'ai', text: reply });
        saveState();
        renderMsgs();
      }, 350);
    }

    $('chatSendBtn').addEventListener('click', sendMsg);
    $('chatInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMsg(); });
    $('chatMicBtn').addEventListener('click', () => {
      togglePatientMic('chat-mic', {
        lang: 'en-US',
        onState: (recOn) => {
          if ($('chatMicBtn')) {
            $('chatMicBtn').textContent = recOn ? '⏹' : '🎙️';
            $('chatMicBtn').classList.toggle('orange', recOn);
          }
        },
        onLive: (txt) => { if ($('chatInput')) $('chatInput').value = txt; },
        onResult: (heard) => {
          if ($('chatInput') && !heard.startsWith('(Suara terekam')) $('chatInput').value = heard;
        }
      });
    });

    renderMsgs();
  }

  // ==================== TAB 4: KOSAKATA ====================
  function renderKosakata() {
    const mastered = state.masteredWords.length;
    const cols = [
      { label: '7 Des', val: 0 },
      { label: '14 Des', val: 13 },
      { label: '21 Des', val: 27 },
      { label: 'Kini', val: mastered, now: true }
    ];
    $('vocabProgressGrid').innerHTML = cols.map((c) => `
      <div>
        <div class="prog-col-num">${c.val}</div>
        <div class="prog-col-bar"><div class="prog-col-fill" style="width:${Math.min(100, (c.val / 69) * 100)}%"></div></div>
        <div class="prog-col-label ${c.now ? 'now' : ''}">${c.label}</div>
      </div>
    `).join('');

    const colCards = [
      ...getAllDays().map((d) => ({ id: d.id, emoji: d.id.startsWith('dyn-') ? '✨' : '📘', title: `${d.label}: ${d.title.slice(0, 18)}`, count: d.vocab.length, level: d.id.startsWith('dyn-') ? 'Pilihanmu' : 'Harian', words: d.vocab })),
      ...DATA.extraCollections.map((c) => ({ id: c.id, emoji: c.emoji, title: c.title, count: c.words.length, level: c.level, words: c.words })),
      ...(state.customWords.length ? [{ id: 'custom', emoji: '⭐', title: 'Kata Sendiri', count: state.customWords.length, level: 'Kustom', words: state.customWords }] : [])
    ];

    $('collectionGrid').innerHTML = colCards.map((c) => `
      <div class="collection-card" data-col="${esc(c.id)}">
        <div class="collection-top">
          <span class="collection-emoji">${c.emoji}</span>
          <span class="collection-plus">+</span>
        </div>
        <div>
          <div class="collection-title">${esc(c.title)}</div>
          <div class="collection-meta">
            <span>${c.count} kata</span>
            <span class="badge-mini">${esc(c.level)}</span>
          </div>
        </div>
      </div>
    `).join('');

    $('collectionGrid').querySelectorAll('.collection-card').forEach((card) => {
      card.addEventListener('click', () => {
        const found = colCards.find((x) => x.id === card.dataset.col);
        if (found) openSwipeDeck(found.title, found.words);
      });
    });
  }

  function openSwipeDeck(title, words) {
    let idx = 0;
    let flipped = false;
    const deck = [...words];

    function renderCard() {
      const w = deck[idx];
      if (!w) {
        openModal(title, `
          <div class="flashcard-stage">
            <div style="font-size:46px;">🎉</div>
            <h3>Deck selesai!</h3>
            <p class="muted">Kamu udah mengulas ${deck.length} kata.</p>
            <button class="btn-primary-orange" id="closeDeckBtn" type="button">Selesai</button>
          </div>
        `);
        $('closeDeckBtn').addEventListener('click', () => { addStudyMinutes(2); closeModal(); renderKosakata(); });
        return;
      }
      openModal(title, `
        <div class="flashcard-stage">
          <div class="flashcard" id="flashcardBox">
            <div class="vocab-word" style="font-size:24px;">${esc(w.word)}</div>
            <div class="vocab-ipa" style="margin-top:6px;">${esc(w.ipa || '')}</div>
            <button class="btn-mini orange" id="fcSpeakBtn" type="button" style="margin-top:12px;">🔊 Dengar US</button>
            ${flipped ? `
              <div style="margin-top:16px; border-top:1px solid var(--border); padding-top:14px; width:100%;">
                <div style="font-size:17px; font-weight:700; margin-bottom:6px;">${esc(w.meaning)}</div>
                <div class="vocab-tip">🗣️ ${esc(w.tip || '-')}</div>
                <div class="vocab-example"><em>${esc(w.ex || '')}</em></div>
              </div>
            ` : `<p class="muted" style="margin-top:24px; font-size:12.5px;">Ketuk kartu untuk lihat arti & tips anti-medhok</p>`}
          </div>
          <div class="flashcard-actions">
            <button class="btn-outline" id="fcAgainBtn" type="button">← Ulang Nanti</button>
            <button class="btn-primary-orange" id="fcKnowBtn" type="button">Hafal →</button>
          </div>
        </div>
      `, `${idx + 1}/${deck.length}`);

      $('fcSpeakBtn').addEventListener('click', (e) => { e.stopPropagation(); speakText(w.speak || w.word, 'en-US', false); });
      $('flashcardBox').addEventListener('click', () => { flipped = !flipped; renderCard(); });
      $('fcAgainBtn').addEventListener('click', () => { flipped = false; idx++; renderCard(); });
      $('fcKnowBtn').addEventListener('click', () => {
        if (!state.masteredWords.includes(w.word)) {
          state.masteredWords.push(w.word);
          saveState();
        }
        flipped = false;
        idx++;
        renderCard();
      });
    }
    renderCard();
  }

  $('challengeSwipeBtn').addEventListener('click', () => openSwipeDeck('Tantangan Geser', getAllVocab().slice(0, 14)));

  $('challengeSpeakBtn').addEventListener('click', () => {
    const words = getAllVocab().sort(() => Math.random() - 0.5).slice(0, 6);
    let idx = 0;
    function renderSpeak() {
      const w = words[idx];
      if (!w) {
        openModal('Tantangan Bicara', `<div class="flashcard-stage"><h3>Selesai!</h3><button class="btn-primary-orange" id="doneSpk" type="button">Tutup</button></div>`);
        $('doneSpk').onclick = () => { addStudyMinutes(2); closeModal(); };
        return;
      }
      openModal('Tantangan Bicara', `
        <div class="flashcard-stage">
          <div class="flashcard" style="cursor:default;">
            <div class="vocab-word" style="font-size:24px;">${esc(w.speak || w.word)}</div>
            <div class="vocab-ipa" style="margin-top:6px;">${esc(w.ipa || '')}</div>
            <div class="vocab-meaning">${esc(w.meaning)}</div>
            <div class="vocab-tip" style="width:100%;">🗣️ ${esc(w.tip || '')}</div>
            <div class="btn-audio-row" style="margin-top:12px;">
              <button class="btn-mini orange" id="spkListen" type="button">🔊 Contoh US</button>
              <button class="btn-mini" id="spkMic" type="button">🎙️ Ucapkan</button>
            </div>
            <div id="spkOut" style="margin-top:12px; font-size:13px;"></div>
          </div>
          <button class="btn-primary-orange" id="spkNext" type="button">Lanjut →</button>
        </div>
      `, `${idx + 1}/${words.length}`);
      $('spkListen').onclick = () => speakText(w.speak || w.word, 'en-US', false);
      $('spkMic').onclick = () => {
        togglePatientMic(`kosakata-spk-${idx}`, {
          lang: 'en-US',
          onState: (recOn) => {
            if ($('spkMic')) {
              $('spkMic').textContent = recOn ? '⏹ Selesai' : '🎙️ Ucapkan';
              $('spkMic').classList.toggle('orange', recOn);
            }
            if (recOn) $('spkOut').innerHTML = '<span class="muted">🔴 Merekam... klik <b>⏹ Selesai</b> kalau udah.</span>';
          },
          onLive: (txt, vol) => { $('spkOut').innerHTML = `<span class="muted">🔴 Mic aktif <code style="color:#ff851b;">${renderVolBars(vol)}</code> ${txt ? `<em>"${esc(txt)}"</em>` : ''}</span>`; },
          onResult: (heard, audioUrl, meta) => {
            $('spkOut').innerHTML = renderGaugeHtml(w.speak || w.word, heard, audioUrl, null, meta);
          }
        });
      };
      $('spkNext').onclick = () => { idx++; renderSpeak(); };
    }
    renderSpeak();
  });

  $('challengeSprintBtn').addEventListener('click', () => {
    const pool = getAllVocab();
    const qs = [...pool].sort(() => Math.random() - 0.5).slice(0, 7);
    let idx = 0;
    let score = 0;

    function renderQ() {
      const item = qs[idx];
      if (!item) {
        openModal('Hasil Lari Cepat', `
          <div class="flashcard-stage">
            <div style="font-size:48px;">🏃</div>
            <h3>Skor: ${score} / ${qs.length}</h3>
            <button class="btn-primary-orange" id="endSprint" type="button">Selesai</button>
          </div>
        `);
        $('endSprint').onclick = () => { addStudyMinutes(2); closeModal(); renderKosakata(); };
        return;
      }
      const wrongs = pool.filter((x) => x.word !== item.word).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [item, ...wrongs].sort(() => Math.random() - 0.5);

      openModal('Lari Cepat (Kuis)', `
        <div class="flashcard" style="min-height:150px; margin-bottom:14px; cursor:default;">
          <div class="muted" style="font-size:12px; margin-bottom:6px;">Apa bahasa Inggrisnya?</div>
          <div style="font-size:20px; font-weight:800;">${esc(item.meaning)}</div>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${opts.map((o) => `<button class="btn-outline" data-opt="${esc(o.word)}" type="button">${esc(o.word)}</button>`).join('')}
        </div>
      `, `${idx + 1}/${qs.length}`);

      $('modalBody').querySelectorAll('[data-opt]').forEach((b) => {
        b.addEventListener('click', () => {
          if (b.dataset.opt === item.word) {
            score++;
            showToast('Bener!');
          } else {
            showToast(`Salah — yang bener: ${item.word}`);
          }
          idx++;
          renderQ();
        });
      });
    }
    renderQ();
  });

  $('addCustomWordBtn').addEventListener('click', () => {
    openModal('Tambah Kata Sendiri', `
      <input class="input-dark" id="cwWord" placeholder="Kata Inggris (mis. run out of ___)" style="margin-bottom:10px;" />
      <input class="input-dark" id="cwMeaning" placeholder="Arti bahasa Indonesia (mis. kehabisan)" style="margin-bottom:10px;" />
      <input class="input-dark" id="cwEx" placeholder="Contoh kalimat (opsional)" style="margin-bottom:14px;" />
      <button class="btn-primary-orange" id="saveCwBtn" type="button">Simpan ke Koleksi</button>
    `);
    $('saveCwBtn').onclick = () => {
      const word = $('cwWord').value.trim();
      const meaning = $('cwMeaning').value.trim();
      if (!word || !meaning) { showToast('Isi kata & artinya dulu.'); return; }
      state.customWords.unshift({ word, speak: word.replace(/[()_]/g, ''), meaning, ipa: '', tip: 'Latih pelafalan pakai tombol suara US.', usage: 'Kata pilihan sendiri.', ex: $('cwEx').value.trim() });
      saveState();
      closeModal();
      renderKosakata();
      showToast('Kata baru tersimpan!');
    };
  });

  // ==================== TAB 5: PROFIL ====================
  function renderProfil() {
    $('profileName').textContent = state.profileName;
    $('profileLevelBadge').textContent = state.levelCode;
    $('profileLevelText').textContent = state.levelLabel;
    const activeDays = state.weeklyDays.filter(Boolean).length;
    $('weeklyCountText').textContent = `${activeDays} dari 7 hari`;

    const letters = ['S', 'S', 'R', 'K', 'J', 'S', 'M'];
    const todayIdx = (new Date().getDay() + 6) % 7;
    $('weekDaysRow').innerHTML = letters.map((l, i) => {
      const done = state.weeklyDays[i];
      const isToday = i === todayIdx;
      return `
        <div class="week-day">
          <div class="week-circle ${done ? 'done' : isToday ? 'today' : ''}">
            ${done ? '✓' : isToday ? '🔥' : ''}
          </div>
          <span class="week-letter ${isToday ? 'today' : ''}">${l}</span>
        </div>
      `;
    }).join('');

    $('statTotalWords').textContent = `${getAllVocab().length} kata`;
    $('statMasteredWords').textContent = `${state.masteredWords.length} kata`;
    $('statSessionsDone').textContent = `${state.sessionsDone} sesi`;
    $('aiModeStatus').textContent = state.geminiApiKey
      ? 'Gemini AI aktif · Chat bebas nyala'
      : 'Gratis bawaan aktif · Ketuk untuk atur Gemini API';
  }

  function openSettingsModal() {
    openModal('Pengaturan & Mode AI', `
      <label class="muted" style="font-size:12px;">Nama tampilan</label>
      <input class="input-dark" id="setName" value="${esc(state.profileName)}" style="margin:6px 0 14px;" />

      <label class="muted" style="font-size:12px;">Target menit harian</label>
      <input class="input-dark" id="setGoal" type="number" min="5" max="60" value="${state.minutesGoal}" style="margin:6px 0 14px;" />

      <label class="muted" style="font-size:12px;">Gemini API Key (Opsional — buat Chat AI bebas)</label>
      <input class="input-dark" id="setKey" type="password" value="${esc(state.geminiApiKey)}" placeholder="Kosongkan untuk tetap pakai mode gratis bawaan" style="margin:6px 0 6px;" />
      <p class="muted" style="font-size:11.5px; margin:0 0 16px;">Tanpa API key, semua fitur tetap jalan 100% gratis. API key hanya disimpan di HP/browser-mu sendiri.</p>

      <button class="btn-primary-orange" id="saveSettingsBtn" type="button">Simpan Pengaturan</button>
    `);
    $('saveSettingsBtn').onclick = () => {
      state.profileName = $('setName').value.trim() || 'Kamu';
      state.minutesGoal = Math.max(5, Math.min(60, Number($('setGoal').value) || 10));
      state.geminiApiKey = $('setKey').value.trim();
      saveState();
      closeModal();
      renderProfil();
      renderTopBar();
      showToast('Pengaturan disimpan!');
    };
  }

  $('openSettingsBtn').addEventListener('click', openSettingsModal);
  $('openAiConfigBtn').addEventListener('click', openSettingsModal);
  $('levelRowBtn').addEventListener('click', () => {
    const levels = [['A1', 'Pemula'], ['A2', 'Dasar–Menengah'], ['B1', 'Menengah'], ['B2', 'Lanjutan']];
    const next = (levels.findIndex((x) => x[0] === state.levelCode) + 1) % levels.length;
    state.levelCode = levels[next][0];
    state.levelLabel = levels[next][1];
    saveState();
    renderProfil();
  });

  // ==================== INIT ====================
  $('mascotTip').style.cursor = 'pointer';
  $('mascotTip').title = 'Ketuk untuk lihat Rencana Belajar 30 Hari';
  $('mascotTip').addEventListener('click', openRoadmapModal);
  switchTab(state.activeTab || 'pelajaran');
})();
