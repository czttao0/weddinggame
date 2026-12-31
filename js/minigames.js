window.WeddingGame = window.WeddingGame || {};

(function (WG) {
  'use strict';

  function createOverlay(stageEl) {
    const overlay = document.createElement('div');
    overlay.className = 'minigame-overlay';
    overlay.addEventListener('click', (e) => e.stopPropagation());
    stageEl.appendChild(overlay);
    return overlay;
  }

  function showResultCard(card, title, subtitle, gradeCls, done) {
    card.innerHTML =
      '<div class="mg-kicker">小遊戲結算</div>' +
      '<h3 class="mg-title ' + gradeCls + '">' + title + '</h3>' +
      '<p class="mg-desc">' + subtitle + '</p>' +
      '<button class="mg-btn mg-btn-done" type="button">繼續劇情</button>';
    const btn = card.querySelector('.mg-btn-done');
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      done();
    };
    const timer = setTimeout(finish, 1800);
    btn.addEventListener('click', finish);
  }

  function playDoorRush(stageEl, audio) {
    return new Promise((resolve) => {
      const overlay = createOverlay(stageEl);
      const card = document.createElement('div');
      card.className = 'mg-card';
      overlay.appendChild(card);

      let taps = 0;
      let timeLeft = 5.0;
      let ended = false;
      const target = 18;

      card.innerHTML =
        '<div class="mg-kicker">限時 5 秒互動小遊戲</div>' +
        '<h3 class="mg-title">接新娘・狂撳開門！</h3>' +
        '<p class="mg-desc">快啲連撳（或者狂撳 Space）幫兄弟團谷爆開門誠意！</p>' +
        '<div class="mg-stats-row"><span id="mg-timer">5.0s</span><span id="mg-count">0 / ' + target + '</span></div>' +
        '<div class="mg-meter"><div class="mg-meter-fill mg-fill-gold" id="mg-fill" style="width:0%"></div></div>' +
        '<button class="mg-btn" id="mg-tap" type="button">開門！塞利是！</button>' +
        '<button class="mg-skip" id="mg-skip" type="button">跳過</button>';

      const timerEl = card.querySelector('#mg-timer');
      const countEl = card.querySelector('#mg-count');
      const fillEl = card.querySelector('#mg-fill');
      const tapBtn = card.querySelector('#mg-tap');
      const skipBtn = card.querySelector('#mg-skip');

      const finish = (skipped) => {
        if (ended) return;
        ended = true;
        clearInterval(iv);
        document.removeEventListener('keydown', onKey);
        if (skipped) {
          overlay.remove();
          resolve({ result: 'skip', effects: null, flags: null });
          return;
        }
        let res;
        if (taps >= target) {
          if (audio && audio.cheer) audio.cheer();
          res = {
            result: 'perfect',
            effects: { smoothness: 3, brotherhood: 3 },
            flags: { minigameWin: true, minigameScoreAdd: 100 }
          };
          showResultCard(card, '完美大破關！（' + taps + ' 下）', '姊妹團笑到收唔到聲！順利 +3・友誼 +3', 'is-perfect', () => {
            overlay.remove();
            resolve(res);
          });
        } else if (taps >= 11) {
          if (audio && audio.statUp) audio.statUp();
          res = {
            result: 'good',
            effects: { smoothness: 1, brotherhood: 1 },
            flags: { minigameScoreAdd: 50 }
          };
          showResultCard(card, '氣勢唔錯！（' + taps + ' 下）', '順利 +1・友誼 +1', 'is-good', () => {
            overlay.remove();
            resolve(res);
          });
        } else {
          if (audio && audio.statDown) audio.statDown();
          res = {
            result: 'miss',
            effects: { stamina: -2 },
            flags: { minigameScoreAdd: 10 }
          };
          showResultCard(card, '唔夠大聲呀～（' + taps + ' 下）', '嗌到有少少氣喘：體力 -2', 'is-miss', () => {
            overlay.remove();
            resolve(res);
          });
        }
      };

      const doTap = () => {
        if (ended) return;
        taps += 1;
        if (audio && audio.knock && taps % 3 === 1) audio.knock();
        countEl.textContent = taps + ' / ' + target;
        fillEl.style.width = Math.min(100, (taps / target) * 100) + '%';
        tapBtn.classList.remove('is-pop');
        void tapBtn.offsetWidth;
        tapBtn.classList.add('is-pop');
        if (taps >= target) {
          finish(false);
        }
      };

      const onKey = (e) => {
        if (e.code === 'Space' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          doTap();
        }
      };

      tapBtn.addEventListener('click', doTap);
      skipBtn.addEventListener('click', () => finish(true));
      document.addEventListener('keydown', onKey);

      const startAt = Date.now();
      const iv = setInterval(() => {
        timeLeft = Math.max(0, 5.0 - (Date.now() - startAt) / 1000);
        timerEl.textContent = timeLeft.toFixed(1) + 's';
        if (timeLeft <= 0) finish(false);
      }, 50);
    });
  }

  function playMeterStop(stageEl, audio, opts) {
    return new Promise((resolve) => {
      const overlay = createOverlay(stageEl);
      const card = document.createElement('div');
      card.className = 'mg-card';
      overlay.appendChild(card);

      card.innerHTML =
        '<div class="mg-kicker">限時 5 秒互動小遊戲</div>' +
        '<h3 class="mg-title">' + opts.title + '</h3>' +
        '<p class="mg-desc">' + opts.desc + '</p>' +
        '<div class="mg-stats-row"><span id="mg-timer">5.0s</span><span>目標：金色正中</span></div>' +
        '<div class="mg-track ' + opts.trackClass + '">' +
          '<div class="mg-zone-good" style="left:' + (50 - opts.goodHalf) + '%;width:' + (opts.goodHalf * 2) + '%"></div>' +
          '<div class="mg-zone-perfect" style="left:' + (50 - opts.perfHalf) + '%;width:' + (opts.perfHalf * 2) + '%"></div>' +
          '<div class="mg-cursor" id="mg-cursor" style="left:50%"></div>' +
        '</div>' +
        '<button class="mg-btn" id="mg-act" type="button">' + opts.btnLabel + '</button>' +
        '<button class="mg-skip" id="mg-skip" type="button">跳過</button>';

      const timerEl = card.querySelector('#mg-timer');
      const cursorEl = card.querySelector('#mg-cursor');
      const actBtn = card.querySelector('#mg-act');
      const skipBtn = card.querySelector('#mg-skip');

      let pos = 10;
      let dir = 1;
      let ended = false;
      let lastTs = performance.now();
      const startAt = Date.now();
      let rafId = 0;

      const tick = (ts) => {
        if (ended) return;
        const dt = Math.min(0.06, (ts - lastTs) / 1000);
        lastTs = ts;
        pos += dir * opts.speed * dt;
        if (pos >= 96) { pos = 96; dir = -1; }
        if (pos <= 4)  { pos = 4;  dir = 1; }
        cursorEl.style.left = pos + '%';

        const left = Math.max(0, 5.0 - (Date.now() - startAt) / 1000);
        timerEl.textContent = left.toFixed(1) + 's';
        if (left <= 0) {
          finish(false, true);
          return;
        }
        rafId = requestAnimationFrame(tick);
      };

      const finish = (skipped, timedOut) => {
        if (ended) return;
        ended = true;
        cancelAnimationFrame(rafId);
        document.removeEventListener('keydown', onKey);
        if (skipped) {
          overlay.remove();
          resolve({ result: 'skip', effects: null, flags: null });
          return;
        }

        if (opts.flashOnSnap) {
          const flash = document.createElement('div');
          flash.className = 'mg-flash';
          stageEl.appendChild(flash);
          setTimeout(() => flash.remove(), 420);
        }
        if (audio && opts.sfx && audio[opts.sfx]) audio[opts.sfx]();

        const dist = timedOut ? 99 : Math.abs(pos - 50);
        let res;
        if (dist <= opts.perfHalf) {
          res = {
            result: 'perfect',
            effects: opts.perfEffects,
            flags: { minigameWin: true, minigameScoreAdd: 100 }
          };
          showResultCard(card, opts.perfTitle, opts.perfSub, 'is-perfect', () => {
            overlay.remove();
            resolve(res);
          });
        } else if (dist <= opts.goodHalf) {
          res = {
            result: 'good',
            effects: opts.goodEffects,
            flags: { minigameScoreAdd: 50 }
          };
          showResultCard(card, opts.goodTitle, opts.goodSub, 'is-good', () => {
            overlay.remove();
            resolve(res);
          });
        } else {
          res = {
            result: 'miss',
            effects: opts.missEffects,
            flags: { minigameScoreAdd: 10 }
          };
          showResultCard(card, timedOut ? '超時出手！' : opts.missTitle, opts.missSub, 'is-miss', () => {
            overlay.remove();
            resolve(res);
          });
        }
      };

      const onKey = (e) => {
        if (e.code === 'Space' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          finish(false, false);
        }
      };

      actBtn.addEventListener('click', () => finish(false, false));
      skipBtn.addEventListener('click', () => finish(true, false));
      document.addEventListener('keydown', onKey);
      rafId = requestAnimationFrame(tick);
    });
  }

  WG.MINIGAMES = {
    play(gameId, stageEl, audio) {
      if (gameId === 'door_rush') {
        return playDoorRush(stageEl, audio);
      }
      if (gameId === 'photo_snap') {
        return playMeterStop(stageEl, audio, {
          title: '證婚簽紙・捉緊最靚一刻！',
          desc: '睇準光標入到金色正中，撳掣／Space 影低新人最甜瞬間！',
          btnLabel: '咔嚓！影相！',
          trackClass: 'mg-track-photo',
          speed: 92,
          perfHalf: 9,
          goodHalf: 22,
          sfx: 'shutter',
          flashOnSnap: true,
          perfEffects: { smoothness: 3, mood: 3 },
          goodEffects: { smoothness: 1, mood: 1 },
          missEffects: { mood: -1 },
          perfTitle: '神級構圖・一 Take 過！',
          perfSub: '順利 +3・心情 +3',
          goodTitle: '影得幾自然！',
          goodSub: '順利 +1・心情 +1',
          missTitle: '唔小心鬆咗郁～',
          missSub: '好彩仲有攝影師頂住'
        });
      }
      if (gameId === 'rainbow_toss') {
        return playMeterStop(stageEl, audio, {
          title: '掉彩虹攤位・拋代幣！',
          desc: '睇準光標停喺正中彩虹線，撳掣／Space 拋出代幣！',
          btnLabel: '拋代幣！',
          trackClass: 'mg-track-rainbow',
          speed: 105,
          perfHalf: 8,
          goodHalf: 20,
          sfx: 'coin',
          flashOnSnap: false,
          perfEffects: { smoothness: 3, mood: 3 },
          goodEffects: { smoothness: 1 },
          missEffects: { mood: -1 },
          perfTitle: '完美無壓界・中大獎！',
          perfSub: '順利 +3・心情 +3',
          goodTitle: '啱啱入到細獎區！',
          goodSub: '順利 +1',
          missTitle: '哎呀壓界出咗界！',
          missSub: '差少少就中大獎喇～'
        });
      }
      return Promise.resolve({ result: 'skip', effects: null, flags: null });
    }
  };
})(window.WeddingGame);
