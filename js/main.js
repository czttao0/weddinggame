window.WeddingGame = window.WeddingGame || {};

(function (WG) {
  'use strict';

  function init() {
    const engine = new WG.WeddingEngine();
    const ui = new WG.WeddingUI(engine);

    ui.refreshContinueButton();
    ui.showScreen('title');

    ui.btnStart.addEventListener('click', () => {
      WG.AUDIO.choice();
      const name = ui.playerNameInput.value.trim() || 'Jonathan';
      const groomName = (ui.groomNameInput && ui.groomNameInput.value.trim()) || 'Toto';
      const res = engine.newGame(name, groomName);
      if (WG.ANALYTICS) WG.ANALYTICS.trackStart(engine.state);
      ui.showScreen('game');
      ui.renderLine(res.report);
    });

    ui.btnContinue.addEventListener('click', () => {
      const auto = WG.STORAGE.loadAuto();
      if (!auto || !auto.state) return;
      WG.AUDIO.choice();
      engine.loadState(auto.state);
      ui.showScreen('game');
      ui.renderLine();
    });

    ui.btnTitleGallery.addEventListener('click', () => {
      WG.AUDIO.click();
      ui.openGallery();
    });

    ui.dialogueBox.addEventListener('click', () => ui.handleAdvance());
    ui.stage.addEventListener('click', () => ui.handleAdvance());

    ui.btnMute.addEventListener('click', () => {
      const muted = WG.AUDIO.toggleMute();
      ui.btnMute.textContent = muted ? '靜音中' : '音效開';
    });
    if (ui.btnAuto) ui.btnAuto.addEventListener('click', () => ui.toggleAuto());
    ui.btnLog.addEventListener('click', () => ui.openBacklog());
    if (ui.btnWeb) ui.btnWeb.addEventListener('click', () => ui.openRelationshipWeb());
    ui.btnSave.addEventListener('click', () => ui.openSaveModal());
    if (ui.btnDebug) ui.btnDebug.addEventListener('click', () => ui.toggleDebug());

    ui.modalClose.addEventListener('click', () => ui.closeModal());
    ui.modalOverlay.addEventListener('click', (e) => {
      if (e.target === ui.modalOverlay) ui.closeModal();
    });
    ui.debugClose.addEventListener('click', () => ui.debugPanel.classList.add('hidden'));

    if (ui.btnEndingShare) {
      ui.btnEndingShare.addEventListener('click', () => ui.shareEndingStory());
    }
    ui.btnEndingRestart.addEventListener('click', () => {
      WG.AUDIO.choice();
      const res = engine.newGame(engine.state.playerName, engine.state.groomName);
      if (WG.ANALYTICS) WG.ANALYTICS.trackStart(engine.state);
      ui.showScreen('game');
      ui.renderLine(res.report);
    });
    ui.btnEndingGallery.addEventListener('click', () => ui.openGallery());
    ui.btnEndingTitle.addEventListener('click', () => {
      ui.refreshContinueButton();
      ui.showScreen('title');
    });

    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        ui.toggleDebug();
        return;
      }
      if (e.key === 'Escape') {
        ui.closeModal();
        ui.debugPanel.classList.add('hidden');
        return;
      }
      if (ui.gameScreen.classList.contains('active') && ui.modalOverlay.classList.contains('hidden')) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          ui.handleAdvance();
        } else if (['1', '2', '3', '4'].indexOf(e.key) !== -1) {
          const idx = Number(e.key) - 1;
          const btns = ui.choicesContainer.querySelectorAll('.choice-btn');
          if (!ui.choicesContainer.classList.contains('hidden') && btns[idx] && !btns[idx].disabled) {
            btns[idx].click();
          }
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window.WeddingGame);
