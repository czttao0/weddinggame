window.WeddingGame = window.WeddingGame || {};

(function (WG) {
  'use strict';

  /**
   * 集中管理所有背景與角色立繪素材。
   * 預設 src 為 null 時會顯示高質感佔位圖（漸層場景卡／剪影立繪＋情緒標籤）。
   * 日後只要把 PNG 放入 Wedding/assets/ 並將對應 src 改為相對路徑即可自動換圖，
   * 無需改動任何遊戲邏輯。
   */
  const BG_ASSETS = {
    bedroom_night: {
      label: '屋企睡房・前一晚',
      timeTag: '23:15',
      src: 'assets/bg/bedroom_night.jpeg',
      gradient: 'linear-gradient(160deg, #1b2238 0%, #2a3456 52%, #4a3f5c 100%)',
      accent: '#f2c97d',
      motif: 'night-window'
    },
    hotel_lobby: {
      label: '酒店大堂・Lobby',
      timeTag: '清晨',
      src: 'assets/bg/hotel_lobby.jpg',
      gradient: 'linear-gradient(160deg, #e9dfd1 0%, #d4c0a5 55%, #a88d73 100%)',
      accent: '#c9a25e',
      motif: 'lobby-arch'
    },
    room_712: {
      label: '兄弟房間・712 號房',
      timeTag: '早上',
      src: 'assets/bg/room_712.jpg',
      gradient: 'linear-gradient(160deg, #f3ece1 0%, #dfd2c0 55%, #b8a38d 100%)',
      accent: '#8c6d4e',
      motif: 'suite-curtain'
    },
    corridor: {
      label: '酒店走廊',
      timeTag: '早上',
      src: 'assets/bg/corridor.jpeg',
      gradient: 'linear-gradient(160deg, #e8dfd8 0%, #ccbcb3 55%, #9d8780 100%)',
      accent: '#c48f88',
      motif: 'corridor-lights'
    },
    bridal_door: {
      label: '新娘房門外',
      timeTag: '上午',
      src: 'assets/bg/bridal_door.jpeg',
      gradient: 'linear-gradient(160deg, #f7e4df 0%, #e7beb8 55%, #c58987 100%)',
      accent: '#c94a5a',
      motif: 'double-happiness'
    },
    tea_room: {
      label: '長輩斟茶客廳',
      timeTag: '上午',
      src: 'assets/bg/tea_room.jpeg',
      gradient: 'linear-gradient(160deg, #f6e7d4 0%, #e2bfa0 55%, #b97c62 100%)',
      accent: '#b83f3f',
      motif: 'tea-screen'
    },
    lunch_cafe: {
      label: '新郎房／午膳區',
      timeTag: '中午',
      src: 'assets/bg/lunch_room.jpeg',
      gradient: 'linear-gradient(160deg, #f4eee2 0%, #dfd3bc 55%, #b59d78 100%)',
      accent: '#d08b4c',
      motif: 'lunch-table'
    },
    west_kowloon: {
      label: '西九文化區海濱',
      timeTag: '下午',
      src: 'assets/bg/west_kowloon.jpeg',
      gradient: 'linear-gradient(160deg, #cbe2f0 0%, #98bfd9 50%, #6c8aa3 100%)',
      accent: '#f6d58e',
      motif: 'sea-breeze'
    },
    ceremony_hall: {
      label: '婚禮證婚禮堂',
      timeTag: '黃昏',
      src: 'assets/bg/ceremony_hall.jpg',
      gradient: 'linear-gradient(160deg, #f8f1e6 0%, #ebd8c2 52%, #cfa88d 100%)',
      accent: '#d4a657',
      motif: 'floral-arch'
    },
    banquet_hall: {
      label: '晚宴宴會廳',
      timeTag: '晚上',
      src: 'assets/bg/banquet_hall.jpeg',
      gradient: 'linear-gradient(160deg, #2d2030 0%, #4b2f45 52%, #7d4e52 100%)',
      accent: '#f2ca7e',
      motif: 'chandelier'
    },
    rooftop_cleanup: {
      label: '散席後宴會廳／執拾',
      timeTag: '深夜',
      src: 'assets/bg/rooftop_cleanup.jpeg',
      gradient: 'linear-gradient(160deg, #1b2434 0%, #2c384f 52%, #4a5366 100%)',
      accent: '#e8c488',
      motif: 'after-glow'
    },
    rainbow_booth: {
      label: '掉彩虹耍樂區',
      timeTag: '傍晚',
      src: 'assets/bg/rainbow_booth.jpeg',
      gradient: 'radial-gradient(circle at 50% 62%, rgba(255,214,224,0.65) 0%, rgba(190,235,215,0.45) 22%, rgba(255,235,160,0.38) 40%, rgba(155,205,245,0.35) 56%, rgba(75,49,70,0.92) 85%)',
      accent: '#f5cf86',
      motif: 'rainbow-booth'
    },
    reception_desk: {
      label: '迎賓簽到枱・影相區',
      timeTag: '傍晚',
      src: 'assets/bg/reception_desk.jpeg',
      gradient: 'linear-gradient(160deg, #f3e6d6 0%, #d8bd9d 52%, #a27f64 100%)',
      accent: '#e5bc6f',
      motif: 'floral-arch'
    },
    balcony_view: {
      label: '套房睡房',
      timeTag: '上午',
      src: 'assets/bg/balcony_view.jpeg',
      gradient: 'linear-gradient(160deg, #b8daf0 0%, #86bddf 52%, #5989ad 100%)',
      accent: '#f6d58e',
      motif: 'sea-breeze'
    },
    lunch_room: {
      label: '新郎房・外賣飯盒午膳',
      timeTag: '中午',
      src: 'assets/bg/lunch_room.jpeg',
      gradient: 'linear-gradient(160deg, #f4ebdc 0%, #dfd0b8 52%, #b59d7a 100%)',
      accent: '#d08b4c',
      motif: 'lunch-table'
    },
    banquet_stage: {
      label: '晚宴舞台・主家席',
      timeTag: '晚上',
      src: 'assets/bg/banquet_stage.jpeg',
      gradient: 'linear-gradient(160deg, #2b1a29 0%, #4e2b40 52%, #8c534b 100%)',
      accent: '#f2ca7e',
      motif: 'chandelier'
    }
  };

  const EMOTION_META = {
    neutral: { label: '平靜', icon: '•', anim: '' },
    happy: { label: '開心', icon: '♪', anim: 'anim-bounce' },
    angry: { label: '嬲／躁', icon: '!', anim: 'anim-shake' },
    flustered: { label: '緊張／面紅', icon: '♡', anim: 'anim-blush' },
    cool: { label: '淡定／高冷', icon: '◇', anim: '' },
    drunk: { label: '醉醺醺', icon: '✦', anim: 'anim-sway' },
    sad: { label: '失落／沉默', icon: '…', anim: '' },
    smug: { label: '得戚', icon: '★', anim: 'anim-bounce' }
  };

  /**
   * 角色立繪路徑覆寫表（預留給真實 PNG 立繪）。
   * 例：CHAR_SPRITES.momo = { neutral: 'assets/chars/momo_neutral.png', happy: 'assets/chars/momo_happy.png' }
   */
  const CHAR_SPRITES = {
    groom: {
      happy: 'assets/chars/groom_happy.png',
      angry: 'assets/chars/groom_angry.png',
      flustered: 'assets/chars/groom_flustered.png',
      neutral: 'assets/chars/groom_neutral.png'
    },
    bride: {
      happy: 'assets/chars/bride_happy.png',
      neutral: 'assets/chars/bride_happy.png'
    },
    jenny: {
      angry: 'assets/chars/jenny_angry.png',
      smug: 'assets/chars/jenny_smug.png',
      cool: 'assets/chars/jenny_cool.png',
      drunk: 'assets/chars/jenny_drunk.png',
      neutral: 'assets/chars/jenny_cool.png'
    },
    momo: {
      happy: 'assets/chars/momo_happy.png',
      flustered: 'assets/chars/momo_flustered.png',
      sad: 'assets/chars/momo_sad.png',
      neutral: 'assets/chars/momo_happy.png'
    },
    onnie: {
      neutral: 'assets/chars/onnie_neutral.png',
      angry: 'assets/chars/onnie_angry.png',
      flustered: 'assets/chars/onnie_flustered.png',
      happy: 'assets/chars/onnie_happy.png',
      sad: 'assets/chars/onnie_sad.png',
      cool: 'assets/chars/onnie_cool.png'
    },
    diana: {
      cool: 'assets/chars/diana_cool.png',
      angry: 'assets/chars/diana_angry.png',
      neutral: 'assets/chars/diana_cool.png'
    },
    alexis: {
      happy: 'assets/chars/alexis_happy.png',
      flustered: 'assets/chars/alexis_flustered.png',
      neutral: 'assets/chars/alexis_happy.png'
    },
    sam: {
      neutral: 'assets/chars/sam_neutral.png',
      happy: 'assets/chars/sam_happy.png',
      flustered: 'assets/chars/sam_flustered.png'
    },
    gordon: {
      smug: 'assets/chars/gordon_smug.png',
      angry: 'assets/chars/gordon_angry.png',
      flustered: 'assets/chars/gordon_flustered.png',
      drunk: 'assets/chars/gordon_drunk.png',
      neutral: 'assets/chars/gordon_smug.png'
    },
    marcus: {
      cool: 'assets/chars/marcus_cool.png',
      smug: 'assets/chars/marcus_smug.png',
      neutral: 'assets/chars/marcus_cool.png'
    },
    ahgwan: {
      happy: 'assets/chars/ahgwan_happy.png',
      neutral: 'assets/chars/ahgwan_neutral.png',
      sad: 'assets/chars/ahgwan_sad.png'
    }
  };

  WG.ASSETS = {
    BG: BG_ASSETS,
    EMOTIONS: EMOTION_META,
    CHAR_SPRITES: CHAR_SPRITES,

    getBg(bgId) {
      return BG_ASSETS[bgId] || BG_ASSETS.hotel_lobby;
    },

    getEmotion(emotionId) {
      return EMOTION_META[emotionId] || EMOTION_META.neutral;
    },

    getCharSpriteSrc(charId, emotionId) {
      const map = CHAR_SPRITES[charId];
      if (!map) return null;
      return map[emotionId] || map.neutral || null;
    }
  };
})(window.WeddingGame);
