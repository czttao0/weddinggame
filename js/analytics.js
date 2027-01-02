window.WeddingGame = window.WeddingGame || {};

(function (WG) {
  'use strict';

  /**
   * 貼上你嘅 Google Apps Script Web App URL（部署後獲得，以 /exec 結尾）。
   * 留空時會自動跳過回報，完全唔影響離線雙擊 index.html 遊玩。
   */
  const ENDPOINT_URL = 'https://script.google.com/macros/s/AKfycbzva8iQYwksB6QHtWC71EBIn-vKLeyF4w8_nwYO8BjjgRgwkR9HHpNmhul5JpXGpZCSug/exec';
  const PLAYER_ID_KEY = 'wedding_vn_player_id';

  function getPlayerId() {
    try {
      let id = localStorage.getItem(PLAYER_ID_KEY);
      if (!id) {
        id = 'p_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
        localStorage.setItem(PLAYER_ID_KEY, id);
      }
      return id;
    } catch (e) {
      return 'anon';
    }
  }

  function sendEvent(payload) {
    if (!ENDPOINT_URL) return;
    if (typeof window === 'undefined' || !window.location) return;
    if (window.location.protocol === 'file:') return;
    if (typeof fetch !== 'function') return;

    try {
      fetch(ENDPOINT_URL, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch (e) {
      // 靜默失敗，唔影響遊戲流程
    }
  }

  WG.ANALYTICS = {
    trackStart(state) {
      sendEvent({
        event: 'start',
        playerId: getPlayerId(),
        playerName: (state && state.playerName) || '',
        groomName: (state && state.groomName) || ''
      });
    },

    trackEnding(ending, state, titles) {
      if (!ending) return;
      const stats = (state && state.stats) || {};
      const hidden = (state && state.hidden) || {};
      const titleList = Array.isArray(titles)
        ? titles.map((t) => (t && t.id) || '').filter(Boolean).join(',')
        : '';

      sendEvent({
        event: 'ending',
        playerId: getPlayerId(),
        playerName: (state && state.playerName) || '',
        groomName: (state && state.groomName) || '',
        endingId: ending.id,
        endingTitle: ending.title,
        titles: titleList,
        brotherhood: stats.brotherhood,
        smoothness: stats.smoothness,
        stamina: stats.stamina,
        heartbeat: stats.heartbeat,
        drunk: stats.drunk,
        groomDissatisfaction: hidden.groomDissatisfaction,
        bridesmaidImpression: hidden.bridesmaidImpression
      });
    }
  };
})(window.WeddingGame);
