window.WeddingGame = window.WeddingGame || {};
window.WeddingGame.SCENES = window.WeddingGame.SCENES || {};

(function (WG) {
  'use strict';

  /**
   * 第三幕《長輩斟茶》（19 場）
   * - 紅傘同熱水後勤危機
   * - Alexis 笨拙茶盤危機（含臭朵地雷）
   * - 長輩靈魂拷問、茶水間偷聽 Onnie vs Jenny（可繼續偷聽解鎖女校秘密）
   * - 新增：斟茶空檔姊妹互動 Hub（Diana／Alexis／Momo）
   * - 阿軍好感檢定：只有阿軍好感 >= 60 先會觸發「窗邊・阿軍嘅真心話」
   * - Gordon 露台偷懶、姊妹團印象檢定
   */
  const ACT3 = {
    a3_s01_tea_arrive: {
      id: 'a3_s01_tea_arrive',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '酒店套房・斟茶準備',
      bg: 'tea_room',
      chars: [
        { id: 'bride', slot: 'left', emotion: 'happy' },
        { id: 'onnie', slot: 'right', emotion: 'neutral' }
      ],
      lines: [
        { speaker: null, text: '【第三幕・長輩斟茶】客廳坐滿雙方長輩，氣氛溫馨又帶少少傳統儀式嘅緊張感。' },
        { speaker: 'onnie', emotion: 'neutral', text: '「兄弟團麻煩幫手維持下通道，一陣親戚要排隊影大合照同飲茶。」' }
      ],
      next: 'a3_s02_red_umbrella'
    },

    a3_s02_red_umbrella: {
      id: 'a3_s02_red_umbrella',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '突發・唔見咗紅傘同熱水！',
      bg: 'tea_room',
      chars: [{ id: 'sam', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: 'sam', emotion: 'flustered', text: '「死火，把紅傘去咗邊呀？同埋保溫壺啲熱水都開始唔夠。」' },
        { speaker: 'protagonist', text: '（呢個時候正正需要有人跑腿……）' }
      ],
      choices: [
        {
          label: '即刻自己衝落樓下搵紅傘',
          effects: { stamina: -15, smoothness: 5, brotherhood: 4 },
          affinity: { sam: 8, groom: 4 },
          next: 'a3_s03_alexis_tray_crisis'
        },
        {
          label: '留低幫手斟熱水，叫 Gordon 落去跑腿：「你跑得最快嘛！」',
          effects: { smoothness: 3, brotherhood: -7 },
          affinity: { gordon: -10 },
          next: 'a3_s03_alexis_tray_crisis'
        },
        {
          label: '責怪阿森：「你唔係負責睇住啲物資咩？快啲去搵返把紅傘啦，我哋都唔知放喺邊。」',
          effects: { smoothness: -8, bridesmaidImpression: -10, brotherhood: -7 },
          affinity: { sam: -10 },
          next: 'a3_s03_alexis_tray_crisis'
        }
      ]
    },

    a3_s03_alexis_tray_crisis: {
      id: 'a3_s03_alexis_tray_crisis',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: 'Alexis 笨拙茶盤危機！',
      bg: 'tea_room',
      chars: [
        { id: 'alexis', slot: 'left', emotion: 'flustered' },
        { id: 'onnie', slot: 'center', emotion: 'neutral' },
        { id: 'jenny', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: null, text: '輪到第二批長輩，Alexis 捧住一盤裝滿蓮子紅棗茶嘅茶杯行出嚟，腳下一個踉蹌——' },
        { speaker: 'alexis', emotion: 'flustered', text: '「哎呀呀呀！我隻手震呀……差啲成盤茶傾落新娘條裙度！」' },
        { speaker: 'jenny', emotion: 'angry', text: '「（壓低聲但全場聽到）又係你，真係論盡到頂點。」' },
        { speaker: 'onnie', emotion: 'neutral', text: '「（深呼吸）Alexis 慢慢企穩，放低畀我。」' }
      ],
      choices: [
        {
          label: '即刻幫 Alexis 接實茶盤，細聲講：「唔使驚。」',
          effects: { bridesmaidImpression: 10, smoothness: 5, stamina: -5, mood: 2, heartbeat: 6 },
          affinity: { alexis: 12, onnie: 8 },
          next: 'a3_s04_help_alexis'
        },
        {
          label: '企喺隔離，交畀 Onnie 處理',
          effects: { smoothness: 5 },
          affinity: { onnie: 8 },
          next: 'a3_s04_help_sam'
        },
        {
          label: '接住茶盤乘機講：「手震唔緊要，拖住我就定啦。」',
          effects: { bridesmaidImpression: -20, groomDissatisfaction: 10, smoothness: 5, stamina: -5, mood: 2 },
          affinity: { alexis: -12, onnie: -15 },
          flags: { scumbagStrike: true },
          next: 'a3_s04_flirt_alexis'
        }
      ]
    },

    a3_s04_help_alexis: {
      id: 'a3_s04_help_alexis',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '穩住全場・Alexis 鬆一口氣',
      bg: 'tea_room',
      chars: [
        { id: 'alexis', slot: 'left', emotion: 'happy' },
        { id: 'momo', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'alexis', emotion: 'happy', text: '「呼……多謝你呀！如果頭先真係淋濕新娘條裙，我應該會內疚成世。」' },
        { speaker: 'momo', emotion: 'happy', text: '「（遠處點頭）兄弟做到嘢。」' }
      ],
      next: 'a3_s04b_gold_label'
    },

    a3_s04_help_sam: {
      id: 'a3_s04_help_sam',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: 'Onnie 穩住茶盤',
      bg: 'tea_room',
      chars: [
        { id: 'alexis', slot: 'left', emotion: 'happy' },
        { id: 'onnie', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'alexis', emotion: 'happy', text: '「呼……多謝你呀！如果頭先真係淋濕新娘條裙，我應該會內疚成世。」' },
        { speaker: 'onnie', emotion: 'happy', text: '「無事啦，慢慢放低就得，唔使緊張！」' }
      ],
      next: 'a3_s04b_gold_label'
    },

    a3_s04_flirt_alexis: {
      id: 'a3_s04_flirt_alexis',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '全場結冰・臭朵警告！',
      bg: 'tea_room',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'angry' },
        { id: 'alexis', slot: 'center', emotion: 'flustered' },
        { id: 'jenny', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: 'alexis', emotion: 'flustered', text: '「（嚇到退後一步）呃……唔使啦，我自己得……」' },
        { speaker: 'onnie', emotion: 'angry', text: '「兄弟，你搞咩呀？」' },
        { speaker: 'jenny', emotion: 'angry', text: '「嘩，你同 Gordon 原來同一類人嚟㗎？嘔心。」' },
        { speaker: 'protagonist', text: '（完蛋……「臭朵」兩個字好似已經寫咗喺我額頭上面。）' }
      ],
      next: 'a3_s04b_gold_label'
    },

    a3_s04b_gold_label: {
      id: 'a3_s04b_gold_label',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '地下執到「新娘舅父」貼紙',
      bg: 'tea_room',
      chars: [],
      lines: [
        { speaker: null, text: '你行過沙發邊，發現地下跌咗一個細細張貼紙，上面寫住「新娘舅父」——應該係原本貼喺金器盒上面作識別用嘅！' },
        { speaker: 'protagonist', text: '（呢啲貼紙一唔見就好易搞亂邊個送邊套金器……交畀邊位姊妹處理好？）' }
      ],
      choices: [
        {
          label: '交畀 Alexis',
          effects: { smoothness: 3, bridesmaidImpression: 4 },
          affinity: { alexis: 8 },
          next: 'a3_s04c_label_alexis'
        },
        {
          label: '交畀 Diana',
          effects: { smoothness: 3, bridesmaidImpression: 4 },
          affinity: { diana: 8 },
          next: 'a3_s04c_label_diana'
        },
        {
          label: '交畀 Momo',
          effects: { smoothness: 2, bridesmaidImpression: 4, heartbeat: 4 },
          affinity: { momo: 8 },
          flags: { momoChat: true, sisterHelp: true },
          next: 'a3_s04c_label_momo'
        },
        {
          label: '交畀 Jenny',
          effects: { smoothness: 2, bridesmaidImpression: 2 },
          affinity: { jenny: 8 },
          next: 'a3_s04c_label_jenny'
        }
      ]
    },

    a3_s04c_label_alexis: {
      id: 'a3_s04c_label_alexis',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: 'Alexis 即刻貼返好',
      bg: 'tea_room',
      chars: [{ id: 'alexis', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'alexis', emotion: 'happy', text: '「嘩！好彩你執到呀，差啲就亂晒邊盒係舅父送嘅！」' }
      ],
      next: 'a3_s05_elder_questions'
    },

    a3_s04c_label_diana: {
      id: 'a3_s04c_label_diana',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: 'Diana 妥善收好',
      bg: 'tea_room',
      chars: [{ id: 'diana', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: 'diana', emotion: 'cool', text: '「唔該，我幫你貼返上金器盒面。」' }
      ],
      next: 'a3_s05_elder_questions'
    },

    a3_s04c_label_momo: {
      id: 'a3_s04c_label_momo',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: 'Momo 讚你眼利',
      bg: 'tea_room',
      chars: [{ id: 'momo', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「哇你咁眼利嘅！一陣我交返畀 Onnie 記低佢，唔該晒！」' }
      ],
      next: 'a3_s05_elder_questions'
    },

    a3_s04c_label_jenny: {
      id: 'a3_s04c_label_jenny',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: 'Jenny 接過貼紙',
      bg: 'tea_room',
      chars: [{ id: 'jenny', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: 'jenny', emotion: 'neutral', text: '「算你細心，陣間搞亂金器盒又畀長輩話。」' }
      ],
      next: 'a3_s05_elder_questions'
    },

    a3_s05_elder_questions: {
      id: 'a3_s05_elder_questions',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '長輩連環靈魂拷問',
      bg: 'tea_room',
      chars: [{ id: 'marcus', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: null, text: '啱啱企定，新郎嘅三姨婆已經笑眯眯咁拉住你隻手：「後生仔幾靚仔喎，拍拖未呀？幾時輪到你擺酒？」' },
        { speaker: 'marcus', emotion: 'cool', text: '「（喺隔離忍笑）歡迎來到香港婚禮嘅真正高難度關卡。」' }
      ],
      choices: [
        {
          label: '笑笑口敷衍過關：「姨婆我努力緊啦，你今日條絲巾好靚呀！」',
          effects: { smoothness: 3, mood: 2 },
          next: 'a3_s06_pantry_clash'
        },
        {
          label: '轉移火力指向隔離：「Gordon 準備求婚啦，問佢啦！」',
          effects: { mood: 3, brotherhood: -7 },
          affinity: { gordon: -4 },
          next: 'a3_s06_pantry_clash'
        },
        {
          label: '乘機 chok 下姊妹感情狀態：「有無姊妹都係未拍拖呀，可以一齊過嚟答！」',
          effects: { bridesmaidImpression: -20, mood: 2 },
          next: 'a3_s05b_elder_chok_cold'
        },
        {
          label: '「好喇我哋唔好傾呢啲，快啲去嗰邊排隊影相喇。」',
          effects: { smoothness: -8, groomDissatisfaction: 10 },
          affinity: { groom: -6 },
          next: 'a3_s05b_elder_rush_backfire'
        }
      ]
    },

    a3_s05b_elder_rush_backfire: {
      id: 'a3_s05b_elder_rush_backfire',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '催長輩反效果',
      bg: 'tea_room',
      chars: [],
      lines: [
        { speaker: null, text: '點知隔離嘅新娘爸爸聽到，誤以為你係咁催老人家，行埋嚟輕輕拍你膊頭提醒：「後生仔，自己人嚟㗎，唔好似旅行團導遊咁催老人家啦！」' },
        { speaker: 'protagonist', text: '（……明明只係想轉移話題，點知畀外父誤會咗我催老人家。）' }
      ],
      next: 'a3_s06_pantry_clash'
    },

    a3_s05b_elder_chok_cold: {
      id: 'a3_s05b_elder_chok_cold',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '姊妹集體零反應',
      bg: 'tea_room',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'angry' },
        { id: 'jenny', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: null, text: '隔離幾個姊妹即刻擰轉面扮聽唔到，Onnie 冷冷望咗你一眼，連空氣都靜咗兩秒。' },
        { speaker: 'protagonist', text: '（……好似講錯嘢添。）' }
      ],
      next: 'a3_s06_pantry_clash'
    },

    a3_s06_pantry_clash: {
      id: 'a3_s06_pantry_clash',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '茶水間門外・意外聽到',
      bg: 'corridor',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'angry' },
        { id: 'jenny', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: null, text: '你行過茶水間門口，唔小心聽到 Onnie 同 Jenny 壓低把聲喺度爭執：' },
        { speaker: 'jenny', emotion: 'angry', text: '「Onnie 你咪再當自己聖人啦！有啲嘢我講得直係事實！」' },
        { speaker: 'onnie', emotion: 'angry', text: '「你可以講得直，但今日係新娘大日子，可唔可以收斂少少你把口？」' },
        { speaker: 'protagonist', text: '（呢兩個中學女校同學，真係積怨已久⋯⋯）' }
      ],
      choices: [
        {
          label: '輕輕敲門扮唔知：「兩位姊妹，新郎催影大合照啦！」',
          effects: { smoothness: 4, bridesmaidImpression: -4 },
          affinity: { onnie: 6, jenny: -10 },
          next: 'a3_s06b_pantry_jenny'
        },
        {
          label: '即刻退後兩步當無聽到',
          effects: { smoothness: -6, mood: 2 },
          next: 'a3_s06b_pantry_delay'
        },
        {
          label: '繼續偷聽，了解更多詳情',
          effects: { mood: 2 },
          flags: { knowsGirlsSchoolSecret: true },
          next: 'a3_s06b_girls_school_secret'
        }
      ]
    },

    a3_s06b_pantry_jenny: {
      id: 'a3_s06b_pantry_jenny',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '被打斷嘅火藥味',
      bg: 'corridor',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'neutral' },
        { id: 'jenny', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: 'jenny', emotion: 'angry', text: '「喂，你企喺門口偷聽咗幾耐呀？」' },
        { speaker: 'onnie', emotion: 'neutral', text: '「算啦 Jenny，出返去影大合照先。」' }
      ],
      next: 'a3_s06c_tea_sister_hub'
    },

    a3_s06b_pantry_delay: {
      id: 'a3_s06b_pantry_delay',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '拖慢大合照流程',
      bg: 'corridor',
      chars: [],
      lines: [
        { speaker: null, text: '你靜靜退開咗，結果佢哋兩個喺茶水間再爭執咗十分鐘，大合照流程足足拖慢咗一截。' }
      ],
      next: 'a3_s06c_tea_sister_hub'
    },

    a3_s06b_girls_school_secret: {
      id: 'a3_s06b_girls_school_secret',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '女校舊怨・暗湧嘅真相',
      bg: 'corridor',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'sad' },
        { id: 'jenny', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: 'jenny', emotion: 'angry', text: '「中學嗰陣你哋就扮好人，我講真說話永遠都係最乞人憎嗰個！」' },
        { speaker: 'onnie', emotion: 'sad', text: '「……只係你每次講完嘢大家都唔識點接。」' },
        { speaker: 'protagonist', text: '（原來佢哋面和心不和嘅原因，係由中學時期一直積落嚟⋯⋯）' }
      ],
      next: 'a3_s06c_tea_sister_hub'
    },

    a3_s06c_tea_sister_hub: {
      id: 'a3_s06c_tea_sister_hub',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '斟茶空檔・幫邊位姊妹手？',
      bg: 'tea_room',
      chars: [],
      lines: [
        { speaker: null, text: '第二輪斟茶同影相之間有五分鐘空檔，見到各位姊妹都各自忙緊。你想行過去幫邊個？' }
      ],
      choices: [
        {
          label: '幫高冷美人 Diana 睇住放滿龍鳳鈪嘅金飾盒',
          requires: (state) => (state.affinity.diana || 0) >= 35,
          next: 'a3_s06d_help_diana'
        },
        {
          label: '幫 Alexis 按順序執齊長輩派嘅利是封',
          requires: (state) => (state.affinity.alexis || 0) >= 35,
          next: 'a3_s06d_help_alexis'
        },
        {
          label: '幫 Momo 舉手機影幾張自然花絮相',
          requires: (state) => (state.affinity.momo || 0) >= 35,
          next: 'a3_s06d_help_momo'
        },
        {
          label: '留低幫森執拾空茶杯',
          effects: { smoothness: 3, brotherhood: 4 },
          affinity: { sam: 6 },
          flags: { broCare: true },
          next: 'a3_s07_ahgwan_gate'
        }
      ]
    },

    a3_s06d_help_diana: {
      id: 'a3_s06d_help_diana',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '守住金飾盒・Diana 嘅微笑',
      bg: 'tea_room',
      chars: [{ id: 'diana', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: 'diana', emotion: 'cool', text: '「唔該。睇住咁貴重嘅金飾我都有啲驚。」' },
        { speaker: 'protagonist', text: '（佢今日難得多講咗兩句，應該算唔錯嘅進展！）' }
      ],
      effects: { smoothness: 3, bridesmaidImpression: 6, heartbeat: 6 },
      affinity: { diana: 10 },
      flags: { sisterHelp: true },
      next: 'a3_s07_ahgwan_gate'
    },

    a3_s06d_help_alexis: {
      id: 'a3_s06d_help_alexis',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '整齊利是封・Alexis 大感激',
      bg: 'tea_room',
      chars: [{ id: 'alexis', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'alexis', emotion: 'happy', text: '「嘩，你寫字好整齊呀！咁樣新娘今晚點數就唔會亂啦，真係好多謝你！」' }
      ],
      effects: { smoothness: 3, bridesmaidImpression: 6, heartbeat: 6, mood: 3 },
      affinity: { alexis: 10 },
      flags: { sisterHelp: true },
      next: 'a3_s07_ahgwan_gate'
    },

    a3_s06d_help_momo: {
      id: 'a3_s06d_help_momo',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '花絮鏡頭・Momo 偷影返你',
      bg: 'tea_room',
      chars: [{ id: 'momo', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「企定唔好郁呀——幫你影低張認真幫手嘅花絮相，陣間晚宴嗰陣 send 返畀你睇！」' },
        { speaker: 'protagonist', text: '（唔知點解，被佢咁近影咗一張相，塊面有少少熱。）' }
      ],
      effects: { smoothness: 2, bridesmaidImpression: 6, heartbeat: 6, mood: 2 },
      affinity: { momo: 10 },
      flags: { momoChat: true, sisterHelp: true },
      next: 'a3_s07_ahgwan_gate'
    },

    // 好感檢定：只有阿軍好感 >= 60 先會觸發「窗邊・阿軍嘅真心話」
    a3_s07_ahgwan_gate: {
      id: 'a3_s07_ahgwan_gate',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '短暫喘氣',
      bg: 'balcony_view',
      chars: [],
      lines: [
        { speaker: null, text: '忙完一輪，你走出走廊伸一伸懶腰。' }
      ],
      next: (state) => ((state.affinity.ahgwan || 0) >= 60 ? 'a3_s07_ahgwan_nostalgia' : 'a3_s08_gordon_balcony')
    },

    a3_s07_ahgwan_nostalgia: {
      id: 'a3_s07_ahgwan_nostalgia',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '窗邊・阿軍嘅真心話',
      bg: 'balcony_view',
      chars: [{ id: 'ahgwan', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: null, text: '阿軍企喺露台邊望住樓下街景，回想起頭先屋入面啲長輩連環拷問，突然有感而發。' },
        { speaker: 'ahgwan', emotion: 'neutral', text: '「喺加拿大嗰邊，咩都靜好多。香港呢種又逼又嘈、親戚又問左問右嘅氣氛……有時都好掛住。」' }
      ],
      choices: [
        {
          label: '「你下次返香港，隨時約班兄弟出嚟踢波！」',
          effects: { brotherhood: 4, mood: 2 },
          affinity: { ahgwan: 10 },
          flags: { broCare: true },
          next: 'a3_s08_gordon_balcony'
        },
        {
          label: '「係呀，雖然有時嘈到頭痛，但好過無人理。」',
          effects: { brotherhood: 4, mood: 2 },
          affinity: { ahgwan: 5 },
          next: 'a3_s08_gordon_balcony'
        },
        {
          label: '「係呀，加拿大又貴又要畀 Tips，都係香港好。」',
          effects: { brotherhood: -7, mood: 2 },
          affinity: { ahgwan: -10 },
          next: 'a3_s08_gordon_balcony'
        }
      ]
    },

    a3_s08_gordon_balcony: {
      id: 'a3_s08_gordon_balcony',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '露台・Gordon 偷懶自拍',
      bg: 'balcony_view',
      chars: [{ id: 'gordon', slot: 'center', emotion: 'smug' }],
      lines: [
        { speaker: null, text: '轉角見到 Gordon 企喺露台偷懶，一邊舉手機擺 Pose 自拍，一邊敷衍覆緊佢拍拖多年女友嘅短訊。' },
        { speaker: 'gordon', emotion: 'smug', text: '「陣間午飯之後係咪去邊度外拍呀？」' }
      ],
      choices: [
        {
          label: '西九',
          effects: { brotherhood: 3, bridesmaidImpression: 6, smoothness: 2 },
          affinity: { gordon: 4, onnie: 4 },
          next: 'a3_s08b_gordon_wk_right'
        },
        {
          label: '香港公園',
          effects: { smoothness: -6 },
          next: 'a3_s08b_gordon_wk_wrong'
        },
        {
          label: '藝術館門外',
          effects: { smoothness: -6 },
          next: 'a3_s08b_gordon_wk_wrong'
        }
      ]
    },

    a3_s08b_gordon_wk_right: {
      id: 'a3_s08b_gordon_wk_right',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '答啱西九文化區',
      bg: 'balcony_view',
      chars: [{ id: 'gordon', slot: 'center', emotion: 'smug' }],
      lines: [
        { speaker: 'gordon', emotion: 'smug', text: '「啱！西九文化區！等陣去到一定要影返輯靚相！」' }
      ],
      next: 'a3_s09_impression_check'
    },

    a3_s08b_gordon_wk_wrong: {
      id: 'a3_s08b_gordon_wk_wrong',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '記錯外拍地點',
      bg: 'balcony_view',
      chars: [
        { id: 'gordon', slot: 'left', emotion: 'flustered' },
        { id: 'onnie', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: 'onnie', emotion: 'angry', text: '「（經過）係西九文化區呀！唔好記錯地點帶錯隊！」' }
      ],
      next: 'a3_s09_impression_check'
    },

    a3_s09_impression_check: {
      id: 'a3_s09_impression_check',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '斟茶完畢・姊妹團風向',
      bg: 'tea_room',
      chars: [],
      lines: [
        { speaker: null, text: '斟茶儀式終於順順利利進入尾聲。你行過去幫手收拾利是封同空杯，感受到姊妹團望住你嘅眼神——' }
      ],
      next: (state) => (state.hidden.bridesmaidImpression >= 55 ? 'a3_s09_warm' : 'a3_s09_cold')
    },

    a3_s09_warm: {
      id: 'a3_s09_warm',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '姊妹團主動遞水',
      bg: 'tea_room',
      chars: [{ id: 'momo', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「喂兄弟！你今日真係好幫得手喎！」' }
      ],
      effects: { stamina: 5, mood: 2 },
      affinity: { momo: 5, onnie: 4 },
      next: 'a3_s10_act3_end'
    },

    a3_s09_cold: {
      id: 'a3_s09_cold',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '冷淡對待',
      bg: 'tea_room',
      chars: [{ id: 'onnie', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: 'onnie', emotion: 'neutral', text: '「唔該，放低啲杯喺度得㗎啦。」' },
        { speaker: 'protagonist', text: '（語氣明顯保持距離……睇嚟要靠下午嘅表現追返分。）' }
      ],
      effects: { mood: -6 },
      next: 'a3_s10_act3_end'
    },

    a3_s10_act3_end: {
      id: 'a3_s10_act3_end',
      act: 3,
      actTitle: '第三幕・長輩斟茶',
      sceneTitle: '第三幕完・終於有得食午飯！',
      bg: 'room_712',
      chars: [],
      lines: [
        { speaker: null, text: '個肚終於打晒鼓。距離下午外拍仲有唔多唔少四十五分鐘，返去新郎房食外賣飯盒補充能量！' },
        { speaker: null, text: '【第三幕《長輩斟茶》完成！即將進入第四幕《午膳》】' }
      ],
      next: 'a4_s01_lunch_arrive'
    }
  };

  Object.assign(WG.SCENES, ACT3);
})(window.WeddingGame);
