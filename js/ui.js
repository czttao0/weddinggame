window.WeddingGame = window.WeddingGame || {};

(function (WG) {
  'use strict';

  const STAT_LABELS = {
    brotherhood: '兄弟友誼',
    smoothness: '婚禮順利',
    stamina: '體力',
    heartbeat: '心動值',
    drunk: '醉意值'
  };

  class WeddingUI {
    constructor(engine) {
      this.engine = engine;
      this.typingTimer = null;
      this.fullText = '';
      this.isTyping = false;
      this.autoPlay = false;
      this.autoTimer = null;
      this.selectedWebCharId = null;
      this.lastRenderedAct = null;
      this.actCardTimer = null;

      this.cacheElements();
    }

    cacheElements() {
      this.titleScreen = document.getElementById('title-screen');
      this.gameScreen = document.getElementById('game-screen');
      this.endingScreen = document.getElementById('ending-screen');

      this.playerNameInput = document.getElementById('player-name-input');
      this.groomNameInput = document.getElementById('groom-name-input');
      this.btnStart = document.getElementById('btn-start');
      this.btnContinue = document.getElementById('btn-continue');
      this.btnTitleGallery = document.getElementById('btn-title-gallery');

      this.actBadge = document.getElementById('act-badge');
      this.sceneBadge = document.getElementById('scene-badge');
      this.actProgress = document.getElementById('act-progress');
      this.hudStats = document.getElementById('hud-stats');

      this.stage = document.getElementById('stage');
      this.stageBg = document.getElementById('stage-bg');
      this.ambientLayer = document.getElementById('ambient-layer');
      this.statVignette = document.getElementById('stat-vignette');
      this.stageBgLabel = document.getElementById('stage-bg-label');
      this.slotLeft = document.getElementById('slot-left');
      this.slotCenter = document.getElementById('slot-center');
      this.slotRight = document.getElementById('slot-right');
      this.floatLayer = document.getElementById('float-layer');
      this.unlockBanner = document.getElementById('unlock-banner');
      this.actCard = document.getElementById('act-card');
      this.actCardNum = document.getElementById('act-card-num');
      this.actCardTitle = document.getElementById('act-card-title');

      if (this.actCard) {
        this.actCard.addEventListener('click', (e) => {
          e.stopPropagation();
          this.hideActCard();
        });
      }

      this.dialogueBox = document.getElementById('dialogue-box');
      this.speakerName = document.getElementById('speaker-name');
      this.speakerRole = document.getElementById('speaker-role');
      this.dialogueText = document.getElementById('dialogue-text');
      this.nextIndicator = document.getElementById('next-indicator');
      this.choicesContainer = document.getElementById('choices-container');

      this.btnMute = document.getElementById('btn-mute');
      this.btnAuto = document.getElementById('btn-auto');
      this.btnLog = document.getElementById('btn-log');
      this.btnWeb = document.getElementById('btn-web');
      this.btnSave = document.getElementById('btn-save');
      this.btnDebug = document.getElementById('btn-debug');

      this.modalOverlay = document.getElementById('modal-overlay');
      this.modalTitle = document.getElementById('modal-title');
      this.modalBody = document.getElementById('modal-body');
      this.modalClose = document.getElementById('modal-close');

      this.debugPanel = document.getElementById('debug-panel');
      this.debugContent = document.getElementById('debug-content');
      this.debugClose = document.getElementById('debug-close');

      this.endingBadge = document.getElementById('ending-badge');
      this.endingTitle = document.getElementById('ending-title');
      this.endingSummary = document.getElementById('ending-summary');
      this.endingEpilogue = document.getElementById('ending-epilogue');
      this.endingStats = document.getElementById('ending-stats');
      this.btnEndingRestart = document.getElementById('btn-ending-restart');
      this.btnEndingGallery = document.getElementById('btn-ending-gallery');
      this.btnEndingTitle = document.getElementById('btn-ending-title');
    }

    showScreen(name) {
      this.titleScreen.classList.toggle('active', name === 'title');
      this.gameScreen.classList.toggle('active', name === 'game');
      this.endingScreen.classList.toggle('active', name === 'ending');
      if (name !== 'game') this.stopAuto();
    }

    refreshContinueButton() {
      const auto = WG.STORAGE.loadAuto();
      this.btnContinue.disabled = !auto;
      if (auto) {
        this.btnContinue.textContent = '繼續遊戲（' + (auto.actTitle || '上次進度') + '）';
      } else {
        this.btnContinue.textContent = '繼續遊戲';
      }
    }

    renderHUD() {
      const s = this.engine.state;
      const scene = this.engine.getCurrentScene();
      if (scene) {
        this.actBadge.textContent = scene.actTitle || '';
        this.sceneBadge.textContent = scene.sceneTitle || '';
        this.renderActProgress(scene.act || 1);
      }

      const items = [
        { key: 'brotherhood', label: '兄弟友誼', val: s.stats.brotherhood, cls: 'bar-bro' },
        { key: 'smoothness', label: '婚禮順利', val: s.stats.smoothness, cls: 'bar-smooth' },
        { key: 'stamina', label: '體力', val: s.stats.stamina, cls: 'bar-stamina' }
      ];

      if (s.unlocked.heartbeat) {
        items.push({ key: 'heartbeat', label: '心動值', val: s.stats.heartbeat, cls: 'bar-heart', special: true });
      }
      if (s.unlocked.drunk) {
        items.push({ key: 'drunk', label: '醉意值', val: s.stats.drunk, cls: 'bar-drunk', special: true });
      }

      this.hudStats.innerHTML = items.map((item) => (
        '<div class="stat-pill ' + (item.special ? 'stat-special' : '') + '">' +
          '<div class="stat-head"><span>' + item.label + '</span><strong>' + item.val + '</strong></div>' +
          '<div class="stat-track"><div class="stat-fill ' + item.cls + '" style="width:' + item.val + '%"></div></div>' +
        '</div>'
      )).join('');

      // 若 Debug 面板開住，即時更新隱藏數值
      if (!this.debugPanel.classList.contains('hidden')) {
        this.renderDebug();
      }
    }

    renderActProgress(currentAct) {
      if (!this.actProgress) return;
      let html = '';
      for (let i = 1; i <= 8; i++) {
        const cls = i < currentAct ? 'done' : (i === currentAct ? 'current' : '');
        html += '<span class="act-dot ' + cls + '" title="第 ' + i + ' 幕"></span>';
      }
      this.actProgress.innerHTML = html;
    }

    showActCard(scene) {
      if (!this.actCard || !scene) return;
      const parts = (scene.actTitle || '').split('・');
      this.actCardNum.textContent = 'ACT ' + scene.act + (parts[0] ? '｜' + parts[0] : '');
      this.actCardTitle.textContent = parts[1] || scene.actTitle || '';
      this.actCard.classList.remove('hidden');
      this.actCard.classList.remove('fade-out');
      void this.actCard.offsetWidth;
      this.actCard.classList.add('is-visible');

      if (this.actCardTimer) clearTimeout(this.actCardTimer);
      this.actCardTimer = setTimeout(() => {
        this.hideActCard();
      }, 1450);
    }

    hideActCard() {
      if (!this.actCard) return;
      if (this.actCardTimer) {
        clearTimeout(this.actCardTimer);
        this.actCardTimer = null;
      }
      this.actCard.classList.remove('is-visible');
      this.actCard.classList.add('fade-out');
      setTimeout(() => {
        if (this.actCard.classList.contains('fade-out')) {
          this.actCard.classList.add('hidden');
          this.actCard.classList.remove('fade-out');
        }
      }, 360);
    }

    renderAmbient(bgId) {
      if (!this.ambientLayer) return;
      this.ambientLayer.dataset.bg = bgId || '';
      if (this.ambientLayer.dataset.renderedBg === bgId) return;
      this.ambientLayer.dataset.renderedBg = bgId || '';

      let html = '';
      if (bgId === 'west_kowloon') {
        for (let i = 0; i < 8; i++) {
          html += '<span class="breeze-line" style="top:' + (10 + i * 11) + '%;animation-delay:' + (i * 0.45) + 's"></span>';
        }
      } else if (bgId === 'ceremony_hall') {
        for (let i = 0; i < 14; i++) {
          const left = ((i * 7.3) % 96) + 2;
          const dur = 5.5 + (i % 4) * 1.1;
          const delay = (i * 0.55) % 5;
          html += '<span class="petal" style="left:' + left + '%;animation-duration:' + dur + 's;animation-delay:' + delay + 's"></span>';
        }
      } else if (bgId === 'banquet_hall' || bgId === 'banquet_stage' || bgId === 'rainbow_booth') {
        for (let i = 0; i < 12; i++) {
          const left = ((i * 8.4) % 94) + 3;
          const top = ((i * 17) % 60) + 6;
          const size = 14 + (i % 4) * 10;
          const delay = (i * 0.4) % 4;
          html += '<span class="bokeh" style="left:' + left + '%;top:' + top + '%;width:' + size + 'px;height:' + size + 'px;animation-delay:' + delay + 's"></span>';
        }
      } else if (bgId === 'rooftop_cleanup' || bgId === 'bedroom_night') {
        for (let i = 0; i < 10; i++) {
          const left = ((i * 10.3) % 92) + 4;
          const top = ((i * 13) % 42) + 8;
          html += '<span class="twinkle" style="left:' + left + '%;top:' + top + '%;animation-delay:' + (i * 0.35) + 's"></span>';
        }
      }
      this.ambientLayer.innerHTML = html;
    }

    renderStatEffects() {
      const s = this.engine.state;
      const isDrunk = Boolean(s.unlocked.drunk && s.stats.drunk >= 50);
      const isTired = s.stats.stamina <= 25;
      this.stage.classList.toggle('stage-drunk', isDrunk);
      this.stage.classList.toggle('stage-tired', isTired);
    }

    renderStage(scene, activeSpeaker, activeEmotion) {
      const bg = WG.ASSETS.getBg(scene.bg);
      if (bg.src) {
        this.stageBg.style.backgroundImage = 'url("' + bg.src + '"), ' + bg.gradient;
      } else {
        this.stageBg.style.backgroundImage = bg.gradient;
      }
      this.stageBg.dataset.motif = bg.motif || '';
      this.stageBg.dataset.bg = scene.bg || '';
      this.stageBgLabel.textContent = bg.timeTag + ' ｜ ' + bg.label;

      this.renderAmbient(scene.bg);
      this.renderStatEffects();

      if (this.lastRenderedAct !== scene.act) {
        this.lastRenderedAct = scene.act;
        this.showActCard(scene);
      }

      const slots = { left: null, center: null, right: null };
      (scene.chars || []).forEach((c) => {
        if (slots.hasOwnProperty(c.slot)) {
          slots[c.slot] = c;
        }
      });

      this.renderCharSlot(this.slotLeft, slots.left, activeSpeaker, activeEmotion);
      this.renderCharSlot(this.slotCenter, slots.center, activeSpeaker, activeEmotion);
      this.renderCharSlot(this.slotRight, slots.right, activeSpeaker, activeEmotion);
    }

    renderCharSlot(el, entry, activeSpeaker, activeEmotion) {
      if (!entry) {
        el.innerHTML = '';
        el.className = 'char-slot';
        return;
      }
      const ch = WG.CHARACTERS[entry.id];
      if (!ch) {
        el.innerHTML = '';
        return;
      }
      const emotionId = (activeSpeaker === entry.id && activeEmotion) ? activeEmotion : (entry.emotion || 'neutral');
      const emo = WG.ASSETS.getEmotion(emotionId);
      const isSpeaking = activeSpeaker === entry.id;
      const isDim = Boolean(activeSpeaker && activeSpeaker !== 'protagonist' && !isSpeaking);
      const spriteSrc = WG.ASSETS.getCharSpriteSrc(entry.id, emotionId);

      el.className = 'char-slot occupied ' + (isSpeaking ? 'speaking ' : '') + (isDim ? 'dimmed ' : '') + (isSpeaking ? emo.anim : '');

      const displayName = entry.id === 'groom' ? (this.engine.state.groomName || ch.name) : ch.name;

      if (spriteSrc) {
        el.innerHTML =
          '<div class="char-card char-has-img" style="--char-color:' + ch.color + '">' +
            '<img class="char-sprite" src="' + spriteSrc + '" alt="' + displayName + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';" />' +
            '<div class="char-placeholder" style="display:none;background:linear-gradient(170deg,' + ch.color + ' 0%,#1d2028 100%)">' +
              '<div class="char-silhouette" style="--char-accent:' + ch.accent + '">' + ch.initials + '</div>' +
            '</div>' +
            '<div class="char-tag"><span>' + displayName + '</span></div>' +
          '</div>';
      } else {
        el.innerHTML =
          '<div class="char-card" style="--char-color:' + ch.color + ';--char-accent:' + ch.accent + '">' +
            '<div class="char-placeholder">' +
              '<div class="char-camp">' + (ch.camp === 'groomsmen' ? '兄弟團' : (ch.camp === 'bridesmaids' ? '姊妹團' : '新人')) + '</div>' +
              '<div class="char-avatar">' +
                '<span class="char-head"></span>' +
                '<span class="char-shoulders"></span>' +
                '<span class="char-initials">' + ch.initials + '</span>' +
              '</div>' +
              '<div class="char-emo-chip">' + emo.icon + ' ' + emo.label + '</div>' +
            '</div>' +
            '<div class="char-tag"><span>' + displayName + '</span></div>' +
          '</div>';
      }
    }

    renderLine(report) {
      const scene = this.engine.getCurrentScene();
      const line = this.engine.getCurrentLine();
      if (!scene || !line) return;

      this.choicesContainer.classList.add('hidden');
      this.choicesContainer.innerHTML = '';

      this.renderHUD();
      this.renderStage(scene, line.speaker, line.emotion);

      if (report) {
        this.showReportEffects(report);
      }

      if (!line.speaker) {
        this.speakerName.textContent = '旁白';
        this.speakerRole.textContent = '';
        this.dialogueBox.dataset.camp = 'narrator';
      } else if (line.speaker === 'protagonist') {
        this.speakerName.textContent = this.engine.state.playerName;
        this.speakerRole.textContent = '';
        this.dialogueBox.dataset.camp = 'groomsmen';
      } else if (line.speaker === 'groom') {
        const ch = WG.CHARACTERS[line.speaker];
        this.speakerName.textContent = this.engine.state.groomName || (ch ? ch.name : '新郎');
        this.speakerRole.textContent = '';
        this.dialogueBox.dataset.camp = ch ? ch.camp : 'couple';
      } else {
        const ch = WG.CHARACTERS[line.speaker];
        this.speakerName.textContent = ch ? ch.name : line.speaker;
        this.speakerRole.textContent = '';
        this.dialogueBox.dataset.camp = ch ? ch.camp : 'narrator';
      }

      this.startTypewriter(line.text);
      WG.STORAGE.saveAuto(this.engine.state);
    }

    startTypewriter(text) {
      if (this.typingTimer) {
        clearInterval(this.typingTimer);
        this.typingTimer = null;
      }
      this.fullText = text;
      this.isTyping = true;
      this.dialogueText.textContent = '';
      this.nextIndicator.classList.remove('visible');

      let i = 0;
      this.typingTimer = setInterval(() => {
        i += 1;
        this.dialogueText.textContent = this.fullText.slice(0, i);
        if (i >= this.fullText.length) {
          this.finishTyping();
        }
      }, 22);
    }

    finishTyping() {
      if (this.typingTimer) {
        clearInterval(this.typingTimer);
        this.typingTimer = null;
      }
      this.dialogueText.textContent = this.fullText;
      this.isTyping = false;
      this.nextIndicator.classList.add('visible');

      if (this.autoPlay && this.choicesContainer.classList.contains('hidden')) {
        if (this.autoTimer) clearTimeout(this.autoTimer);
        this.autoTimer = setTimeout(() => {
          if (this.autoPlay && !this.isTyping && this.choicesContainer.classList.contains('hidden')) {
            this.handleAdvance();
          }
        }, 1800);
      }
    }

    renderChoices(choices) {
      this.nextIndicator.classList.remove('visible');
      this.stopAuto();
      this.choicesContainer.innerHTML = '';
      choices.forEach((c, idx) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.innerHTML =
          '<span class="choice-num">' + (idx + 1) + '</span>' +
          '<span class="choice-main">' +
            '<span class="choice-label">' + c.label + '</span>' +
            (c.hint ? '<span class="choice-hint">' + c.hint + '</span>' : '') +
          '</span>';
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          WG.AUDIO.choice();
          const res = this.engine.choose(idx);
          if (!res) return;
          if (res.type === 'ending') {
            if (res.report) this.showReportEffects(res.report);
            this.showEnding(res.ending);
          } else {
            this.renderLine(res.report);
          }
        });
        this.choicesContainer.appendChild(btn);
      });
      this.choicesContainer.classList.remove('hidden');
    }

    handleAdvance() {
      if (!this.gameScreen.classList.contains('active')) return;
      if (!this.modalOverlay.classList.contains('hidden')) return;
      if (!this.choicesContainer.classList.contains('hidden')) return;

      if (this.isTyping) {
        this.finishTyping();
        return;
      }

      WG.AUDIO.click();
      const res = this.engine.advanceLine();
      if (res.type === 'line') {
        this.renderLine();
      } else if (res.type === 'choices') {
        this.renderChoices(res.choices);
      } else if (res.type === 'scene') {
        this.renderLine(res.report);
      } else if (res.type === 'ending') {
        this.showEnding(res.ending);
      }
    }

    showReportEffects(report) {
      const pills = report.surfaceDeltas.concat(report.specialDeltas);
      let hasUp = false;
      let hasDown = false;

      pills.forEach((p, idx) => {
        if (p.delta > 0) hasUp = true;
        if (p.delta < 0) hasDown = true;
        const el = document.createElement('div');
        el.className = 'float-pill ' + (p.delta > 0 ? 'plus' : 'minus');
        el.textContent = (STAT_LABELS[p.key] || p.key) + ' ' + (p.delta > 0 ? '+' : '') + p.delta;
        el.style.top = (16 + idx * 34) + 'px';
        this.floatLayer.appendChild(el);
        setTimeout(() => el.remove(), 10000);
      });

      if (report.newlyUnlocked && report.newlyUnlocked.length > 0) {
        WG.AUDIO.unlock();
        if (report.newlyUnlocked.indexOf('heartbeat') !== -1) {
          this.stage.classList.add('stage-heart-pulse');
          setTimeout(() => this.stage.classList.remove('stage-heart-pulse'), 1800);
        }
        const names = report.newlyUnlocked.map((k) => STAT_LABELS[k] || k).join('、');
        this.unlockBanner.textContent = '★ 解鎖特殊數值：【' + names + '】！';
        this.unlockBanner.classList.add('show');
        setTimeout(() => this.unlockBanner.classList.remove('show'), 2900);
      } else if (hasUp && !hasDown) {
        WG.AUDIO.statUp();
      } else if (hasDown && !hasUp) {
        WG.AUDIO.statDown();
      }
    }

    toggleAuto() {
      this.autoPlay = !this.autoPlay;
      if (this.btnAuto) {
        this.btnAuto.classList.toggle('is-active', this.autoPlay);
        this.btnAuto.textContent = this.autoPlay ? '自動中' : '自動';
      }
      if (this.autoPlay && !this.isTyping && this.choicesContainer.classList.contains('hidden')) {
        this.handleAdvance();
      }
    }

    stopAuto() {
      this.autoPlay = false;
      if (this.autoTimer) {
        clearTimeout(this.autoTimer);
        this.autoTimer = null;
      }
      if (this.btnAuto) {
        this.btnAuto.classList.remove('is-active');
        this.btnAuto.textContent = '自動';
      }
    }

    showEnding(ending) {
      this.stopAuto();
      WG.AUDIO.ending();
      WG.STORAGE.recordEnding(ending.id);

      this.endingBadge.textContent = ending.badge;
      this.endingBadge.style.backgroundColor = ending.accent;
      this.endingTitle.textContent = ending.title;
      this.endingSummary.textContent = ending.summary;
      this.endingEpilogue.textContent = ending.epilogue;

      const s = this.engine.state;
      const gallery = WG.STORAGE.getGallery();
      const unlockedCount = Object.keys(gallery).length;

      this.endingStats.innerHTML =
        '<div class="end-stat"><span>兄弟友誼值</span><strong>' + s.stats.brotherhood + '</strong></div>' +
        '<div class="end-stat"><span>婚禮順利度</span><strong>' + s.stats.smoothness + '</strong></div>' +
        '<div class="end-stat"><span>剩餘體力</span><strong>' + s.stats.stamina + '</strong></div>' +
        (s.unlocked.heartbeat ? '<div class="end-stat"><span>心動值</span><strong>' + s.stats.heartbeat + '</strong></div>' : '') +
        (s.unlocked.drunk ? '<div class="end-stat"><span>醉意值</span><strong>' + s.stats.drunk + '</strong></div>' : '') +
        '<div class="end-stat"><span>新郎不滿（揭曉）</span><strong>' + s.hidden.groomDissatisfaction + '</strong></div>' +
        '<div class="end-stat"><span>姊妹印象（揭曉）</span><strong>' + s.hidden.bridesmaidImpression + '</strong></div>' +
        '<div class="end-stat"><span>結局圖鑑進度</span><strong>' + unlockedCount + ' / ' + WG.ENDINGS.length + '</strong></div>';

      this.showScreen('ending');
    }

    openModal(title, htmlContent) {
      this.modalTitle.textContent = title;
      this.modalBody.innerHTML = htmlContent;
      this.modalOverlay.classList.remove('hidden');
    }

    closeModal() {
      this.modalOverlay.classList.add('hidden');
    }

    openBacklog() {
      const history = this.engine.state.history;
      if (!history.length) {
        this.openModal('對話紀錄', '<p class="empty-msg">未有對話紀錄。</p>');
        return;
      }
      const html = '<div class="backlog-list">' + history.slice().reverse().map((h) => (
        '<div class="backlog-item">' +
          '<div class="backlog-speaker">' + h.speakerName + '</div>' +
          '<div class="backlog-text">' + h.text + '</div>' +
        '</div>'
      )).join('') + '</div>';
      this.openModal('對話紀錄（最新在上）', html);
    }

    openRelationshipWeb() {
      const s = this.engine.state;
      const others = WG.CHARACTER_LIST.filter((c) => c.id !== 'protagonist');
      const cx = 260;
      const cy = 200;
      const rx = 185;
      const ry = 142;

      let linesSvg = '';
      let nodesSvg = '';

      others.forEach((ch, idx) => {
        const angle = (idx / others.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(angle) * rx;
        const y = cy + Math.sin(angle) * ry;
        const aff = s.affinity[ch.id] || 0;
        const width = Math.max(1.5, (aff / 100) * 6);
        const color = aff >= 70 ? '#d06784' : (aff >= 50 ? '#c99738' : '#9aa3ad');
        linesSvg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + color + '" stroke-width="' + width.toFixed(1) + '" stroke-opacity="0.7" />';
        nodesSvg +=
          '<g class="web-node" data-char-id="' + ch.id + '" style="cursor:pointer">' +
            '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="24" fill="' + ch.color + '" stroke="#fff" stroke-width="2.5" />' +
            '<text x="' + x.toFixed(1) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">' + ch.name + '</text>' +
            '<text x="' + x.toFixed(1) + '" y="' + (y + 38).toFixed(1) + '" text-anchor="middle" fill="#4a403a" font-size="10">好感 ' + aff + '</text>' +
          '</g>';
      });

      const defaultChar = this.selectedWebCharId ? WG.CHARACTERS[this.selectedWebCharId] : WG.CHARACTERS.momo;
      const html =
        '<div class="web-wrap">' +
          '<svg viewBox="0 0 520 400" class="web-svg">' +
            linesSvg +
            '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="#3f5f8f" stroke="#f6e7d4" stroke-width="3" />' +
            '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">' + s.playerName + '</text>' +
            nodesSvg +
          '</svg>' +
          '<div class="web-detail" id="web-detail">' + this.buildCharDetailHtml(defaultChar, s) + '</div>' +
        '</div>';

      this.openModal('角色關係網（點擊圓點睇簡介）', html);

      this.modalBody.querySelectorAll('.web-node').forEach((node) => {
        node.addEventListener('click', () => {
          const cid = node.getAttribute('data-char-id');
          this.selectedWebCharId = cid;
          const detail = document.getElementById('web-detail');
          if (detail) {
            detail.innerHTML = this.buildCharDetailHtml(WG.CHARACTERS[cid], this.engine.state);
          }
        });
      });
    }

    buildCharDetailHtml(ch, state) {
      if (!ch) return '';
      const aff = state.affinity[ch.id] || 0;
      return (
        '<div class="char-detail-head">' +
          '<span class="char-dot" style="background:' + ch.color + '"></span>' +
          '<div><strong>' + ch.name + '</strong> <small>' + ch.role + '</small></div>' +
          '<span class="char-aff-badge">好感 ' + aff + '</span>' +
        '</div>' +
        '<p class="char-detail-bio">' + ch.bio + '</p>' +
        '<div class="char-traits">' + ch.traits.map((t) => '<span>#' + t + '</span>').join('') + '</div>'
      );
    }

    openSaveModal() {
      const slots = WG.STORAGE.getSlots();
      const html = '<div class="save-list">' + slots.map((slot, idx) => {
        if (!slot) {
          return (
            '<div class="save-card empty">' +
              '<div><strong>存檔格 ' + (idx + 1) + '</strong><p>（空白）</p></div>' +
              '<div class="save-actions"><button class="btn-small" data-save-slot="' + idx + '">儲存到此格</button></div>' +
            '</div>'
          );
        }
        const dateStr = new Date(slot.savedAt).toLocaleString('zh-HK');
        return (
          '<div class="save-card">' +
            '<div><strong>存檔格 ' + (idx + 1) + ' — ' + slot.actTitle + '</strong>' +
            '<p>' + slot.sceneTitle + '｜體力 ' + slot.stats.stamina + '・順利 ' + slot.stats.smoothness + '</p>' +
            '<small>' + dateStr + '</small></div>' +
            '<div class="save-actions">' +
              '<button class="btn-small" data-save-slot="' + idx + '">覆蓋</button>' +
              '<button class="btn-small primary" data-load-slot="' + idx + '">讀取</button>' +
            '</div>' +
          '</div>'
        );
      }).join('') + '</div>';

      this.openModal('存檔 / 讀檔', html);

      this.modalBody.querySelectorAll('[data-save-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.getAttribute('data-save-slot'));
          WG.STORAGE.saveSlot(i, this.engine.state);
          WG.AUDIO.statUp();
          this.openSaveModal();
        });
      });
      this.modalBody.querySelectorAll('[data-load-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.getAttribute('data-load-slot'));
          const data = WG.STORAGE.loadSlot(i);
          if (data && data.state) {
            this.engine.loadState(data.state);
            this.closeModal();
            this.showScreen('game');
            this.renderLine();
          }
        });
      });
    }

    openGallery() {
      const gallery = WG.STORAGE.getGallery();
      const unlockedCount = Object.keys(gallery).length;
      const html =
        '<p class="gallery-progress">已解鎖：<strong>' + unlockedCount + ' / ' + WG.ENDINGS.length + '</strong></p>' +
        '<div class="gallery-grid">' + WG.ENDINGS.map((e) => {
          const got = Boolean(gallery[e.id]);
          return (
            '<div class="gallery-card ' + (got ? 'unlocked' : 'locked') + '">' +
              '<div class="gallery-badge" style="background:' + (got ? e.accent : '#9aa3ad') + '">' + (got ? e.badge : '未解鎖') + '</div>' +
              '<h4>' + (got ? e.title : '？？？') + '</h4>' +
              '<p>' + (got ? e.summary : '繼續唔同嘅選擇去發掘呢個結局。') + '</p>' +
            '</div>'
          );
        }).join('') + '</div>';
      this.openModal('結局圖鑑（9 大結局）', html);
    }

    toggleDebug() {
      const hidden = this.debugPanel.classList.toggle('hidden');
      if (!hidden) this.renderDebug();
    }

    renderDebug() {
      const s = this.engine.state;
      const flagsList = Object.keys(s.flags).length
        ? Object.keys(s.flags).map((k) => '<li><code>' + k + '</code>: ' + String(s.flags[k]) + '</li>').join('')
        : '<li>（無）</li>';

      const sceneOptions = Object.keys(WG.SCENES).map((id) => {
        const sc = WG.SCENES[id];
        const sel = id === s.currentSceneId ? 'selected' : '';
        return '<option value="' + id + '" ' + sel + '>Act ' + sc.act + ' - ' + sc.sceneTitle + '</option>';
      }).join('');

      const endingOptions = WG.ENDINGS.map((e) => (
        '<option value="' + e.id + '">' + e.title + '</option>'
      )).join('');

      this.debugContent.innerHTML =
        '<div class="dbg-sec"><strong>隱藏數值（玩家睇唔到）</strong>' +
          '<div class="dbg-grid">' +
            '<span>新郎不滿：<b>' + s.hidden.groomDissatisfaction + '</b></span>' +
            '<span>姊妹印象：<b>' + s.hidden.bridesmaidImpression + '</b></span>' +
            '<span>主角心情：<b>' + s.hidden.mood + '</b></span>' +
          '</div>' +
        '</div>' +
        '<div class="dbg-sec"><strong>特殊數值</strong>' +
          '<div class="dbg-grid">' +
            '<span>心動值：<b>' + s.stats.heartbeat + '</b> (' + (s.unlocked.heartbeat ? '已解鎖' : '隱藏') + ')</span>' +
            '<span>醉意值：<b>' + s.stats.drunk + '</b> (' + (s.unlocked.drunk ? '已解鎖' : '隱藏') + ')</span>' +
          '</div>' +
        '</div>' +
        '<div class="dbg-sec"><strong>旗標</strong><ul class="dbg-flags">' + flagsList + '</ul></div>' +
        '<div class="dbg-sec"><strong>直接跳去場景</strong>' +
          '<select id="dbg-scene-select">' + sceneOptions + '</select>' +
          '<button class="btn-small primary" id="dbg-jump-scene">跳轉</button>' +
        '</div>' +
        '<div class="dbg-sec"><strong>預覽結局</strong>' +
          '<select id="dbg-ending-select">' + endingOptions + '</select>' +
          '<button class="btn-small" id="dbg-jump-ending">睇結局</button>' +
        '</div>';

      document.getElementById('dbg-jump-scene').addEventListener('click', () => {
        const val = document.getElementById('dbg-scene-select').value;
        const res = this.engine.jumpToScene(val);
        this.showScreen('game');
        this.renderLine(res.report);
      });
      document.getElementById('dbg-jump-ending').addEventListener('click', () => {
        const val = document.getElementById('dbg-ending-select').value;
        const ending = this.engine.forceEnding(val);
        this.showEnding(ending);
      });
    }
  }

  WG.WeddingUI = WeddingUI;
})(window.WeddingGame);
