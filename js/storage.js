window.WeddingGame = window.WeddingGame || {};

(function (WG) {
  'use strict';

  const KEYS = {
    AUTOSAVE: 'wedding_vn_autosave_v1',
    SLOTS: 'wedding_vn_slots_v1',
    GALLERY: 'wedding_vn_gallery_v1'
  };

  function safeRead(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function buildMeta(state) {
    const scene = WG.SCENES[state.currentSceneId];
    return {
      savedAt: new Date().toISOString(),
      playerName: state.playerName,
      actTitle: scene ? scene.actTitle : '',
      sceneTitle: scene ? scene.sceneTitle : state.currentSceneId,
      stats: clone(state.stats),
      unlocked: clone(state.unlocked),
      state: clone(state)
    };
  }

  WG.STORAGE = {
    saveAuto(state) {
      return safeWrite(KEYS.AUTOSAVE, buildMeta(state));
    },
    loadAuto() {
      return safeRead(KEYS.AUTOSAVE, null);
    },
    getSlots() {
      const slots = safeRead(KEYS.SLOTS, [null, null, null]);
      while (slots.length < 3) slots.push(null);
      return slots.slice(0, 3);
    },
    saveSlot(index, state) {
      if (index < 0 || index > 2) return false;
      const slots = this.getSlots();
      slots[index] = buildMeta(state);
      return safeWrite(KEYS.SLOTS, slots);
    },
    loadSlot(index) {
      const slots = this.getSlots();
      return slots[index] || null;
    },
    deleteSlot(index) {
      const slots = this.getSlots();
      slots[index] = null;
      return safeWrite(KEYS.SLOTS, slots);
    },
    getGallery() {
      return safeRead(KEYS.GALLERY, {});
    },
    recordEnding(endingId) {
      const gallery = this.getGallery();
      if (!gallery[endingId]) {
        gallery[endingId] = { unlockedAt: new Date().toISOString(), count: 1 };
      } else {
        gallery[endingId].count += 1;
      }
      safeWrite(KEYS.GALLERY, gallery);
      return gallery;
    }
  };
})(window.WeddingGame);
