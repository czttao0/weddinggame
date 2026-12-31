window.WeddingGame = window.WeddingGame || {};

(function (WG) {
  'use strict';

  /**
   * 9 大結局（按優先序判定）。
   * - 主軸聚焦於「婚禮順利度」：《傳說級兄弟團》、《完滿婚禮》、《中游的婚禮》、《Troll爆婚禮》。
   * - 戀愛線只有 Momo 可以成功（卸下笑臉後的妳）。
   * - 過度撩 Diana / Alexis 或姊妹印象過低 → 《姊妹團公敵・臭朵兄弟》。
   * - 已移除兩條兄弟專屬結局（森／阿軍好感改為觸發劇情內隱藏對話／事件）。
   */
  const ENDINGS = [
    {
      id: 'stamina_zero',
      title: '體力透支・梳化英雄',
      badge: '鬧劇・提早結局',
      type: 'comedy',
      earlyAllowed: true,
      accent: '#8a6d4b',
      image: 'assets/endings/stamina_zero.jpg',
      summary: '你今日跑上跑落、搬嘢兼擋酒，體力終於正式歸零。當全場最熱鬧嘅時候，你已經癱咗喺酒店休息室張梳化度打鼻鼾，仲畀兄弟團影低做成 WhatsApp Sticker。',
      epilogue: '第二朝你醒返，發現自己身上冚住森借出嚟嘅西裝褸，電話群組多咗 99+ 條你瞓到擘大口嘅相。雖然錯過咗尾聲，但大家都承認：你今日係真係搏盡咗。',
      check: (state) => state.stats.stamina <= 14
    },
    {
      id: 'drunk_chaos',
      title: '醉爆宴會廳',
      badge: '鬧劇・提早結局',
      type: 'comedy',
      earlyAllowed: true,
      accent: '#b84a57',
      image: 'assets/endings/drunk_chaos.jpg',
      summary: '真酒加外父 XO 嘅威力終於一次過爆發！你喺台邊攬住枝咪話要替新郎唱《單身情歌》，仲差啲將 Gordon 當成新娘咁拖落台，全場笑到反肚。',
      epilogue: '新娘喺台上笑到標眼淚，Jenny 竟然話你飲醉反而幾好笑。唯一嘅代價係，你跟住落嚟一年都會被兄弟團叫做「XO 戰神」。',
      check: (state) => Boolean(state.unlocked.drunk && state.stats.drunk >= 95)
    },
    {
      id: 'bridesmaid_enemy',
      title: '姊妹團公敵・臭朵兄弟',
      badge: '暗黑・臭朵結局',
      type: 'bad',
      earlyAllowed: false,
      accent: '#8f303d',
      image: 'assets/endings/bridesmaid_enemy.jpeg',
      summary: '今日你同姊妹團之間嘅關係徹底爆煲——無論係踩爆人哋底線、嘴賤，定係對 Diana／Alexis 產生「心動值」諗住乘機追求，結果 Onnie 同 Jenny 聯手將你列入「永久黑名單」。',
      epilogue: '散席大合照嗰刻，姊妹團集體唔肯企你隔離。阿軍默默拍一拍你膊頭話：「兄弟，下次飲喜酒……你都係低調啲好。」',
      check: (state) => Boolean(
        state.hidden.bridesmaidImpression <= 25 ||
        state.flags.scumbagFlag ||
        (state.flags.scumbagStrikes || 0) >= 2 ||
        (state.unlocked.heartbeat && state.stats.heartbeat >= 65 && (state.flags.heartTarget === 'diana' || state.flags.heartTarget === 'alexis'))
      )
    },
    {
      id: 'groom_fallout',
      title: '新郎反面邊緣',
      badge: '暗黑・友情危機',
      type: 'bad',
      earlyAllowed: false,
      accent: '#4d3c3c',
      image: 'assets/endings/groom_fallout.jpg',
      summary: '從朝早甩轆到夜晚失態，新郎積埋嘅不滿終於喺散席嗰刻爆咗出嚟。佢無大聲鬧你，只係冷冷講咗句：「今日辛苦晒，我返去休息先。」',
      epilogue: '返到屋企望住個兄弟群組，靜咗足足三日無人出聲。明明係十幾年中學死黨，但有啲說話同裂痕，唔知要幾耐先修補得返。',
      check: (state) => state.hidden.groomDissatisfaction >= 52
    },
    {
      id: 'troll_wedding',
      title: 'Troll爆婚禮',
      badge: '婚禮鬧劇結局',
      type: 'comedy',
      earlyAllowed: false,
      accent: '#a35d31',
      image: 'assets/endings/troll_wedding.jpeg',
      summary: '呢場婚禮註定載入朋友圈史冊——唔係因為幾浪漫，而係因為由頭甩到尾：流程大亂、道具失蹤、全場爆笑兼崩潰，成為一場徹底 Troll 爆嘅奇幻婚禮。',
      epilogue: '神奇嘅係，半年後大家再約出嚟睇波，竟然無人後悔。新郎苦笑話：「起碼我哋個婚禮，成世人冇人會唔記得。」',
      check: (state) => state.stats.smoothness <= 38
    },
    {
      id: 'momo_romance',
      title: '卸下笑臉後的妳',
      badge: '唯一戀愛結局・Momo 線',
      type: 'romance',
      earlyAllowed: false,
      accent: '#d06784',
      image: 'assets/endings/momo_romance.jpg',
      summary: '全場人都以為 Momo 係最無憂無慮嘅氣氛擔當，只有你喺佢安靜嗰刻，留低陪佢透咗口氣。散席後嘅走廊，佢終於唔再用誇張笑容掩飾自己。',
      epilogue: '佢遞返一條紙巾畀你，細聲問：「下星期唔使再幫頂酒嘅話……不如出嚟飲杯真嘢？」你笑住點頭——原來今日最意外嘅收穫，係識到佢。',
      check: (state) => Boolean(
        state.unlocked.heartbeat &&
        state.flags.heartTarget === 'momo' &&
        state.stats.heartbeat >= 98 &&
        (state.affinity.momo || 0) >= 98 &&
        state.flags.momoQuietNoticed &&
        state.hidden.mood >= 88 &&
        state.stats.smoothness >= 60 &&
        !state.flags.scumbagFlag &&
        (state.flags.scumbagStrikes || 0) < 2
      )
    },
    {
      id: 'legendary_bros',
      title: '傳說級兄弟團',
      badge: '婚禮＋兄弟頂配結局',
      type: 'gold',
      earlyAllowed: false,
      accent: '#c99738',
      image: 'assets/endings/legendary_bros.jpg',
      summary: '由朝早接新娘到深夜執拾，你同兄弟團配合得天衣無縫。新郎唔使操半點心，姊妹團大讚「史上最可靠兄弟團」，連長輩都問邊個係總指揮。',
      epilogue: '凌晨兩點，五個大男人仲著住鬆咗嘅煲呔坐喺茶記食宵夜。新郎舉起杯凍檸茶：「多謝你哋，有你哋做我兄弟，我真係好幸福。」',
      check: (state) => Boolean(
        state.stats.brotherhood >= 78 &&
        state.stats.smoothness >= 80 &&
        state.hidden.groomDissatisfaction < 15
      )
    },
    {
      id: 'perfect_wedding',
      title: '完滿婚禮',
      badge: '婚禮高分結局',
      type: 'good',
      earlyAllowed: false,
      accent: '#4e8a6e',
      image: 'assets/endings/perfect_wedding.jpg',
      summary: '流程順暢、燈光音樂啱晒節奏、雙方長輩笑到見牙唔見眼。雖然你跑咗成日腳都軟，但望見新人喺台上交換戒指嗰刻，一切都值回票價。',
      epilogue: '執完最後一箱回禮，新娘同新郎仲特登留返兩盒特別版餅乾畀你。呢一日嘅婚禮，真係完滿得似電影咁。',
      check: (state) => state.stats.smoothness >= 65
    },
    {
      id: 'mid_wedding',
      title: '中游的婚禮',
      badge: '婚禮普通結局',
      type: 'normal',
      earlyAllowed: false,
      accent: '#66758a',
      image: 'assets/endings/mid_wedding.jpg',
      summary: '有少少甩轆、有少少尷尬、亦有幾下大家忍唔住爆笑嘅瞬間。唔算完美到可以寫成教材，亦絕對唔係災難——就係一場最貼地、最港式嘅「中游婚禮」。',
      epilogue: '搭尾班車返屋企途中，你碌住手機群組入面啲相，突然覺得：其實朋友之間嘅大日子，只要大家都平安開心返到屋企，就已經好夠。',
      check: () => true
    }
  ];

  const TITLES = [
    {
      id: 'xo_god',
      label: '🥃 XO 戰神',
      check: (state) => Boolean(state.flags && state.flags.xoHero)
    },
    {
      id: 'wk_windwall',
      label: '💨 西九人肉擋風牆',
      check: (state) => Boolean(state.flags && state.flags.wkWindWall)
    },
    {
      id: 'pure_bro',
      label: '😇 絕世清流兄弟',
      check: (state) => Boolean(
        (!state.flags || (!state.flags.scumbagFlag && (state.flags.scumbagStrikes || 0) === 0)) &&
        (!state.unlocked || !state.unlocked.heartbeat) &&
        state.hidden && state.hidden.bridesmaidImpression >= 55
      )
    },
    {
      id: 'game_master',
      label: '🎮 遊戲大師',
      check: (state) => Boolean(state.flags && (state.flags.minigameWins || 0) >= 2)
    },
    {
      id: 'stamina_god',
      label: '💪 體能戰神',
      check: (state) => Boolean(state.flags && (state.flags.staminaSpent || 0) >= 110)
    },
    {
      id: 'bro_warm',
      label: '🫂 兄弟暖男',
      check: (state) => Boolean(
        state.stats && state.stats.brotherhood >= 92 &&
        state.flags && (state.flags.broCares || 0) >= 4
      )
    },
    {
      id: 'super_extrovert',
      label: '⚡ 超級E人',
      check: (state) => {
        if (!state.affinity) return false;
        const vals = Object.keys(state.affinity).map((k) => Number(state.affinity[k]) || 0);
        if (vals.length === 0) return false;
        const minAff = Math.min.apply(null, vals);
        const avgAff = vals.reduce((a, b) => a + b, 0) / vals.length;
        return minAff >= 45 && avgAff >= 68;
      }
    }
  ];

  WG.ENDINGS = ENDINGS;
  WG.TITLES = TITLES;

  WG.evaluateTitles = function evaluateTitles(state) {
    return TITLES.filter((t) => {
      try {
        return Boolean(t.check(state));
      } catch (e) {
        return false;
      }
    });
  };

  WG.evaluateEnding = function evaluateEnding(state, options) {
    const opts = options || {};
    const earlyOnly = Boolean(opts.earlyOnly);
    for (let i = 0; i < ENDINGS.length; i++) {
      const e = ENDINGS[i];
      if (earlyOnly && !e.earlyAllowed) continue;
      if (e.check(state)) return e;
    }
    return earlyOnly ? null : ENDINGS[ENDINGS.length - 1];
  };
})(window.WeddingGame);
