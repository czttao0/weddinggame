window.WeddingGame = window.WeddingGame || {};

(function (WG) {
  'use strict';

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  const SURFACE_KEYS = ['brotherhood', 'smoothness', 'stamina'];
  const SPECIAL_KEYS = ['heartbeat', 'drunk'];
  const HIDDEN_KEYS = ['groomDissatisfaction', 'bridesmaidImpression', 'mood'];

  function createInitialState(playerName, groomName) {
    const affinity = {};
    WG.CHARACTER_LIST.forEach((c) => {
      if (c.id !== 'protagonist') {
        affinity[c.id] = c.initialAffinity;
      }
    });

    return {
      playerName: (playerName || 'Jonathan').trim() || 'Jonathan',
      groomName: (groomName || 'Toto').trim() || 'Toto',
      currentSceneId: 'a1_s01_night_msg',
      lineIndex: 0,
      stats: {
        brotherhood: 35,
        smoothness: 30,
        stamina: 80,
        heartbeat: 0,
        drunk: 0
      },
      unlocked: {
        heartbeat: false,
        drunk: false
      },
      hidden: {
        groomDissatisfaction: 0,
        bridesmaidImpression: 45,
        mood: 45
      },
      affinity,
      flags: {},
      visitedScenes: [],
      history: [],
      ended: false,
      activeEndingId: null
    };
  }

  function applyEffects(state, payload) {
    const report = {
      surfaceDeltas: [],
      specialDeltas: [],
      hiddenDeltas: [],
      newlyUnlocked: []
    };

    if (!payload) return report;

    // 1. 精確設定體力（如鬧鐘決定起始體力）
    if (typeof payload.setStamina === 'number') {
      const prev = state.stats.stamina;
      state.stats.stamina = clamp(payload.setStamina, 0, 100);
      const diff = state.stats.stamina - prev;
      if (diff !== 0) {
        report.surfaceDeltas.push({ key: 'stamina', delta: diff, value: state.stats.stamina });
      }
    }

    // 2. 特殊數值解鎖
    if (payload.unlockHidden) {
      const list = Array.isArray(payload.unlockHidden) ? payload.unlockHidden : [payload.unlockHidden];
      list.forEach((key) => {
        if (SPECIAL_KEYS.indexOf(key) !== -1 && !state.unlocked[key]) {
          state.unlocked[key] = true;
          report.newlyUnlocked.push(key);
        }
      });
    }

    // 3. 數值加減
    if (payload.effects) {
      Object.keys(payload.effects).forEach((key) => {
        const delta = payload.effects[key];
        if (!delta) return;
        if (SURFACE_KEYS.indexOf(key) !== -1) {
          if (key === 'stamina' && delta < 0) {
            state.flags.staminaSpent = (state.flags.staminaSpent || 0) + Math.abs(delta);
          }
          state.stats[key] = clamp(state.stats[key] + delta, 0, 100);
          report.surfaceDeltas.push({ key, delta, value: state.stats[key] });
        } else if (SPECIAL_KEYS.indexOf(key) !== -1) {
          state.stats[key] = clamp(state.stats[key] + delta, 0, 100);
          if (state.unlocked[key]) {
            report.specialDeltas.push({ key, delta, value: state.stats[key] });
          }
        } else if (HIDDEN_KEYS.indexOf(key) !== -1) {
          state.hidden[key] = clamp(state.hidden[key] + delta, 0, 100);
          report.hiddenDeltas.push({ key, delta, value: state.hidden[key] });
        }
      });
    }

    // 4. 角色好感
    if (payload.affinity) {
      Object.keys(payload.affinity).forEach((charId) => {
        const delta = payload.affinity[charId];
        if (typeof state.affinity[charId] !== 'number') return;
        state.affinity[charId] = clamp(state.affinity[charId] + delta, 0, 100);
      });
    }

    // 5. 事件旗標
    if (payload.flags) {
      Object.keys(payload.flags).forEach((f) => {
        if (f === 'scumbagStrike' && payload.flags[f] === true) {
          state.flags.scumbagStrikes = (state.flags.scumbagStrikes || 0) + 1;
        }
        if (f === 'momoChat' && payload.flags[f] === true) {
          state.flags.momoChats = (state.flags.momoChats || 0) + 1;
        }
        if (f === 'sisterHelp' && payload.flags[f] === true) {
          state.flags.sisterHelps = (state.flags.sisterHelps || 0) + 1;
        }
        if (f === 'broCare' && payload.flags[f] === true) {
          state.flags.broCares = (state.flags.broCares || 0) + 1;
        }
        if (f === 'minigameWin' && payload.flags[f] === true) {
          state.flags.minigameWins = (state.flags.minigameWins || 0) + 1;
        }
        if (f === 'minigameScoreAdd') {
          state.flags.minigameScore = (state.flags.minigameScore || 0) + (Number(payload.flags[f]) || 0);
        }
        state.flags[f] = payload.flags[f];
      });
    }

    return report;
  }

  function resolveText(text, state) {
    if (typeof text !== 'string') return '';
    return text
      .replace(/\{player\}/g, state.playerName)
      .replace(/新郎(?!房)/g, state.groomName || 'Toto');
  }

  class WeddingEngine {
    constructor() {
      this.state = createInitialState('Jonathan', 'Toto');
      this.sceneEffectsApplied = {};
    }

    newGame(playerName, groomName) {
      this.state = createInitialState(playerName, groomName);
      this.sceneEffectsApplied = {};
      return this.enterScene(this.state.currentSceneId);
    }

    loadState(savedState) {
      this.state = JSON.parse(JSON.stringify(savedState));
      this.sceneEffectsApplied = {};
      if (this.state.currentSceneId) {
        this.sceneEffectsApplied[this.state.currentSceneId] = true;
      }
      return this.getCurrentScene();
    }

    getCurrentScene() {
      return WG.SCENES[this.state.currentSceneId] || null;
    }

    getCurrentLine() {
      const scene = this.getCurrentScene();
      if (!scene || !scene.lines || scene.lines.length === 0) return null;
      const line = scene.lines[this.state.lineIndex] || null;
      if (!line) return null;
      return {
        speaker: line.speaker,
        emotion: line.emotion || null,
        text: resolveText(line.text, this.state)
      };
    }

    getVisibleChoices() {
      const scene = this.getCurrentScene();
      if (!scene || !scene.choices) return [];
      return scene.choices.filter((c) => {
        if (typeof c.requires === 'function') {
          return Boolean(c.requires(this.state));
        }
        return true;
      });
    }

    enterScene(sceneId) {
      const scene = WG.SCENES[sceneId];
      if (!scene) {
        return { error: 'Missing scene: ' + sceneId };
      }

      this.state.currentSceneId = sceneId;
      this.state.lineIndex = 0;
      this.state.ended = false;
      this.state.activeEndingId = null;

      if (this.state.visitedScenes.indexOf(sceneId) === -1) {
        this.state.visitedScenes.push(sceneId);
      }

      let report = { surfaceDeltas: [], specialDeltas: [], hiddenDeltas: [], newlyUnlocked: [] };
      if (!this.sceneEffectsApplied[sceneId]) {
        report = applyEffects(this.state, {
          setStamina: scene.setStamina,
          unlockHidden: scene.unlockHidden,
          effects: scene.effects,
          affinity: scene.affinity,
          flags: scene.flags
        });
        this.sceneEffectsApplied[sceneId] = true;
      }

      this.recordHistoryLine();
      return { scene, report, ending: null };
    }

    recordHistoryLine() {
      const line = this.getCurrentLine();
      if (!line) return;
      const charInfo = line.speaker ? WG.CHARACTERS[line.speaker] : null;
      const speakerName = line.speaker === 'protagonist'
        ? this.state.playerName
        : (line.speaker === 'groom'
          ? (this.state.groomName || 'Toto')
          : (charInfo ? charInfo.name : '旁白'));
      this.state.history.push({
        speakerName,
        text: line.text
      });
      if (this.state.history.length > 160) {
        this.state.history.shift();
      }
    }

    advanceLine() {
      const scene = this.getCurrentScene();
      if (!scene) return { type: 'none' };

      if (this.state.lineIndex < scene.lines.length - 1) {
        this.state.lineIndex += 1;
        this.recordHistoryLine();
        return { type: 'line', line: this.getCurrentLine() };
      }

      // 到達本場最後一句
      if (scene.choices && this.getVisibleChoices().length > 0) {
        return { type: 'choices', choices: this.getVisibleChoices() };
      }

      if (scene.earlyEndingCheck) {
        const earlyEnding = WG.evaluateEnding(this.state, { earlyOnly: true });
        if (earlyEnding) {
          this.state.ended = true;
          this.state.activeEndingId = earlyEnding.id;
          return { type: 'ending', ending: earlyEnding };
        }
      }

      if (scene.triggerEnding) {
        const ending = WG.evaluateEnding(this.state, { earlyOnly: false });
        this.state.ended = true;
        this.state.activeEndingId = ending.id;
        return { type: 'ending', ending };
      }

      if (scene.next) {
        const nextId = typeof scene.next === 'function' ? scene.next(this.state) : scene.next;
        const result = this.enterScene(nextId);
        return { type: 'scene', ...result };
      }

      return { type: 'none' };
    }

    choose(choiceIndex) {
      const choices = this.getVisibleChoices();
      const choice = choices[choiceIndex];
      if (!choice) return null;
      if (typeof choice.minStamina === 'number' && this.state.stats.stamina < choice.minStamina) {
        return null;
      }

      this.state.history.push({
        speakerName: '你的選擇',
        text: '▸ ' + choice.label
      });

      const report = applyEffects(this.state, choice);

      // 任何時候體力歸零或醉爆，可喺第七幕結算；但亦可讓主流程繼續至檢定場
      const nextId = typeof choice.next === 'function' ? choice.next(this.state) : choice.next;
      if (choice.triggerEnding || !nextId) {
        const ending = WG.evaluateEnding(this.state, { earlyOnly: false });
        this.state.ended = true;
        this.state.activeEndingId = ending.id;
        return { type: 'ending', ending, report };
      }

      const entered = this.enterScene(nextId);
      // 合併選項與新場嘅 deltas
      const mergedReport = {
        surfaceDeltas: report.surfaceDeltas.concat(entered.report.surfaceDeltas),
        specialDeltas: report.specialDeltas.concat(entered.report.specialDeltas),
        hiddenDeltas: report.hiddenDeltas.concat(entered.report.hiddenDeltas),
        newlyUnlocked: report.newlyUnlocked.concat(entered.report.newlyUnlocked)
      };

      return { type: 'scene', scene: entered.scene, report: mergedReport };
    }

    forceEnding(endingId) {
      const ending = WG.ENDINGS.find((e) => e.id === endingId) || WG.evaluateEnding(this.state, { earlyOnly: false });
      this.state.ended = true;
      this.state.activeEndingId = ending.id;
      return ending;
    }

    jumpToScene(sceneId) {
      delete this.sceneEffectsApplied[sceneId];
      return this.enterScene(sceneId);
    }

    applyBonus(payload) {
      return applyEffects(this.state, payload);
    }
  }

  WG.WeddingEngine = WeddingEngine;
  WG.createInitialState = createInitialState;
})(window.WeddingGame);
