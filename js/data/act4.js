window.WeddingGame = window.WeddingGame || {};
window.WeddingGame.SCENES = window.WeddingGame.SCENES || {};

(function (WG) {
  'use strict';

  /**
   * 第四幕《午膳》（21 場・地點改為新郎房 712 號房）
   * - 新增：選擇是否落樓下幫手拎外賣飯盒／搬下午物資
   * - 揀飯盒（包含「雪菜肉絲米外賣飯盒」Inside Joke，無數值影響）
   * - 揀坐邊組（兄弟／後勤／姊妹互動 Hub：Diana／Alexis／Momo）
   * - 4 選 1 突擊記憶考驗：問姊妹叫咩名（Diana）
   * - 心動值正式解鎖檢定：朝早表現達標先會喺午膳時段正式解鎖 HUD「心動值」
   */
  const ACT4 = {
    a4_s01_lunch_arrive: {
      id: 'a4_s01_lunch_arrive',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '新郎房・外賣飯盒時間',
      bg: 'lunch_room',
      chars: [{ id: 'ahgwan', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: null, text: '【第四幕・午膳】忙完一整個朝早，大夥兒返到新郎房（712 號房）抖一抖，準備開飯食外賣飯盒。' },
        { speaker: 'ahgwan', emotion: 'happy', text: '「嘩，冷氣終於凍返晒！森話外賣同下午外拍物資啱啱送到樓下大堂。」' }
      ],
      next: 'a4_s01b_downstairs_help'
    },

    a4_s01b_downstairs_help: {
      id: 'a4_s01b_downstairs_help',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '落唔落樓下幫手拎飯盒同物資？',
      bg: 'lunch_room',
      chars: [{ id: 'sam', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: 'sam', emotion: 'neutral', text: '「外賣有成二十個飯盒加幾袋凍飲，有邊個落去幫我手推上嚟？」' },
        { speaker: 'protagonist', text: '（雙腳其實已經好攰……落唔落樓下幫手好？）' }
      ],
      choices: [
        {
          label: '「走！我陪你落樓下幫手搬上嚟！」',
          effects: { stamina: -12, smoothness: 4, brotherhood: 3, bridesmaidImpression: 6, mood: 3 },
          affinity: { sam: 8, onnie: 4 },
          flags: { helpedLunchPickup: true },
          next: 'a4_s01c_help_yes'
        },
        {
          label: '「唔好意思，我喺房睇住啲嘢順便抖兩分鐘先……」',
          effects: { stamina: 6, smoothness: -6, groomDissatisfaction: 4 },
          affinity: { sam: -4 },
          flags: { helpedLunchPickup: false },
          next: 'a4_s01c_help_no'
        },
        {
          label: '推 Marcus 出去：「本身安排你嘅崗位就係體力勞動啦」',
          effects: { brotherhood: -6, mood: 2 },
          affinity: { marcus: -8 },
          flags: { helpedLunchPickup: false },
          next: 'a4_s01c_help_marcus'
        }
      ]
    },

    a4_s01c_help_marcus: {
      id: 'a4_s01c_help_marcus',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: 'Marcus 記低呢筆數',
      bg: 'lunch_room',
      chars: [{ id: 'marcus', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: 'marcus', emotion: 'cool', text: '「好呀，呢筆數我記喺晚宴致辭度！」' },
        { speaker: 'protagonist', text: '（……睇嚟陣間晚宴要小心啲佢把口。）' }
      ],
      next: 'a4_s02_lunch_menu'
    },

    a4_s01c_help_yes: {
      id: 'a4_s01c_help_yes',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '樓下大堂・順利推齊飯盒',
      bg: 'hotel_lobby',
      chars: [
        { id: 'sam', slot: 'left', emotion: 'happy' },
        { id: 'onnie', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'sam', emotion: 'happy', text: '「唔該晒，兩個人一車搞掂快好多！」' },
        { speaker: 'onnie', emotion: 'happy', text: '「（經過點頭）你真係每次有重嘢都肯出手，抵讚。」' }
      ],
      next: 'a4_s02_lunch_menu'
    },

    a4_s01c_help_no: {
      id: 'a4_s01c_help_no',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '留喺新郎房攤一陣',
      bg: 'lunch_room',
      chars: [{ id: 'gordon', slot: 'center', emotion: 'smug' }],
      lines: [
        { speaker: 'gordon', emotion: 'smug', text: '「啱啦，保存體力最緊要！等陣森會搞掂。」' },
        { speaker: 'protagonist', text: '（坐低回咗少少氣，但個心有少少唔好意思……）' }
      ],
      next: 'a4_s02_lunch_menu'
    },

    a4_s02_lunch_menu: {
      id: 'a4_s02_lunch_menu',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '新郎房・揀邊個飯盒？',
      bg: 'lunch_room',
      chars: [{ id: 'marcus', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: null, text: '幾大袋外賣鋪滿成張茶几。' },
        { speaker: 'marcus', emotion: 'cool', text: '「今日體力消耗大，揀邊個飯盒決定你下午喺西九會唔會被風吹走。你攞邊個？」' }
      ],
      choices: [
        {
          label: '雪菜肉絲米外賣飯盒',
          effects: { stamina: 6, mood: 3 },
          flags: { ateSnowVegNoodle: true },
          next: 'a4_s03_seat_hub'
        },
        {
          label: '叉燒煎蛋飯盒＋凍檸茶',
          effects: { stamina: 8, mood: 3 },
          next: 'a4_s03_seat_hub'
        },
        {
          label: '海南雞飯外賣飯盒',
          effects: { stamina: 8, mood: 3 },
          next: 'a4_s03_seat_hub'
        },
        {
          label: '三文治',
          effects: { stamina: 5 },
          next: 'a4_s03_seat_hub'
        }
      ]
    },

    a4_s03_seat_hub: {
      id: 'a4_s03_seat_hub',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '新郎房・坐邊一邊食飯？',
      bg: 'lunch_room',
      chars: [],
      lines: [
        { speaker: null, text: '大家各自拎住飯盒搵位坐——你想埋去邊一邊？' }
      ],
      choices: [
        {
          label: '同兄弟團圍埋喺窗邊吹水（阿軍／Gordon／Marcus）',
          flags: { broCare: true },
          next: 'a4_s04_bro_table'
        },
        {
          label: '企喺茶几邊同森／Onnie 邊食邊對下午西九 Run-down',
          next: 'a4_s04_logistics_table'
        },
        {
          label: '行去隔離張梳化，同嚟攞飯盒嘅姊妹傾計',
          next: (state) => ((state.flags.sisterHelps || 0) >= 2 ? 'a4_s04_marcus_tease' : 'a4_s04_sister_pick')
        }
      ]
    },

    a4_s04_marcus_tease: {
      id: 'a4_s04_marcus_tease',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '兄弟暗寸・重色輕友',
      bg: 'lunch_room',
      chars: [{ id: 'marcus', slot: 'center', emotion: 'smug' }],
      lines: [
        { speaker: 'marcus', emotion: 'smug', text: '「重色輕友，由朝早幫到而家，你今日係咪報名做姊妹團㗎？」' },
        { speaker: 'protagonist', text: '（……班兄弟好似已經開始有啲微言。）' }
      ],
      effects: { brotherhood: -8, groomDissatisfaction: 6 },
      next: 'a4_s04_sister_pick'
    },

    a4_s04_bro_table: {
      id: 'a4_s04_bro_table',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '兄弟吹水圈・踢波同八卦',
      bg: 'lunch_room',
      chars: [
        { id: 'ahgwan', slot: 'left', emotion: 'happy' },
        { id: 'gordon', slot: 'center', emotion: 'smug' },
        { id: 'marcus', slot: 'right', emotion: 'cool' }
      ],
      lines: [
        { speaker: 'gordon', emotion: 'smug', text: '「頭先斟茶嗰陣我覺得有幾個姊妹偷望我肌肉。」' },
        { speaker: 'marcus', emotion: 'cool', text: '「嗰個叫戒備眼神，你查下字典啦。」' },
        { speaker: 'ahgwan', emotion: 'happy', text: '「（笑到咳）十年冇見，你哋兩個真係一句都冇變過。」' }
      ],
      effects: { brotherhood: 6, stamina: 4, mood: 3 },
      affinity: { ahgwan: 8, marcus: 6, gordon: 4 },
      next: 'a4_s07_heartbeat_check'
    },

    a4_s04_logistics_table: {
      id: 'a4_s04_logistics_table',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '後勤苦力組・邊食邊對 Run-down',
      bg: 'lunch_room',
      chars: [
        { id: 'sam', slot: 'left', emotion: 'neutral' },
        { id: 'onnie', slot: 'right', emotion: 'neutral' }
      ],
      lines: [
        { speaker: 'onnie', emotion: 'neutral', text: '「西九文化區今日三號風球級大風，我驚新娘個頭紗吹甩。」' },
        { speaker: 'sam', emotion: 'neutral', text: '「我袋咗多兩包夾仔同風褸。邊個兄弟一陣幫手拉反光板？」' },
        { speaker: 'protagonist', text: '「我頂！一陣西九交畀我。」（跟住呢兩個最可靠嘅人對完流程，下午肯定會順好多。）' }
      ],
      effects: { smoothness: 5, bridesmaidImpression: 6, stamina: -2 },
      affinity: { sam: 10, onnie: 8 },
      next: 'a4_s07_heartbeat_check'
    },

    a4_s04_sister_pick: {
      id: 'a4_s04_sister_pick',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '揀一位姊妹傾計',
      bg: 'lunch_room',
      chars: [],
      lines: [
        { speaker: null, text: '三位姊妹啱啱過嚟新郎房攞外賣飯盒，你最想同邊個傾兩句？' }
      ],
      choices: [
        { label: '同安靜睇手機嘅高冷美人 Diana 傾兩句', next: 'a4_s04_sister_diana' },
        { label: '同搵唔到筷子嘅 Alexis 傾兩句', next: 'a4_s04_sister_alexis' },
        { label: '同突然安靜落嚟嘅 Momo 傾兩句', next: 'a4_s04_sister_momo' }
      ]
    },

    a4_s04_sister_diana: {
      id: 'a4_s04_sister_diana',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: 'Diana・冷淡之中嘅感謝',
      bg: 'lunch_room',
      chars: [{ id: 'diana', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: 'diana', emotion: 'cool', text: '「下午西九咁大風，你記得唔好畀 Gordon 行近我。多謝。」' },
        { speaker: 'protagonist', text: '（……好清晰直接，同佢相處反而冇乜壓力。）' }
      ],
      effects: { bridesmaidImpression: 6, smoothness: 2, heartbeat: 10 },
      affinity: { diana: 10 },
      next: 'a4_s07_heartbeat_check'
    },

    a4_s04_sister_alexis: {
      id: 'a4_s04_sister_alexis',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: 'Alexis・遞多對筷子',
      bg: 'lunch_room',
      chars: [{ id: 'alexis', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'alexis', emotion: 'happy', text: '「呀！原來筷子收喺袋底，好彩你幫我搵到！今日唔知點解成日論論盡盡咁⋯⋯」' },
        { speaker: 'protagonist', text: '（睇得出佢真係好想幫新娘搞好呢場婚禮。）' }
      ],
      effects: { bridesmaidImpression: 6, heartbeat: 10, mood: 2 },
      affinity: { alexis: 10 },
      next: 'a4_s07_heartbeat_check'
    },

    a4_s04_sister_momo: {
      id: 'a4_s04_sister_momo',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: 'Momo・突然沉默嘅一瞬',
      bg: 'lunch_room',
      chars: [
        { id: 'momo', slot: 'left', emotion: 'sad' },
        { id: 'diana', slot: 'right', emotion: 'cool' }
      ],
      flags: { momoChat: true },
      lines: [
        { speaker: null, text: '你轉過頭，發現頭先講嘢最嘈最可愛嘅 Momo 竟然靜靜低頭篤住個飯盒，眼神有啲空洞。' },
        { speaker: 'diana', emotion: 'cool', text: '「（冷淡望你一眼）你唔使咁緊張，佢每次幫完人撐完場都會突然冇電。」' },
        { speaker: 'protagonist', text: '（原來咁多人喺身邊，反而冇人留意佢攰咗。）' }
      ],
      choices: [
        {
          label: '低聲遞張紙巾畀 Momo：「食完飯唔急，你可以靜靜抖一陣。」',
          effects: { heartbeat: 16, bridesmaidImpression: 8, mood: 3 },
          affinity: { momo: 14, diana: 4 },
          flags: { momoQuietNoticed: true },
          next: 'a4_s04_sister_momo_reply'
        },
        {
          label: '禮貌同梳化嗰邊嘅姊妹寒暄，唔好打擾佢',
          effects: { bridesmaidImpression: 4 },
          affinity: { momo: 4 },
          next: 'a4_s07_heartbeat_check'
        }
      ]
    },

    a4_s04_sister_momo_reply: {
      id: 'a4_s04_sister_momo_reply',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: 'Momo・輕聲道謝',
      bg: 'lunch_room',
      chars: [{ id: 'momo', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: 'momo', emotion: 'flustered', text: '「（接過紙巾，微微一愣）……多謝你呀。平時大家都覺得我唔識攰，你係今日第一個咁講。」' },
        { speaker: 'protagonist', text: '（佢個笑容今次冇頭先咁誇張，反而好溫柔。）' }
      ],
      next: 'a4_s07_heartbeat_check'
    },

    // 心動值正式解鎖檢定（若朝早表現達標，可與 Momo / Diana / Alexis 解鎖 HUD「心動值」）
    // 但只有 Momo 可以修成正果；對 Diana／Alexis 心動最終只會導向《姊妹團公敵・臭朵兄弟》
    a4_s07_heartbeat_check: {
      id: 'a4_s07_heartbeat_check',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '食完飯・收拾餐盒',
      bg: 'lunch_room',
      chars: [],
      lines: [
        { speaker: null, text: '大家食完外賣準備收拾，距離落樓上旅遊巴仲有十分鐘。' }
      ],
      next: (state) => {
        if (state.stats.heartbeat >= 10 && state.hidden.bridesmaidImpression >= 50 && !state.flags.scumbagFlag) {
          const m = state.affinity.momo || 0;
          const d = state.affinity.diana || 0;
          const a = state.affinity.alexis || 0;
          if (d > m && d > a) return 'a4_s07_heartbeat_unlock_diana';
          if (a > m && a > d) return 'a4_s07_heartbeat_unlock_alexis';
          return 'a4_s07_heartbeat_unlock';
        }
        return 'a4_s08_midday_groom_check';
      }
    },

    a4_s07_heartbeat_unlock: {
      id: 'a4_s07_heartbeat_unlock',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '特別瞬間・解鎖「心動值」（Momo）',
      bg: 'corridor',
      chars: [{ id: 'momo', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: null, text: '你拎住幾袋飯盒垃圾走出房門，Momo 啱啱喺門外停低，靜靜望住你，遞咗粒薄荷糖過嚟。' },
        { speaker: 'momo', emotion: 'flustered', text: '「今日朝早多謝你……你唔止肯幫大家頂嘢，仲會留意到我突然唔想講嘢。果然係最強兄弟！」' },
        { speaker: 'protagonist', text: '（佢今次講嘢細聲咗好多，個笑又特別真實——我突然覺得個心跳快咗好多。）' }
      ],
      unlockHidden: 'heartbeat',
      effects: { heartbeat: 12, mood: 3 },
      affinity: { momo: 8 },
      flags: { momoQuietNoticed: true, heartTarget: 'momo' },
      next: 'a4_s08_midday_groom_check'
    },

    a4_s07_heartbeat_unlock_diana: {
      id: 'a4_s07_heartbeat_unlock_diana',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '錯覺心動・解鎖「心動值」（Diana）',
      bg: 'corridor',
      chars: [{ id: 'diana', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: null, text: '你喺門外撞見 Diana 企喺牆邊撥開長髮，佢望咗你一眼，禮貌咁講咗句「今日辛苦晒」。' },
        { speaker: 'protagonist', text: '（個心突然撲通撲通咁跳……可能高冷美人都對我有少少好感？）' }
      ],
      unlockHidden: 'heartbeat',
      effects: { heartbeat: 12, mood: 2 },
      affinity: { diana: 4 },
      flags: { heartTarget: 'diana' },
      next: 'a4_s08_midday_groom_check'
    },

    a4_s07_heartbeat_unlock_alexis: {
      id: 'a4_s07_heartbeat_unlock_alexis',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '錯覺心動・解鎖「心動值」（Alexis）',
      bg: 'corridor',
      chars: [{ id: 'alexis', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: null, text: '你出房門幫手抌垃圾，Alexis 遞咗包紙巾畀你，笑到有少少怕醜咁講「今日好多謝你呀」。' },
        { speaker: 'protagonist', text: '（我突然覺得自己好似行緊桃花運……唔通佢都對我有少少好感？）' }
      ],
      unlockHidden: 'heartbeat',
      effects: { heartbeat: 12, mood: 2 },
      affinity: { alexis: 4 },
      flags: { heartTarget: 'alexis' },
      next: 'a4_s08_midday_groom_check'
    },

    a4_s08_midday_groom_check: {
      id: 'a4_s08_midday_groom_check',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '午間匯報・新郎睇法',
      bg: 'lunch_room',
      chars: [],
      lines: [
        { speaker: null, text: '臨行前，新郎拎住杯凍奶茶走過嚟拍你膊頭——' }
      ],
      next: (state) => (state.hidden.groomDissatisfaction < 25 ? 'a4_s08_groom_nice' : 'a4_s08_groom_tense')
    },

    a4_s08_groom_nice: {
      id: 'a4_s08_groom_nice',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '新郎安心大讚',
      bg: 'lunch_room',
      chars: [{ id: 'groom', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'groom', emotion: 'happy', text: '「{player}，朝早多謝晒！頭先新娘仲同我講話你班兄弟夠義氣。下午西九外拍靠你繼續幫手睇住場！」' }
      ],
      effects: { mood: 2, brotherhood: 4 },
      next: 'a4_s09_pre_van_chat'
    },

    a4_s08_groom_tense: {
      id: 'a4_s08_groom_tense',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '新郎語氣依然繃緊',
      bg: 'lunch_room',
      chars: [{ id: 'groom', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: 'groom', emotion: 'angry', text: '「記住陣間西九外拍準時上車，唔好再搞咁多無謂嘢。」' },
        { speaker: 'protagonist', text: '（睇嚟新郎仲記得朝早啲失誤，下半場一定要做返好！）' }
      ],
      effects: { mood: -6 },
      next: 'a4_s09_pre_van_chat'
    },

    a4_s09_pre_van_chat: {
      id: 'a4_s09_pre_van_chat',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '上旅遊巴前五分鐘',
      bg: 'hotel_lobby',
      chars: [{ id: 'sam', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: 'sam', emotion: 'neutral', text: '「旅遊巴喺門口啦！頭紗、後備鞋、反光板、水，全部齊晒，出發去西九！」' }
      ],
      next: 'a4_s10_act4_end'
    },

    a4_s10_act4_end: {
      id: 'a4_s10_act4_end',
      act: 4,
      actTitle: '第四幕・午膳',
      sceneTitle: '第四幕完・直衝西九文化區',
      bg: 'west_kowloon',
      chars: [],
      lines: [
        { speaker: null, text: '【第四幕《午膳》完成！即將進入第五幕《外拍・西九文化區》】' }
      ],
      next: 'a5_s01_wk_arrive'
    }
  };

  Object.assign(WG.SCENES, ACT4);
})(window.WeddingGame);
