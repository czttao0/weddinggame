window.WeddingGame = window.WeddingGame || {};
window.WeddingGame.SCENES = window.WeddingGame.SCENES || {};

(function (WG) {
  'use strict';

  /**
   * 第七幕《晚宴》（42 場・全劇最大規模高潮）
   * - 迎賓接待 Hub（人情簽到枱／麻雀耍樂區／Backdrop 影相區）
   * - 調位混亂、Gordon 女友 Abbie 坐喺朋友枱、第一次進場
   * - 鴻運乳豬全體、姊妹互動 Hub（按好感解鎖 Diana／Alexis／Momo）、突擊兄弟致辭
   * - 真酒 vs 仿酒（真酒解鎖醉意值；仿酒被 Jenny 嗅出烏龍茶）
   * - 中學波友特調混合杯、外父請飲 XO（3 條完整反應分支）
   * - Jenny 飲醉差啲搶咪爆粗（3 條反應分支）
   * - Gordon 想溝 Diana／Alexis／Momo（無心動值先可主動干預）
   * - 阿軍好感 >= 65 隱藏最後乾杯、送客合照、提早結局檢定（體力<=0 或 醉意>=85）
   */
  const ACT7 = {
    // =========================================================================
    // 1. 迎賓與開席前（9 場）
    // =========================================================================
    a7_s01_banquet_prep: {
      id: 'a7_s01_banquet_prep',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '宴會廳・華燈初上',
      bg: 'banquet_hall',
      chars: [
        { id: 'marcus', slot: 'left', emotion: 'cool' },
        { id: 'ahgwan', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '【第七幕・晚宴】二十圍賓客坐滿成個宴會廳，水晶燈閃到好似電影頒獎禮咁。' },
        { speaker: 'ahgwan', emotion: 'happy', text: '「呢啲先係香港擺酒嘅靈魂！不過聽講酒樓啲侍應斟酒手腳好重……」' },
        { speaker: 'marcus', emotion: 'cool', text: '「擺酒先係戲肉，兄弟定契弟就睇呢幕。」' }
      ],
      next: 'a7_s02_reception_hub'
    },

    a7_s02_reception_hub: {
      id: 'a7_s02_reception_hub',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '開席前迎賓・你想守邊個崗位？',
      bg: 'reception_desk',
      chars: [],
      lines: [
        { speaker: null, text: '距離開席仲有半個鐘，三個迎賓區都開始人頭湧湧。你決定行過去幫邊一邊？' }
      ],
      choices: [
        { label: '人情簽到枱（幫 Alexis 同 Onnie 收人情寫禮金簿）', next: 'a7_s02b_rec_desk' },
        { label: '掉彩虹耍樂區（陪阿軍同 Gordon 睇住個攤位）', next: 'a7_s02b_rainbow' },
        { label: 'Backdrop 影相區（幫 Diana 同 Momo 排隊帶位影相）', next: 'a7_s02b_photo_wall' }
      ]
    },

    a7_s02b_rec_desk: {
      id: 'a7_s02b_rec_desk',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '人情簽到枱・零錯漏',
      bg: 'reception_desk',
      chars: [
        { id: 'alexis', slot: 'left', emotion: 'happy' },
        { id: 'onnie', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'alexis', emotion: 'happy', text: '「嘩！好彩你幫我核對啲親戚個名，如果唔係我又會寫錯行。」' },
        { speaker: 'onnie', emotion: 'happy', text: '「啲利是數目對得齊齊整整，今次真係唔該晒。」' }
      ],
      effects: { smoothness: 4, bridesmaidImpression: 6, heartbeat: 4 },
      affinity: { alexis: 8, onnie: 6 },
      next: 'a7_s03_seating_chaos'
    },

    a7_s02b_rainbow: {
      id: 'a7_s02b_rainbow',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '掉彩虹耍樂區・突發爭議',
      bg: 'rainbow_booth',
      chars: [
        { id: 'ahgwan', slot: 'left', emotion: 'happy' },
        { id: 'gordon', slot: 'right', emotion: 'smug' }
      ],
      lines: [
        { speaker: null, text: '攤位前突然有位疑似遠房親戚瘋狂舉手：「我中咗大獎呀！壓界都計㗎嘛！快啲畀禮物我！」' },
        { speaker: 'ahgwan', emotion: 'happy', text: '「（細聲）真係明顯出晒界喎……點處理好？」' }
      ],
      effects: { brotherhood: 3, mood: 2 },
      affinity: { ahgwan: 6, gordon: 4 },
      choices: [
        {
          label: '笑住送份細獎哄佢開心：「好意頭啦，大家玩得開心！」',
          effects: { smoothness: 3, stamina: -2 },
          next: (state) => {
            const m = state.affinity.momo || 0;
            const d = state.affinity.diana || 0;
            const a = state.affinity.alexis || 0;
            const best = Math.max(m, d, a);
            if (best < 60) return 'a7_s03_seating_chaos';
            if (m >= d && m >= a) return 'a7_s02c_rainbow_momo';
            if (d >= a) return 'a7_s02c_rainbow_diana';
            return 'a7_s02c_rainbow_alexis';
          }
        },
        {
          label: '禮貌堅持規則：「壓界唔計㗎，不如畀多一個代幣你再掉！」',
          effects: { smoothness: 2, brotherhood: 2 },
          next: (state) => {
            const m = state.affinity.momo || 0;
            const d = state.affinity.diana || 0;
            const a = state.affinity.alexis || 0;
            const best = Math.max(m, d, a);
            if (best < 60) return 'a7_s03_seating_chaos';
            if (m >= d && m >= a) return 'a7_s02c_rainbow_momo';
            if (d >= a) return 'a7_s02c_rainbow_diana';
            return 'a7_s02c_rainbow_alexis';
          }
        }
      ]
    },

    a7_s02c_rainbow_diana: {
      id: 'a7_s02c_rainbow_diana',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '忙裡偷閒・Diana 嚟掉彩虹！',
      bg: 'rainbow_booth',
      chars: [
        { id: 'diana', slot: 'center', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '人群散咗一陣，Diana 忙裡偷閒走埋嚟掉彩虹，結果差半吋就壓中大獎線！' },
        { speaker: 'diana', emotion: 'happy', text: '「差少少就中……睇你企喺隔離咁耐，算唔算過關呀？」' }
      ],
      choices: [
        {
          label: '悄悄鬆手放水：「睇唔到壓界，算你中獎！」',
          effects: { bridesmaidImpression: 6, heartbeat: 8, mood: 3 },
          affinity: { diana: 8 },
          next: 'a7_s02d_rainbow_diana_pass'
        },
        {
          label: '笑住公正嚴明：「規矩就係規矩，不過我請你再掉一次！」',
          effects: { smoothness: 3, bridesmaidImpression: 4, mood: 2 },
          affinity: { diana: 4 },
          next: 'a7_s02d_rainbow_diana_retry'
        }
      ]
    },

    a7_s02d_rainbow_diana_pass: {
      id: 'a7_s02d_rainbow_diana_pass',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Diana 微笑拎走獎品',
      bg: 'rainbow_booth',
      chars: [{ id: 'diana', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'diana', emotion: 'happy', text: '「（接過隻細公仔，難得輕笑一聲）算你識做，唔該。」' }
      ],
      next: 'a7_s03_seating_chaos'
    },

    a7_s02d_rainbow_diana_retry: {
      id: 'a7_s02d_rainbow_diana_retry',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Diana 再試一次',
      bg: 'rainbow_booth',
      chars: [{ id: 'diana', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: 'diana', emotion: 'cool', text: '「咁公正？好，我今次一定掉得中。」' }
      ],
      next: 'a7_s03_seating_chaos'
    },

    a7_s02c_rainbow_alexis: {
      id: 'a7_s02c_rainbow_alexis',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '忙裡偷閒・Alexis 嚟掉彩虹！',
      bg: 'rainbow_booth',
      chars: [
        { id: 'alexis', slot: 'center', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '人群散咗一陣，Alexis 忙裡偷閒走埋嚟掉彩虹，結果差半吋就壓中大獎線！' },
        { speaker: 'alexis', emotion: 'happy', text: '「嘩！差半吋呀……可唔可以當我幸運啲，鬆一鬆手呀？」' }
      ],
      choices: [
        {
          label: '悄悄鬆手放水：「睇唔到壓界，算你中獎！」',
          effects: { bridesmaidImpression: 6, heartbeat: 8, mood: 3 },
          affinity: { alexis: 8 },
          next: 'a7_s02d_rainbow_alexis_pass'
        },
        {
          label: '笑住公正嚴明：「規矩就係規矩，不過我請你再掉一次！」',
          effects: { smoothness: 3, bridesmaidImpression: 4, mood: 2 },
          affinity: { alexis: 4 },
          next: 'a7_s02d_rainbow_alexis_retry'
        }
      ]
    },

    a7_s02d_rainbow_alexis_pass: {
      id: 'a7_s02d_rainbow_alexis_pass',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Alexis 開心到彈起',
      bg: 'rainbow_booth',
      chars: [{ id: 'alexis', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'alexis', emotion: 'happy', text: '「耶！多謝你呀！我成日玩攤位遊戲都唔中，今日終於贏到一次！」' }
      ],
      next: 'a7_s03_seating_chaos'
    },

    a7_s02d_rainbow_alexis_retry: {
      id: 'a7_s02d_rainbow_alexis_retry',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Alexis 認真再挑戰',
      bg: 'rainbow_booth',
      chars: [{ id: 'alexis', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'alexis', emotion: 'happy', text: '「好呀！咁我集中精神再掉多一次，唔好笑我論盡呀！」' }
      ],
      next: 'a7_s03_seating_chaos'
    },

    a7_s02c_rainbow_momo: {
      id: 'a7_s02c_rainbow_momo',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '忙裡偷閒・Momo 嚟掉彩虹！',
      bg: 'rainbow_booth',
      chars: [
        { id: 'momo', slot: 'center', emotion: 'happy' }
      ],
      flags: { momoChat: true },
      lines: [
        { speaker: null, text: '人群散咗一陣，Momo 忙裡偷閒走埋嚟掉彩虹，結果差半吋就壓中大獎線！' },
        { speaker: 'momo', emotion: 'happy', text: '「喂！睇唔睇到我差少少呀？可唔可以鬆一鬆手呀？」' }
      ],
      choices: [
        {
          label: '悄悄鬆手放水：「睇唔到壓界，算你中獎！」',
          effects: { bridesmaidImpression: 6, heartbeat: 8, mood: 3 },
          affinity: { momo: 8 },
          next: 'a7_s02d_rainbow_momo_pass'
        },
        {
          label: '笑住公正嚴明：「規矩就係規矩，不過我請你再掉一次！」',
          effects: { smoothness: 3, bridesmaidImpression: 4, mood: 2 },
          affinity: { momo: 4 },
          next: 'a7_s02d_rainbow_momo_retry'
        }
      ]
    },

    a7_s02d_rainbow_momo_pass: {
      id: 'a7_s02d_rainbow_momo_pass',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Momo 笑住拎公仔',
      bg: 'rainbow_booth',
      chars: [{ id: 'momo', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「嘻嘻！多謝老闆！呢隻公仔我今晚帶返屋企做戰利品！」' }
      ],
      next: 'a7_s03_seating_chaos'
    },

    a7_s02d_rainbow_momo_retry: {
      id: 'a7_s02d_rainbow_momo_retry',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Momo 唔服輸再掉',
      bg: 'rainbow_booth',
      chars: [{ id: 'momo', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「算你公正！企開啲，睇我今次一嘢中正大獎！」' }
      ],
      next: 'a7_s03_seating_chaos'
    },

    a7_s02b_photo_wall: {
      id: 'a7_s02b_photo_wall',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Backdrop 影相區・控制人龍',
      bg: 'reception_desk',
      chars: [
        { id: 'diana', slot: 'left', emotion: 'cool' },
        { id: 'momo', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「下一組準備！企近啲企近啲，笑得甜啲！」' },
        { speaker: 'diana', emotion: 'cool', text: '「（輕輕點頭）你控場快咗好多，人龍冇塞住門口。」' }
      ],
      effects: { smoothness: 3, bridesmaidImpression: 8, heartbeat: 6 },
      affinity: { diana: 6, momo: 6 },
      next: 'a7_s03_seating_chaos'
    },

    a7_s03_seating_chaos: {
      id: 'a7_s03_seating_chaos',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '開席前・調位小混亂',
      bg: 'banquet_hall',
      chars: [{ id: 'onnie', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: 'onnie', emotion: 'flustered', text: '「有兩位唔熟嘅親戚話唔想同隔離枱一齊坐，我哋仲要幫手搬兩張凳！」' }
      ],
      choices: [
        {
          label: '幫手調位兼笑住安撫賓客',
          minStamina: 25,
          effects: { smoothness: 4, bridesmaidImpression: 6, stamina: -6 },
          affinity: { onnie: 6 },
          next: 'a7_s03b_gordon_abbie_table'
        },
        {
          label: '留返啲體力等陣敬酒戰場',
          effects: { smoothness: -6, stamina: 4 },
          next: 'a7_s03b_gordon_abbie_table'
        }
      ]
    },

    a7_s03b_gordon_abbie_table: {
      id: 'a7_s03b_gordon_abbie_table',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '朋友枱・Abbie 到場',
      bg: 'banquet_hall',
      chars: [
        { id: 'gordon', slot: 'left', emotion: 'flustered' },
        { id: 'marcus', slot: 'right', emotion: 'cool' }
      ],
      lines: [
        { speaker: null, text: 'Gordon 拍拖多年嘅女朋友 Abbie 已經坐咗喺兄弟枱，微笑望住全場。' },
        { speaker: 'gordon', emotion: 'flustered', text: '「（細聲）死啦，Abbie 啱啱問我點解朝早啲相我企咁近姊妹團……」' },
        { speaker: 'marcus', emotion: 'cool', text: '「你自己種嘅因，記得今晚乖乖地夾餸。」' }
      ],
      next: 'a7_s04_march_in_prep'
    },

    a7_s04_march_in_prep: {
      id: 'a7_s04_march_in_prep',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '開場前五分鐘・燈光與進場門',
      bg: 'banquet_hall',
      chars: [{ id: 'sam', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: 'sam', emotion: 'neutral', text: '「司儀準備熄燈播片啦。有邊個企喺大門邊幫手睇暗號推門？」' }
      ],
      choices: [
        {
          label: '「我企門口幫你睇燈光暗號！」',
          effects: { smoothness: 5, brotherhood: 3, stamina: -4 },
          affinity: { sam: 8 },
          next: 'a7_s04b_first_march_in'
        },
        {
          label: '留喺台邊睇片回氣',
          effects: { stamina: 4, smoothness: -3 },
          next: 'a7_s04b_first_march_in'
        }
      ]
    },

    a7_s04b_first_march_in: {
      id: 'a7_s04b_first_march_in',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '第一次進場・成長片段與歡呼',
      bg: 'banquet_hall',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'happy' },
        { id: 'bride', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '燈光一暗，大銀幕播起新人由大學相識到求婚嘅短片，中間仲穿插咗班兄弟中學踢波嘅黑歷史相！' },
        { speaker: null, text: '全場笑聲同掌聲唔停，新人手拖手行上台正式開席。' }
      ],
      effects: { mood: 3 },
      next: 'a7_s05_suckling_pig'
    },

    // =========================================================================
    // 2. 上菜、姊妹互動 Hub 與致辭（11 場）
    // =========================================================================
    a7_s05_suckling_pig: {
      id: 'a7_s05_suckling_pig',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '第一道菜・鴻運乳豬全體',
      bg: 'banquet_hall',
      chars: [{ id: 'marcus', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: 'marcus', emotion: 'cool', text: '「乳豬到啦！聽我講，唔墊底陣間飲 XO 你直接瞓低。」' }
      ],
      choices: [
        {
          label: '趁熱狂食兩件墊底回體力',
          effects: { stamina: 12, mood: 2 },
          next: 'a7_s05b_sister_table_hub'
        },
        {
          label: '先去主家席睇下有無事要幫手',
          effects: { smoothness: 4, groomDissatisfaction: -6, stamina: 2 },
          next: 'a7_s05b_sister_table_hub'
        }
      ]
    },

    a7_s05b_sister_table_hub: {
      id: 'a7_s05b_sister_table_hub',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '晚宴中場・去邊枱寒暄？',
      bg: 'banquet_hall',
      chars: [],
      lines: [
        { speaker: null, text: '第二道菜上緊，有五分鐘可以行去隔離枱打招呼。你想去搵邊個？' }
      ],
      choices: [
        {
          label: '去睇下安靜食嘢嘅 Diana',
          requires: (state) => (state.affinity.diana || 0) >= 35,
          next: 'a7_s05c_chat_diana'
        },
        {
          label: '去關心忙到未食過嘢嘅 Alexis',
          requires: (state) => (state.affinity.alexis || 0) >= 35,
          next: 'a7_s05c_chat_alexis'
        },
        {
          label: '去搵啱啱換場透氣嘅 Momo',
          requires: (state) => (state.affinity.momo || 0) >= 35,
          next: 'a7_s05c_chat_momo'
        },
        {
          label: '留低喺兄弟枱繼續吹水',
          flags: { broCare: true },
          next: 'a7_s05c_chat_bros'
        }
      ]
    },

    a7_s05c_chat_diana: {
      id: 'a7_s05c_chat_diana',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '姊妹枱・同 Diana 寒暄',
      bg: 'banquet_hall',
      chars: [{ id: 'diana', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: 'diana', emotion: 'cool', text: '「晚宴冷氣好凍。我件披肩放喺隔離張凳，唔該你順手遞畀我。」' }
      ],
      choices: [
        {
          label: '禮貌遞畀佢：「小心冷親，有咩隨時叫我。」',
          effects: { bridesmaidImpression: 6, heartbeat: 8 },
          affinity: { diana: 8 },
          next: 'a7_s06_speech_crisis'
        },
        {
          label: '趁機曖昧：「不如直接披我件西裝褸？」',
          effects: { bridesmaidImpression: -18, mood: -6 },
          affinity: { diana: -18 },
          flags: { scumbagStrike: true },
          next: 'a7_s05d_diana_cold'
        }
      ]
    },

    a7_s05d_diana_cold: {
      id: 'a7_s05d_diana_cold',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '踩中地雷・Diana 冷漠拒絕',
      bg: 'banquet_hall',
      chars: [{ id: 'diana', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: 'diana', emotion: 'angry', text: '「唔使，我唔習慣著唔熟嘅人嘅衫。」' },
        { speaker: 'protagonist', text: '（……又踩中地雷。）' }
      ],
      next: 'a7_s06_speech_crisis'
    },

    a7_s05c_chat_alexis: {
      id: 'a7_s05c_chat_alexis',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '姊妹枱・幫 Alexis 夾餸',
      bg: 'banquet_hall',
      chars: [{ id: 'alexis', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'alexis', emotion: 'happy', text: '「好彩有你提醒我食嘢，由朝早忙到依家差啲唔記得自己個肚。」' },
        { speaker: 'protagonist', text: '（睇住佢食得咁開心，都覺得幾治癒。）' }
      ],
      effects: { bridesmaidImpression: 6, heartbeat: 8, mood: 2 },
      affinity: { alexis: 10 },
      next: 'a7_s06_speech_crisis'
    },

    a7_s05c_chat_momo: {
      id: 'a7_s05c_chat_momo',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '宴會廳角落・Momo 嘅真笑',
      bg: 'banquet_hall',
      chars: [{ id: 'momo', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: 'momo', emotion: 'flustered', text: '「唔知點解，一同你傾計啲 energy level 一定跌落嚟，但又覺得好舒服。」' },
        { speaker: 'protagonist', text: '（呢一刻，好似連四周啲音樂聲都細聲咗。）' }
      ],
      effects: { bridesmaidImpression: 6, heartbeat: 12, mood: 3 },
      affinity: { momo: 12 },
      flags: { momoQuietNoticed: true, momoChat: true },
      next: 'a7_s06_speech_crisis'
    },

    a7_s05c_chat_bros: {
      id: 'a7_s05c_chat_bros',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '兄弟枱・重提中學球賽',
      bg: 'banquet_hall',
      chars: [
        { id: 'ahgwan', slot: 'left', emotion: 'happy' },
        { id: 'marcus', slot: 'right', emotion: 'cool' }
      ],
      lines: [
        { speaker: 'ahgwan', emotion: 'happy', text: '「記唔記得學界八強，新郎最後一分鐘射失十二碼喊到收唔到聲？」' },
        { speaker: 'marcus', emotion: 'cool', text: '「嗰張相我仲留喺雲端，陣間飲醉可能考慮播埋。」' }
      ],
      effects: { brotherhood: 4, mood: 3 },
      affinity: { ahgwan: 6, marcus: 6 },
      next: 'a7_s06_speech_crisis'
    },

    a7_s06_speech_crisis: {
      id: 'a7_s06_speech_crisis',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '突發！司儀突然嗌兄弟代表致辭',
      bg: 'banquet_stage',
      chars: [{ id: 'groom', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: null, text: '台上司儀突然望住兄弟枱：「不如請一位兄弟代表上台講兩句賀詞！」' },
        { speaker: 'groom', emotion: 'flustered', text: '「（眼神求救）靠你哋啦，唔好講黑歷史呀！」' }
      ],
      choices: [
        {
          label: '自己頂硬上台真誠致辭',
          next: (state) => ((state.stats.stamina < 40 || (state.unlocked.drunk && state.stats.drunk >= 35)) ? 'a7_s06b_speech_you_fail' : 'a7_s06b_speech_you')
        },
        { label: '推金句王 Marcus 上台', next: 'a7_s06b_speech_marcus' },
        { label: '推 Gordon 上台自爆', next: 'a7_s06b_speech_gordon' }
      ]
    },

    a7_s06b_speech_you_fail: {
      id: 'a7_s06b_speech_you_fail',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '狀態差仲頂硬上・致辭炒車！',
      bg: 'banquet_stage',
      chars: [{ id: 'groom', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: null, text: '你企上台已經攰到眼花兼腦袋轉唔郁，講嘢口窒窒仲唔小心超時，搞到台下有啲冷場……' },
        { speaker: 'groom', emotion: 'flustered', text: '「（低聲打圓場）多謝兄弟……佢今日跑咗成日，講嘢開始亂啦。」' }
      ],
      effects: { smoothness: -8, groomDissatisfaction: 6, stamina: -6 },
      next: 'a7_s07_second_march_in'
    },

    a7_s06b_speech_you: {
      id: 'a7_s06b_speech_you',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '你上台致辭・全場鼓掌',
      bg: 'banquet_stage',
      chars: [{ id: 'groom', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'protagonist', text: '「識咗新郎十幾年，今日第一次見佢緊張到唔記得台詞。祝佢同新娘永遠幸福！」' },
        { speaker: null, text: '言簡意賅又溫暖，全場報以熱烈掌聲！' }
      ],
      effects: { smoothness: 3, brotherhood: 4, bridesmaidImpression: 6, groomDissatisfaction: -8, stamina: -4 },
      affinity: { groom: 8, bride: 6 },
      next: 'a7_s07_second_march_in'
    },

    a7_s06b_speech_marcus: {
      id: 'a7_s06b_speech_marcus',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Marcus 棟篤笑級致辭',
      bg: 'banquet_stage',
      chars: [{ id: 'marcus', slot: 'center', emotion: 'smug' }],
      lines: [
        { speaker: 'marcus', emotion: 'smug', text: '「恭喜新郎正式成為全職丈夫，以後踢波一定早 7 個工作天入紙申請，希望阿嫂高抬貴手，最好仲批埋『加時』畀我哋飲多兩杯！」' },
        { speaker: null, text: '全場爆笑，氣氛瞬間炒到最高點。' }
      ],
      effects: { smoothness: 4, brotherhood: 3, mood: 3 },
      affinity: { marcus: 10 },
      next: 'a7_s07_second_march_in'
    },

    a7_s06b_speech_gordon: {
      id: 'a7_s06b_speech_gordon',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Gordon 致辭變個人騷',
      bg: 'banquet_stage',
      chars: [{ id: 'gordon', slot: 'center', emotion: 'smug' }],
      lines: [
        { speaker: 'gordon', emotion: 'smug', text: '「我覺得男人最重要係有胸肌同……（被司儀即刻收回枝咪）」' },
        { speaker: null, text: '全場靜咗一秒先有人禮貌拍手。' }
      ],
      effects: { smoothness: -10, bridesmaidImpression: -6, mood: 2 },
      next: 'a7_s07_second_march_in'
    },

    a7_s07_second_march_in: {
      id: 'a7_s07_second_march_in',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '第二次進場・切蛋糕儀式',
      bg: 'banquet_stage',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'happy' },
        { id: 'bride', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '換上晚裝嘅新娘挽住新郎進行切蛋糕儀式，下一個環節就係傳說中最恐怖嘅——逐枱敬酒戰場！' }
      ],
      next: (state) => (state.stats.stamina <= 30 ? 'a7_s07b_stamina_sos' : 'a7_s08_toast_wine')
    },

    a7_s07b_stamina_sos: {
      id: 'a7_s07b_stamina_sos',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '體力告急・後台求生抉擇！',
      bg: 'banquet_hall',
      chars: [{ id: 'sam', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: null, text: '準備開始逐枱敬酒，但你雙腳已經企到打震、眼前開始發黑……' },
        { speaker: 'sam', emotion: 'neutral', text: '「喂，你臉色好差喎，要唔要匿埋後台坐陣？」' }
      ],
      choices: [
        {
          label: '硬頂落去唔抖，直接去敬酒戰場',
          effects: { smoothness: 2 },
          next: 'a7_s08_toast_wine'
        },
        {
          label: '匿埋後台小休 5 分鐘',
          effects: { stamina: 10, smoothness: -3 },
          affinity: { onnie: -6 },
          next: 'a7_s07c_rest_miss'
        },
        {
          label: '匿埋後台小休 10 分鐘',
          effects: { stamina: 15, smoothness: -6 },
          affinity: { onnie: -6 },
          next: 'a7_s07c_rest_miss'
        }
      ]
    },

    a7_s07c_rest_miss: {
      id: 'a7_s07c_rest_miss',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '錯過幫手拎換衫袋',
      bg: 'banquet_hall',
      chars: [{ id: 'onnie', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: 'onnie', emotion: 'angry', text: '「你去咗邊呀？頭先新娘換衫個袋冇人拎，我同 Alexis 搵到成身汗！」' },
        { speaker: 'protagonist', text: '（……抖返少少氣，但錯過咗幫手嘅時機。）' }
      ],
      next: 'a7_s08_toast_wine'
    },
    a7_s08_toast_wine: {
      id: 'a7_s08_toast_wine',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '敬酒前・真酒定仿酒？',
      bg: 'banquet_hall',
      chars: [
        { id: 'marcus', slot: 'left', emotion: 'cool' },
        { id: 'jenny', slot: 'right', emotion: 'smug' }
      ],
      lines: [
        { speaker: 'marcus', emotion: 'cool', text: '「兄弟，準備落去逐枱敬酒啦。後台預備咗真紅酒，亦都有一壺烏龍茶做仿酒。你揀邊杯？」' }
      ],
      choices: [
        {
          label: '夠義氣，一定用真酒！',
          effects: { brotherhood: 4, drunk: 35, mood: 2 },
          unlockHidden: 'drunk',
          flags: { usedRealWine: true },
          next: 'a7_s08b_real_wine'
        },
        {
          label: '身子要緊，一定係仿酒',
          effects: { smoothness: 2, bridesmaidImpression: -5 },
          flags: { usedFakeWine: true },
          next: 'a7_s08b_fake_wine_jenny'
        }
      ]
    },

    a7_s08b_real_wine: {
      id: 'a7_s08b_real_wine',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '真酒落肚・酒意開始上腦',
      bg: 'banquet_hall',
      chars: [{ id: 'ahgwan', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: null, text: '連敬咗五六枱，紅酒嘅後勁開始慢慢湧上嚟，塊面開始有少少熱。' },
        { speaker: 'ahgwan', emotion: 'happy', text: '「兄弟夠豪爽！不過留少少力，主家席仲有大魔王。」' }
      ],
      next: 'a7_s09_table_toast_wave'
    },

    a7_s08b_fake_wine_jenny: {
      id: 'a7_s08b_fake_wine_jenny',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Jenny 嗅到陣烏龍茶味！',
      bg: 'banquet_hall',
      chars: [{ id: 'jenny', slot: 'center', emotion: 'smug' }],
      lines: [
        { speaker: 'jenny', emotion: 'smug', text: '「喂！點解你隻酒杯成浸茶味嘅？做兄弟做到你咁鬼祟？」' }
      ],
      choices: [
        { label: '死撐：「呢隻係新出嘅無酒精特釀紅酒！」', next: 'a7_s08c_fake_bluff' },
        { label: '老實承認：「我怕飲醉幫唔到新人執嘢呀！」', next: 'a7_s08c_fake_admit' },
        {
          label: '轉返真酒：「好啦好啦唔偷雞，即刻換返杯真紅酒！」',
          effects: { brotherhood: 4, bridesmaidImpression: 4, drunk: 35, mood: 2 },
          unlockHidden: 'drunk',
          flags: { usedRealWine: true, usedFakeWine: false },
          next: 'a7_s08c_switch_real_wine'
        }
      ]
    },

    a7_s08c_switch_real_wine: {
      id: 'a7_s08c_switch_real_wine',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '即時轉返真酒',
      bg: 'banquet_hall',
      chars: [{ id: 'jenny', slot: 'center', emotion: 'smug' }],
      lines: [
        { speaker: 'jenny', emotion: 'smug', text: '「咁先似樣嘛！算你識做，記住咪再偷雞！」' }
      ],
      next: 'a7_s09_table_toast_wave'
    },

    a7_s08c_fake_bluff: {
      id: 'a7_s08c_fake_bluff',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '死撐被笑到面紅',
      bg: 'banquet_hall',
      chars: [{ id: 'jenny', slot: 'center', emotion: 'smug' }],
      lines: [
        { speaker: 'jenny', emotion: 'smug', text: '「你當我傻㗎？算，陣間波友枱同外父請嗰杯你走唔甩。」' }
      ],
      effects: { bridesmaidImpression: -6, brotherhood: -6 },
      next: 'a7_s09_fake_busted'
    },

    a7_s08c_fake_admit: {
      id: 'a7_s08c_fake_admit',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '意外獲得諒解',
      bg: 'banquet_hall',
      chars: [{ id: 'onnie', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'onnie', emotion: 'happy', text: '「咁又係，總要有個人保持清醒收尾。」' }
      ],
      effects: { smoothness: 3, bridesmaidImpression: 4 },
      affinity: { onnie: 4 },
      next: 'a7_s09_fake_busted'
    },

    a7_s09_fake_busted: {
      id: 'a7_s09_fake_busted',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '波友枱聞穿仿酒・起鬨罰飲！',
      bg: 'banquet_hall',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'flustered' },
        { id: 'ahgwan', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '去到中學波友枱，舊隊友一聞就聞到你隻杯係烏龍茶，即刻全枱起鬨倒滿兩杯特調混合杯逼你飲！' }
      ],
      choices: [
        {
          label: '硬食罰飲賠罪：「好啦好啦我自罰！」',
          effects: { brotherhood: 4, drunk: 35, stamina: -6 },
          unlockHidden: 'drunk',
          next: 'a7_s09b_fake_drink_reply'
        },
        {
          label: '死都唔飲，笑住推開',
          effects: { brotherhood: -12, groomDissatisfaction: 8 },
          next: 'a7_s09b_fake_refuse_reply'
        }
      ]
    },

    a7_s09b_fake_drink_reply: {
      id: 'a7_s09b_fake_drink_reply',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '全枱拍手・面紅上腦',
      bg: 'banquet_hall',
      chars: [{ id: 'ahgwan', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'ahgwan', emotion: 'happy', text: '「（大笑）夠爽快！成枱波友幫你拍晒手，不過你塊面即刻紅晒喎！」' }
      ],
      next: 'a7_s10_father_xo'
    },

    a7_s09b_fake_refuse_reply: {
      id: 'a7_s09b_fake_refuse_reply',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '被舊波友起鬨噓爆',
      bg: 'banquet_hall',
      chars: [{ id: 'groom', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: null, text: '成枱舊波友一齊噓咗一聲「唔夠義氣呀！」，新郎喺隔離唯有尷尬笑住打圓場。' }
      ],
      next: 'a7_s10_father_xo'
    },

    a7_s09_table_toast_wave: {
      id: 'a7_s09_table_toast_wave',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '波友枱伏擊・特調混合杯',
      bg: 'banquet_hall',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'flustered' },
        { id: 'ahgwan', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '行到中學波友枱，班舊隊友起鬨倒咗一杯可樂加啤酒加紅酒畀新郎。' }
      ],
      choices: [
        {
          label: '幫新郎頂一半：「踢波輸波一齊罰，飲杯！」',
          effects: { brotherhood: 6, drunk: 20, stamina: -6, groomDissatisfaction: -8 },
          unlockHidden: 'drunk',
          flags: { broCare: true },
          next: 'a7_s10_father_xo'
        },
        {
          label: '用說話幫新郎化解：「今晚仲要入洞房，唔好玩咁盡！」',
          effects: { smoothness: 3, brotherhood: 4 },
          next: 'a7_s10_father_xo'
        },
        {
          label: '沉默',
          effects: { brotherhood: -6, groomDissatisfaction: 4 },
          next: 'a7_s10_father_xo'
        }
      ]
    },

    a7_s10_father_xo: {
      id: 'a7_s10_father_xo',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '突發事件・外父請飲 XO！',
      bg: 'banquet_stage',
      chars: [{ id: 'groom', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: null, text: '敬到主家席，新娘爸爸突然笑呵呵咁拎出一枝真・陳年 XO，親自斟滿你隻杯！呢杯冇得用烏龍茶換！' },
        { speaker: null, text: '「後生仔今日跑上跑落好落力呀！呢杯冇得走，陪外父飲杯！」' }
      ],
      choices: [
        {
          label: '硬食乾杯：「多謝世伯！祝新人百年好合！」',
          minStamina: 20,
          effects: { smoothness: 5, groomDissatisfaction: -10, drunk: 55, stamina: -10, mood: 3 },
          unlockHidden: 'drunk',
          next: 'a7_s10b_xo_hero'
        },
        {
          label: '即刻拉 Gordon 出嚟擋槍：「世伯，Gordon 酒量全場最勁！」',
          effects: { brotherhood: -6, smoothness: 2, drunk: 15 },
          unlockHidden: 'drunk',
          affinity: { gordon: -6 },
          next: 'a7_s10b_xo_gordon'
        },
        {
          label: '禮貌推塘只抿一細啖：「多謝世伯，小小地可以喇，我陣間仲要幫手執嘢！」',
          effects: { smoothness: -10, groomDissatisfaction: 8, drunk: 15 },
          unlockHidden: 'drunk',
          next: 'a7_s10b_xo_polite'
        }
      ]
    },

    a7_s10b_xo_hero: {
      id: 'a7_s10b_xo_hero',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'XO 一飲而盡・全枱拍爛手掌',
      bg: 'banquet_stage',
      chars: [{ id: 'marcus', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: null, text: '你一口乾晒成杯陳年 XO，條喉嚨即刻好似著咗火咁，外父笑到拍晒你膊頭大讚「夠爽快！」。' },
        { speaker: 'marcus', emotion: 'cool', text: '「能夠喺外父手上活落嚟，呢張婚禮 CV 好睇晒。」' }
      ],
      flags: { xoHero: true },
      next: 'a7_s11_jenny_drunk'
    },

    a7_s10b_xo_gordon: {
      id: 'a7_s10b_xo_gordon',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Gordon 慘變擋酒專員',
      bg: 'banquet_stage',
      chars: [{ id: 'gordon', slot: 'center', emotion: 'drunk' }],
      lines: [
        { speaker: 'gordon', emotion: 'drunk', text: '「……世伯好飲！等等，點解有兩張主家席嘅？？」' },
        { speaker: null, text: '（好彩有佢頂咗大半杯，你自己只係沾咗少少酒意。）' }
      ],
      next: 'a7_s11_jenny_drunk'
    },

    a7_s10b_xo_polite: {
      id: 'a7_s10b_xo_polite',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '外父二次追擊！',
      bg: 'banquet_stage',
      chars: [{ id: 'groom', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: null, text: '你以為抿一細啖就過到關，點知外父笑住又幫你斟滿晒：「後生仔唔畀面世伯呀？飲完呢杯先準走！」' },
        { speaker: 'protagonist', text: '（婚禮順利度已經扣咗一截……今次點揀好？）' }
      ],
      choices: [
        {
          label: '外父睇怕都好難推，唯有硬食乾杯',
          minStamina: 20,
          effects: { smoothness: 8, groomDissatisfaction: -8, drunk: 55, stamina: -12, mood: 2 },
          unlockHidden: 'drunk',
          next: 'a7_s10b_xo_hero'
        },
        {
          label: '都知新郎好忙，但佢最易幫口解圍',
          effects: { smoothness: -8, groomDissatisfaction: 12 },
          next: 'a7_s10c_xo_groom_save'
        },
        {
          label: '阿軍同森都好唔飲得，但都幫手頂到一半掛',
          effects: { drunk: 25, brotherhood: -10 },
          unlockHidden: 'drunk',
          affinity: { ahgwan: -6, sam: -6 },
          next: 'a7_s10c_xo_bros_split'
        },
        {
          label: 'Gordon 好易發酒瘟但都叫飲開酒，搵佢幫手一定頂晒嘅',
          effects: { smoothness: -10 },
          affinity: { gordon: -6 },
          next: 'a7_s10c_xo_gordon_chaos'
        }
      ]
    },

    a7_s10c_xo_groom_save: {
      id: 'a7_s10c_xo_groom_save',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '新郎硬頭皮幫你解圍',
      bg: 'banquet_stage',
      chars: [{ id: 'groom', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: 'groom', emotion: 'angry', text: '「（轉頭低聲）外父已經夠醉，我仲要照顧晒全場……下次唔好拉我落水啦。」' }
      ],
      next: 'a7_s11_jenny_drunk'
    },

    a7_s10c_xo_bros_split: {
      id: 'a7_s10c_xo_bros_split',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '阿軍同森勉強幫手分半',
      bg: 'banquet_stage',
      chars: [
        { id: 'ahgwan', slot: 'left', emotion: 'sad' },
        { id: 'sam', slot: 'right', emotion: 'flustered' }
      ],
      lines: [
        { speaker: 'ahgwan', emotion: 'sad', text: '「（飲到皺晒眉）……幫你頂一啖算夠義氣啦，我哋真係唔飲得㗎。」' }
      ],
      next: 'a7_s11_jenny_drunk'
    },

    a7_s10c_xo_gordon_chaos: {
      id: 'a7_s10c_xo_gordon_chaos',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Gordon 飲醉即時發酒瘟！',
      bg: 'banquet_stage',
      chars: [{ id: 'gordon', slot: 'center', emotion: 'drunk' }],
      lines: [
        { speaker: 'gordon', emotion: 'drunk', text: '「世伯！你個女嫁錯人喇——不如考慮下——（即刻被 Marcus 撳住把口拖走）」' },
        { speaker: null, text: '主家席靜足三秒，成場賓客都嚇呆咗！' }
      ],
      next: 'a7_s11_jenny_drunk'
    },

    // =========================================================================
    // 4. 晚宴尾聲混亂、Gordon 事件、兄弟檢定與提早結局（12 場）
    // =========================================================================
    a7_s11_jenny_drunk: {
      id: 'a7_s11_jenny_drunk',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Jenny 飲醉・差啲搶咪爆粗！',
      bg: 'banquet_stage',
      chars: [
        { id: 'jenny', slot: 'left', emotion: 'drunk' },
        { id: 'onnie', slot: 'right', emotion: 'flustered' }
      ],
      lines: [
        { speaker: null, text: '唔知幾時，飲到塊面紅晒嘅 Jenny 搖搖晃晃行近台邊，一隻手已經伸向支司儀咪！' },
        { speaker: 'jenny', emotion: 'drunk', text: '「我話畀你哋聽呀，今日真係要講返我哋中學，好 X 多好爆……」' },
        { speaker: 'onnie', emotion: 'flustered', text: '「死火啦快啲攔住佢呀！」' }
      ],
      choices: [
        {
          label: '即刻衝上去遞杯蜜糖水兼幫 Onnie 拉走 Jenny',
          minStamina: 25,
          effects: { smoothness: 5, bridesmaidImpression: 10, stamina: -6 },
          affinity: { onnie: 10, jenny: 4 },
          next: 'a7_s11b_jenny_saved'
        },
        {
          label: '行埋去開玩笑叫全場拍掌掩蓋佢講粗口',
          effects: { smoothness: 2, brotherhood: 4, mood: 2 },
          next: 'a7_s11b_jenny_clap'
        },
        {
          label: 'Jenny 咁串，一於食花生企喺度睇佢會唔會自己爆大鑊',
          effects: { smoothness: -16, bridesmaidImpression: -8, groomDissatisfaction: 8 },
          next: 'a7_s11b_jenny_watch'
        }
      ]
    },

    a7_s11b_jenny_saved: {
      id: 'a7_s11b_jenny_saved',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '成功拆除咪高峰炸彈',
      bg: 'banquet_stage',
      chars: [{ id: 'onnie', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'onnie', emotion: 'happy', text: '「呼……差半秒全場長輩就聽到限制級內容啦！真係多謝你！」' }
      ],
      next: 'a7_s12_gordon_event'
    },

    a7_s11b_jenny_clap: {
      id: 'a7_s11b_jenny_clap',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '掌聲蓋過粗口',
      bg: 'banquet_stage',
      chars: [{ id: 'marcus', slot: 'center', emotion: 'smug' }],
      lines: [
        { speaker: 'marcus', emotion: 'smug', text: '「呢招人工消音法，我可以收你一半顧問費。」' }
      ],
      next: 'a7_s12_gordon_event'
    },

    a7_s11b_jenny_watch: {
      id: 'a7_s11b_jenny_watch',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '全場尷尬笑三秒',
      bg: 'banquet_stage',
      chars: [{ id: 'groom', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: null, text: '好彩音響師反應快即刻靜音，但台上台下都明顯愣咗一愣。' }
      ],
      next: 'a7_s12_gordon_event'
    },

    a7_s12_gordon_event: {
      id: 'a7_s12_gordon_event',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '突發事件・Gordon 嘅眼神唔多對路',
      bg: 'banquet_hall',
      chars: [
        { id: 'gordon', slot: 'left', emotion: 'smug' },
        { id: 'diana', slot: 'right', emotion: 'cool' }
      ],
      lines: [
        { speaker: null, text: '正當你準備回台邊抖一抖，突然見到 Gordon 趁住 Abbie 同其他中學同學傾計，鬼鬼祟祟係咁撩 Diana⋯⋯' }
      ],
      next: (state) => {
        if (!state.unlocked.heartbeat) return 'a7_s12b_gordon_intervene';
        if (state.flags.heartTarget === 'diana') return 'a7_s12b_gordon_distracted_diana';
        if (state.flags.heartTarget === 'alexis') return 'a7_s12b_gordon_distracted_alexis';
        return 'a7_s12b_gordon_distracted';
      }
    },

    // 只有「主角無解鎖心動值」先會出現嘅主動干預分岐
    a7_s12b_gordon_intervene: {
      id: 'a7_s12b_gordon_intervene',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '清醒狀態・出手處理 Gordon！',
      bg: 'banquet_hall',
      chars: [{ id: 'gordon', slot: 'center', emotion: 'smug' }],
      lines: [
        { speaker: 'protagonist', text: '（因為今日冇陷入咩心動小劇場，我頭腦特別清醒——即刻睇得出 Gordon 準備自爆！）' }
      ],
      choices: [
        {
          label: '即刻拉開 Gordon 救兄弟一命：「Abbie 傾計都係咁望住你呢邊呀！」',
          effects: { brotherhood: 4, bridesmaidImpression: 10, smoothness: 4 },
          affinity: { gordon: 6, onnie: 6 },
          flags: { broCare: true },
          next: 'a7_s12c_gordon_saved'
        },
        {
          label: '走去搵 Abbie 叫佢睇實 Gordon',
          effects: { brotherhood: -21, bridesmaidImpression: 6, smoothness: 2 },
          affinity: { gordon: -15 },
          next: 'a7_s12c_gordon_abbie'
        },
        {
          label: '企喺遠處暗中食花生，睇佢幾時食檸檬',
          effects: { bridesmaidImpression: -10, smoothness: -13, mood: 3 },
          next: 'a7_s12c_gordon_fail'
        }
      ]
    },

    a7_s12c_gordon_saved: {
      id: 'a7_s12c_gordon_saved',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '成功救返 Gordon 一命',
      bg: 'banquet_hall',
      chars: [{ id: 'gordon', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: 'gordon', emotion: 'flustered', text: '「（嚇到標冷汗）多謝兄弟……我即刻行返埋 Abbie 嗰邊先！」' }
      ],
      next: 'a7_s13_ahgwan_toast_gate'
    },

    a7_s12c_gordon_abbie: {
      id: 'a7_s12c_gordon_abbie',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Abbie 即刻捉人返位',
      bg: 'banquet_hall',
      chars: [{ id: 'gordon', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: null, text: 'Abbie 笑住行過嚟挽實 Gordon 隻手拖返去主枱，Gordon 臨走前勁唔忿氣咁瞪咗你一眼。' }
      ],
      next: 'a7_s13_ahgwan_toast_gate'
    },

    a7_s12c_gordon_fail: {
      id: 'a7_s12c_gordon_fail',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: 'Gordon 食咗大檸檬',
      bg: 'banquet_hall',
      chars: [{ id: 'diana', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: null, text: 'Diana 終於忍唔住冷冷叫 Gordon 行開，順便掃咗一眼成班兄弟，連你都一齊畀佢扣咗印象分。' }
      ],
      next: 'a7_s13_ahgwan_toast_gate'
    },

    // 已解鎖「心動值」時，主角會分心錯過阻止
    a7_s12b_gordon_distracted: {
      id: 'a7_s12b_gordon_distracted',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '心動分心・錯過阻止 Gordon',
      bg: 'banquet_hall',
      chars: [{ id: 'momo', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: null, text: '你本來想行過去阻止 Gordon，但啱啱見到 Momo 轉過頭望住你笑咗一笑，兩秒鐘你就完全忘記咗自己要行去邊⋯⋯' },
        { speaker: 'momo', emotion: 'flustered', text: '「做咩呆晒望住我呀？你今日飲咗酒，塊面紅晒喎。」' },
        { speaker: null, text: '（遠處傳來 Gordon 被 Diana 冷淡趕走嘅聲音，不過你已經完全冇心機理佢。）' }
      ],
      effects: { heartbeat: 20, mood: 3 },
      affinity: { momo: 12 },
      next: 'a7_s13_ahgwan_toast_gate'
    },

    a7_s12b_gordon_distracted_diana: {
      id: 'a7_s12b_gordon_distracted_diana',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '心動分心・錯過阻止 Gordon',
      bg: 'banquet_hall',
      chars: [{ id: 'diana', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: null, text: '你本來想行過去阻止 Gordon，但 Diana 撥開長髮剛剛好望過嚟一眼，你即刻呆咗兩秒，完全唔記得自己要行去邊⋯⋯' },
        { speaker: 'diana', emotion: 'cool', text: '「唔好行咁近，你哋兄弟團今日好似飲唔少。」' },
        { speaker: null, text: '（轉個頭你先醒起 Gordon，但佢已經畀人冷淡咁打發走咗。）' }
      ],
      effects: { heartbeat: 15, mood: 2 },
      affinity: { diana: 6 },
      next: 'a7_s13_ahgwan_toast_gate'
    },

    a7_s12b_gordon_distracted_alexis: {
      id: 'a7_s12b_gordon_distracted_alexis',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '心動分心・錯過阻止 Gordon',
      bg: 'banquet_hall',
      chars: [{ id: 'alexis', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: null, text: '你本來想行過去阻止 Gordon，但 Alexis 啱啱行過遞咗張紙巾畀你，笑住問你夠唔夠飽，你一分心就錯過咗時機⋯⋯' },
        { speaker: 'alexis', emotion: 'happy', text: '「你今日跑咗成日，記得飲多啲水呀！」' },
        { speaker: null, text: '（遠處傳來 Gordon 被 Diana 冷淡趕走嘅聲音，你先恍然大悟。）' }
      ],
      effects: { heartbeat: 15, mood: 2 },
      affinity: { alexis: 6 },
      next: 'a7_s13_ahgwan_toast_gate'
    },

    // 好感檢定：只有阿軍好感 >= 65 先會觸發嘅隱藏乾杯對話
    a7_s13_ahgwan_toast_gate: {
      id: 'a7_s13_ahgwan_toast_gate',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '晚宴最後一輪',
      bg: 'banquet_hall',
      chars: [],
      lines: [
        { speaker: null, text: '最後一道甜品紅豆沙上完，大家開始起身準備送客。' }
      ],
      next: (state) => ((state.affinity.ahgwan || 0) >= 65 ? 'a7_s13b_ahgwan_last_drink' : 'a7_s14_send_off')
    },

    a7_s13b_ahgwan_last_drink: {
      id: 'a7_s13b_ahgwan_last_drink',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '隱藏場・阿軍嘅最後一杯',
      bg: 'banquet_hall',
      chars: [{ id: 'ahgwan', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'ahgwan', emotion: 'happy', text: '「{player}，過幾日飛返加拿大之前，好慶幸今日一直同你拍住上。乾一杯？」' },
        { speaker: 'protagonist', text: '（有啲唔捨得，但笑住同佢碰咗個杯。）' }
      ],
      effects: { brotherhood: 4, mood: 3 },
      next: 'a7_s14_send_off'
    },

    a7_s14_send_off: {
      id: 'a7_s14_send_off',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '送客大合照',
      bg: 'reception_desk',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'happy' },
        { id: 'bride', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '門口企滿準備離開嘅賓客，你幫手引導影相同謝客，最後一張大合照終於「咔嚓」定格。' }
      ],
      effects: { smoothness: 2, stamina: -4 },
      next: 'a7_s15_corridor_breather'
    },

    a7_s15_corridor_breather: {
      id: 'a7_s15_corridor_breather',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '晚宴尾聲・走廊最後透氣',
      bg: 'corridor',
      chars: [{ id: 'sam', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: 'sam', emotion: 'neutral', text: '「就嚟完場啦。大家都辛苦晒，最後執拾完就可以返屋企。」' }
      ],
      next: 'a7_s16_early_check'
    },

    a7_s16_early_check: {
      id: 'a7_s16_early_check',
      act: 7,
      actTitle: '第七幕・晚宴',
      sceneTitle: '身體極限檢定',
      bg: 'banquet_hall',
      chars: [],
      lines: [
        { speaker: null, text: '賓客散得七七八八，你感覺到成個人已經去到今日嘅極限邊緣⋯⋯' }
      ],
      earlyEndingCheck: true,
      next: 'a8_s01_cleanup_start'
    }
  };

  Object.assign(WG.SCENES, ACT7);
})(window.WeddingGame);
