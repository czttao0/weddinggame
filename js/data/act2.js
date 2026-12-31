window.WeddingGame = window.WeddingGame || {};
window.WeddingGame.SCENES = window.WeddingGame.SCENES || {};

(function (WG) {
  'use strict';

  /**
   * 第二幕《接新娘》（21 場）
   * - 新娘房門前 Brother talk（純吹水 3 選項，無數值影響）
   * - 新增：玩遊戲企位選擇（前排 C 位／中排新郎隔離／後排森同阿軍隔離）
   * - Game 1 跳舞遊戲（3 條互斥演出分支）
   * - 新增：跳完舞好口渴，揀問邊個攞水（Diana／Alexis／Momo／森）
   * - Gordon 搶鏡（3 選項，含「Wowww」）、Game 2 問答 3 分支
   * - Onnie vs Jenny 暗湧、開門利是、新娘登場
   */
  const ACT2 = {
    a2_s01_brother_talk: {
      id: 'a2_s01_brother_talk',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '新娘房門前・Brother Talk',
      bg: 'bridal_door',
      chars: [
        { id: 'gordon', slot: 'left', emotion: 'smug' },
        { id: 'groom', slot: 'center', emotion: 'happy' },
        { id: 'marcus', slot: 'right', emotion: 'cool' }
      ],
      lines: [
        { speaker: null, text: '【第二幕・接新娘】酒店 12 樓走廊，距離開門仲有五分鐘。' },
        { speaker: null, text: '五個男人圍成一個細圈，開戰前純吹水 Brother Talk：' },
        { speaker: 'gordon', emotion: 'smug', text: '「真係好耐無試過咁齊人，都唔知上次係幾時。」' }
      ],
      choices: [
        { label: '「咪係阿軍去加拿大之前囉！」', next: 'a2_s01b_brother_talk_reply' },
        { label: '「係咪機場個次，送阿軍機個次囉！」', next: 'a2_s01b_brother_talk_reply' },
        { label: '（沉默）', next: 'a2_s01b_brother_talk_reply' }
      ]
    },

    a2_s01b_brother_talk_reply: {
      id: 'a2_s01b_brother_talk_reply',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '新娘房門前・重聚笑聲',
      bg: 'bridal_door',
      chars: [
        { id: 'ahgwan', slot: 'left', emotion: 'happy' },
        { id: 'groom', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'ahgwan', emotion: 'happy', text: '「邊有咁耐，個個都結婚我都係咁返嚟啦！」' },
        { speaker: 'groom', emotion: 'happy', text: '「結婚大日子梗係要返啦！」' }
      ],
      next: 'a2_s02_door_standoff'
    },

    a2_s02_door_standoff: {
      id: 'a2_s02_door_standoff',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '門口對峙・Momo 同 Jenny',
      bg: 'bridal_door',
      chars: [
        { id: 'momo', slot: 'left', emotion: 'happy' },
        { id: 'marcus', slot: 'center', emotion: 'cool' },
        { id: 'jenny', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: null, text: '房門拉開一條罅！Momo 企正中間微笑揮手，但佢隔離嘅 Jenny 已經雙手叉腰面露殺氣。' },
        { speaker: 'momo', emotion: 'happy', text: '「歡迎各位兄弟！今日新娘好期待你哋嘅表現㗎，規矩簡單——過兩關、交利是、讀宣言！」' },
        { speaker: 'jenny', emotion: 'angry', text: '「咪講咁多廢話啦，總之邊個兄弟 hea 玩，開門利是即時加倍！唔好以為著套西裝就過到骨呀！」' },
        { speaker: 'marcus', emotion: 'cool', text: '「（細聲）好似真係要認真⋯」' }
      ],
      next: 'a2_s02b_stand_position'
    },

    a2_s02b_stand_position: {
      id: 'a2_s02b_stand_position',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '玩遊戲前・你想企邊個位？',
      bg: 'bridal_door',
      chars: [
        { id: 'gordon', slot: 'left', emotion: 'smug' },
        { id: 'sam', slot: 'right', emotion: 'neutral' }
      ],
      lines: [
        { speaker: null, text: '準備開始接新娘遊戲，五位兄弟要排隊企好位，新娘喺房入面開緊手機直播。你想企邊？' }
      ],
      choices: [
        {
          label: '企最前排 C 位（近姊妹團，鏡頭最清晰）',
          effects: { bridesmaidImpression: 6, smoothness: 2, stamina: -4 },
          affinity: { momo: 4, diana: 3 },
          flags: { gamePosition: 'front' },
          next: 'a2_s03_game1_dance'
        },
        {
          label: '企新郎隔離（穩陣照應，方便隨時救場）',
          effects: { smoothness: 3, brotherhood: 3, groomDissatisfaction: -4 },
          affinity: { groom: 5 },
          flags: { gamePosition: 'middle' },
          next: 'a2_s03_game1_dance'
        },
        {
          label: '縮去後排企森同阿軍隔離（低調省體力）',
          effects: { stamina: -2, brotherhood: 4, bridesmaidImpression: -4 },
          affinity: { sam: 5, ahgwan: 4 },
          flags: { gamePosition: 'back' },
          next: 'a2_s03_game1_dance'
        }
      ]
    },

    a2_s03_game1_dance: {
      id: 'a2_s03_game1_dance',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: 'Game 1・女團舞挑戰',
      bg: 'bridal_door',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'happy' },
        { id: 'momo', slot: 'center', emotion: 'happy' },
        { id: 'jenny', slot: 'right', emotion: 'smug' }
      ],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「第一關！兄弟團要一齊跟住音樂跳呢隻超洗腦女團舞，新娘喺房入面開住直播睇實你哋㗎！」' },
        { speaker: 'protagonist', text: '（音樂一響，森即刻僵硬似機械人，Gordon 已經開始除西裝褸。我應該幾落力跳？）' }
      ],
      choices: [
        {
          label: '豁出去跳到爆汗！連表情管理都做足',
          effects: { bridesmaidImpression: 12, smoothness: 4, stamina: -18, mood: 3 },
          affinity: { onnie: 6, momo: 8, groom: 4 },
          flags: { danceEffort: 'hard' },
          next: (state) => (state.flags.gamePosition === 'front' ? 'a2_s04_dance_steal_spotlight' : 'a2_s04_dance_hard')
        },
        {
          label: '正常配合跳齊基本動作（穩陣交差）',
          effects: { brotherhood: 3, bridesmaidImpression: 5, smoothness: 3, stamina: -6 },
          affinity: { onnie: 3 },
          flags: { danceEffort: 'mid' },
          next: 'a2_s04_dance_mid'
        },
        {
          label: '企喺後排 hea 跳兼扮扭傷腳偷懶',
          effects: { brotherhood: -11, bridesmaidImpression: -12, smoothness: -10, groomDissatisfaction: 12, mood: -6 },
          affinity: { jenny: -8, onnie: -6 },
          flags: { danceEffort: 'lazy' },
          next: 'a2_s04_dance_lazy'
        }
      ]
    },

    a2_s04_dance_hard: {
      id: 'a2_s04_dance_hard',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '爆汗神演出・姊妹團狂叫',
      bg: 'bridal_door',
      chars: [
        { id: 'momo', slot: 'left', emotion: 'happy' },
        { id: 'alexis', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '你一個轉身加單眼派心，走廊即刻爆發尖叫！房入面嘅新娘笑到喺直播畫面拍爛張床。' },
        { speaker: 'momo', emotion: 'happy', text: '「嘩！呢位兄弟簡直係 C 位出道啦！你跳得好過 BigBang 喎！」' },
        { speaker: 'alexis', emotion: 'happy', text: '「真係好落力……我都忍唔住笑到眼淚飆出嚟。」' },
        { speaker: 'protagonist', text: '（喘晒氣……但見到大家笑成咁，呢隻汗流得值！）' }
      ],
      effects: { brotherhood: 6 },
      next: 'a2_s04b_thirsty_choice'
    },

    a2_s04_dance_steal_spotlight: {
      id: 'a2_s04_dance_steal_spotlight',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: 'C 位太搶鏡・Gordon 當場寸爆！',
      bg: 'bridal_door',
      chars: [
        { id: 'gordon', slot: 'left', emotion: 'angry' },
        { id: 'groom', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: null, text: '你企正最前排 C 位跳到爆汗派心，姊妹團尖叫連連，但新郎反而完全被你遮住喺後面……' },
        { speaker: 'gordon', emotion: 'angry', text: '「你博咩啫，又唔係你結婚！搶晒新郎鏡好型咩？」' },
        { speaker: 'groom', emotion: 'angry', text: '「（勉強笑一笑，眼神有少少無奈）……係跳得幾落力嘅。」' },
        { speaker: 'protagonist', text: '（……太過火，搶咗老友風頭添。）' }
      ],
      effects: { brotherhood: -10, groomDissatisfaction: 10 },
      affinity: { gordon: -6, groom: -6 },
      next: 'a2_s04b_thirsty_choice'
    },

    a2_s04_dance_mid: {
      id: 'a2_s04_dance_mid',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '穩陣過關・氣氛平穩',
      bg: 'bridal_door',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'happy' },
        { id: 'ahgwan', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'onnie', emotion: 'happy', text: '「唔錯唔錯，拍子都啱，算你哋五位兄弟夠合作！」' },
        { speaker: 'ahgwan', emotion: 'happy', text: '「（擦汗）好彩我喺加拿大有睇開 Kpop，勉強跟到兩步。」' }
      ],
      next: 'a2_s04b_thirsty_choice'
    },

    a2_s04_dance_lazy: {
      id: 'a2_s04_dance_lazy',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: 'hea 跳被斷正',
      bg: 'bridal_door',
      chars: [
        { id: 'jenny', slot: 'left', emotion: 'angry' },
        { id: 'groom', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: 'jenny', emotion: 'angry', text: '「喂！後排嗰位，你腳軟定唔想幫兄弟呀？當新娘睇唔到咩！」' },
        { speaker: 'groom', emotion: 'angry', text: '「（壓低聲線）{player}，一場嚟到畀啲誠意得唔得？」' },
        { speaker: 'protagonist', text: '（……尷尬到想搵窿捐，姊妹團對我個印象明顯扣分。）' }
      ],
      next: 'a2_s04b_thirsty_choice'
    },

    a2_s04b_thirsty_choice: {
      id: 'a2_s04b_thirsty_choice',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '跳完舞好口渴・問邊個攞水？',
      bg: 'bridal_door',
      chars: [],
      lines: [
        { speaker: null, text: '跳完整隻舞，你喉嚨乾到就嚟冒煙，距離第二關仲有一分鐘空檔。你想問邊個攞水？' }
      ],
      choices: [
        {
          label: '問企喺門邊嘅高冷美人 Diana 借水',
          next: (state) => (state.flags.danceEffort === 'lazy' ? 'a2_s04c_water_sister_cool' : 'a2_s04c_water_diana')
        },
        {
          label: '問捧住紙箱嘅 Alexis 攞水',
          next: (state) => (state.flags.danceEffort === 'lazy' ? 'a2_s04c_water_sister_cool' : 'a2_s04c_water_alexis')
        },
        {
          label: '問揸住兩支飲品嘅 Momo 攞水',
          next: (state) => (state.flags.danceEffort === 'lazy' ? 'a2_s04c_water_sister_cool' : 'a2_s04c_water_momo')
        },
        { label: '返去搵伴郎森攞兄弟團後備水', flags: { broCare: true }, next: 'a2_s04c_water_sam' }
      ]
    },

    a2_s04c_water_sister_cool: {
      id: 'a2_s04c_water_sister_cool',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '姊妹冷淡回應',
      bg: 'bridal_door',
      chars: [{ id: 'jenny', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: null, text: '你行埋去想同姊妹借水，對方明顯冷淡咗半拍。' },
        { speaker: 'jenny', emotion: 'cool', text: '「頭先跳舞你都冇乜點郁，點會咁快口渴呀？自己搵森攞水啦。」' },
        { speaker: 'protagonist', text: '（……原來頭先偷懶，真係全場姊妹都記住。）' }
      ],
      effects: { stamina: 2, bridesmaidImpression: -4, mood: -4 },
      next: 'a2_s05_gordon_showoff'
    },

    a2_s04c_water_diana: {
      id: 'a2_s04c_water_diana',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: 'Diana 遞出細支礦泉水',
      bg: 'bridal_door',
      chars: [{ id: 'diana', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: 'diana', emotion: 'cool', text: '「（由手袋拎出一支未開封細支水）我有多。唔使咁客氣。」' },
        { speaker: 'protagonist', text: '（……雖然語氣淡淡，但原來佢都有留意到大家攰。）' }
      ],
      effects: { stamina: 5, bridesmaidImpression: 6, heartbeat: 6, mood: 3 },
      affinity: { diana: 8 },
      next: 'a2_s05_gordon_showoff'
    },

    a2_s04c_water_alexis: {
      id: 'a2_s04c_water_alexis',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: 'Alexis 論盡遞水',
      bg: 'bridal_door',
      chars: [{ id: 'alexis', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: 'alexis', emotion: 'flustered', text: '「哦哦！我有我有——哎呀個樽蓋差啲跌落地！你快啲飲啦，唔好冷親。」' },
        { speaker: 'protagonist', text: '（雖然有啲論盡，但份心意真係好暖。）' }
      ],
      effects: { stamina: 5, bridesmaidImpression: 6, heartbeat: 6, mood: 2 },
      affinity: { alexis: 8 },
      next: 'a2_s05_gordon_showoff'
    },

    a2_s04c_water_momo: {
      id: 'a2_s04c_water_momo',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: 'Momo 嘅冰凍飲品',
      bg: 'bridal_door',
      chars: [{ id: 'momo', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「哈哈！睇你跳到塊面紅晒，呢支冰水獎勵你㗎！記得下關繼續撐住場呀！」' },
        { speaker: 'protagonist', text: '（飲落嗰啖水特別涼，個心亦唔知點解鬆咗少少。）' }
      ],
      effects: { stamina: 5, bridesmaidImpression: 6, heartbeat: 6, mood: 2 },
      affinity: { momo: 8 },
      flags: { momoChat: true },
      next: 'a2_s05_gordon_showoff'
    },

    a2_s04c_water_sam: {
      id: 'a2_s04c_water_sam',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '森嘅萬能背囊',
      bg: 'bridal_door',
      chars: [{ id: 'sam', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: 'sam', emotion: 'neutral', text: '「（默默遞出支常溫水加紙巾）有寶礦力粉，要唔要順便飲？」' },
        { speaker: 'protagonist', text: '（伴郎嘅袋簡直係多啦 A 夢。）' }
      ],
      effects: { stamina: 6, smoothness: 2, brotherhood: 4 },
      affinity: { sam: 6 },
      next: 'a2_s05_gordon_showoff'
    },

    a2_s05_gordon_showoff: {
      id: 'a2_s05_gordon_showoff',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: 'Gordon 搶鏡差啲撞跌道具',
      bg: 'bridal_door',
      chars: [
        { id: 'gordon', slot: 'left', emotion: 'smug' },
        { id: 'marcus', slot: 'center', emotion: 'cool' },
        { id: 'diana', slot: 'right', emotion: 'cool' }
      ],
      lines: [
        { speaker: null, text: '跳完舞，Gordon 仲未肯收科，突然喺 Diana 前做咗兩下單手掌上壓。' },
        { speaker: 'gordon', emotion: 'smug', text: '「點呀，表現夠唔夠好？運動細胞夠唔夠強先？」' },
        { speaker: null, text: '姊妹團一齊畀咗個極冷淡嘅反應：「Wowww。」' },
        { speaker: 'marcus', emotion: 'cool', text: '「（搖頭）尷尬嘅標準示範。兄弟，你救唔救場？」' }
      ],
      choices: [
        {
          label: '即刻拉 Gordon 返嚟：「好啦好啦留返啲力氣陣間搬嘢！」',
          effects: { bridesmaidImpression: 6, smoothness: 2, brotherhood: 3 },
          affinity: { diana: 5, gordon: 2 },
          next: 'a2_s06_game2_quiz'
        },
        {
          label: '跟住起鬨吹口哨：「兄弟團好嘢！」',
          effects: { bridesmaidImpression: -10, smoothness: -6, groomDissatisfaction: 6 },
          affinity: { diana: -8, gordon: 6 },
          next: 'a2_s06_game2_quiz'
        },
        {
          label: '跟住姊妹團畀反應：「Wowww」',
          effects: { bridesmaidImpression: -5 },
          affinity: { diana: -8, gordon: 6 },
          next: 'a2_s06_game2_quiz'
        },
        {
          label: '沉默',
          effects: { mood: -3 },
          next: 'a2_s06_game2_quiz'
        }
      ]
    },

    a2_s06_game2_quiz: {
      id: 'a2_s06_game2_quiz',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: 'Game 2・新郎問答考驗',
      bg: 'bridal_door',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'flustered' },
        { id: 'alexis', slot: 'center', emotion: 'happy' },
        { id: 'jenny', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: null, text: '第二關係快問快答！新郎好威咁一口氣答啱咗前兩題（「拍拖紀念日」同「新娘最怕嘅昆蟲」）。' },
        { speaker: 'alexis', emotion: 'happy', text: '「最後一題！新娘第一次同你去日本旅行，第一晚發現帶漏咗邊樣嘢？」' },
        { speaker: 'groom', emotion: 'flustered', text: '「（大腦當機，細聲求救）死火……我真係斷片啦！」' },
        { speaker: 'protagonist', text: '（呢一刻，我應該點幫新郎？）' }
      ],
      choices: [
        {
          label: '保持沉默，由新郎自己諗',
          effects: { smoothness: -10, groomDissatisfaction: 6 },
          next: 'a2_s07_quiz_silent'
        },
        {
          label: '厚住面皮幫新郎向姊妹團求提示',
          effects: { bridesmaidImpression: 10, smoothness: 3, brotherhood: 3, groomDissatisfaction: -5 },
          affinity: { groom: 6, alexis: 5 },
          next: 'a2_s07_quiz_beg'
        },
        {
          label: '求其大聲講個答案救場：「係風筒呀！」',
          effects: { smoothness: 2, brotherhood: 3, bridesmaidImpression: 6, mood: 2 },
          next: 'a2_s07_quiz_bluff'
        }
      ]
    },

    a2_s07_quiz_silent: {
      id: 'a2_s07_quiz_silent',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '沉默十秒・時間到！',
      bg: 'bridal_door',
      chars: [
        { id: 'marcus', slot: 'left', emotion: 'cool' },
        { id: 'jenny', slot: 'center', emotion: 'smug' },
        { id: 'momo', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '「十、九、八……時間到！」走廊空氣一度凝固。' },
        { speaker: 'marcus', emotion: 'cool', text: '「（求其大聲救場）係水壺呀！」' },
        { speaker: 'momo', emotion: 'happy', text: '「哈哈哈哈點會有人去日本帶水壺呀！」' },
        { speaker: 'jenny', emotion: 'smug', text: '「痴線，亂吹都唔好咁離譜啦，罰飲！」' },
        { speaker: null, text: '雖然答錯咗，但全場爆笑到氣氛反而鬆咗唔少。' }
      ],
      next: 'a2_s08_onnie_jenny_clash'
    },

    a2_s07_quiz_beg: {
      id: 'a2_s07_quiz_beg',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: 'Alexis 偷畀提示！',
      bg: 'bridal_door',
      chars: [
        { id: 'alexis', slot: 'left', emotion: 'flustered' },
        { id: 'groom', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'protagonist', text: '「各位姊妹，新郎緊張到失憶啦，畀個兩隻字提示救救命啦！」' },
        { speaker: 'alexis', emotion: 'flustered', text: '「（心軟細聲）……隱形。」' },
        { speaker: 'groom', emotion: 'happy', text: '「啊！係隱形眼鏡盒！！多謝兄弟、多謝姊妹！」' }
      ],
      next: 'a2_s08_onnie_jenny_clash'
    },

    a2_s07_quiz_bluff: {
      id: 'a2_s07_quiz_bluff',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '「風筒」震撼全場',
      bg: 'bridal_door',
      chars: [
        { id: 'jenny', slot: 'left', emotion: 'smug' },
        { id: 'momo', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「哈哈哈哈點會有人去日本帶風筒呀，酒店咪有囉！」' },
        { speaker: 'jenny', emotion: 'smug', text: '「痴線，亂吹都唔好咁離譜啦，罰飲！」' },
        { speaker: null, text: '雖然答錯咗，但全場爆笑到氣氛反而鬆咗唔少。' }
      ],
      next: 'a2_s08_onnie_jenny_clash'
    },

    a2_s08_onnie_jenny_clash: {
      id: 'a2_s08_onnie_jenny_clash',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: 'Onnie 同 Jenny 嘅暗湧',
      bg: 'bridal_door',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'neutral' },
        { id: 'jenny', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: null, text: '到最後講開門利是數目，兩個姊妹突然喺門口意見唔啱。' },
        { speaker: 'jenny', emotion: 'angry', text: '「佢哋頭先亂答，最少要 $8,888 先開門！Onnie 你唔好成日做老好人啦。」' },
        { speaker: 'onnie', emotion: 'neutral', text: '「（笑容僵硬）er...(細聲) Jenny，我係為流程著想。」' },
        { speaker: 'protagonist', text: '（呢個位係真係考情商……）' }
      ],
      choices: [
        {
          label: '順住 Onnie 講：「開門梗係要誠意，兄弟我哋加碼到 $3,888 好唔好？」',
          effects: { smoothness: 4, bridesmaidImpression: 8, groomDissatisfaction: 10, brotherhood: -6 },
          affinity: { onnie: 10, jenny: -6, groom: -6 },
          next: 'a2_s08b_groom_money'
        },
        {
          label: '企硬幫新郎講價：「$1,888 已經好意頭啦，大家唔好傷和氣！」',
          effects: { brotherhood: 6, groomDissatisfaction: -6, bridesmaidImpression: -10, smoothness: -4 },
          affinity: { groom: 6, onnie: -6, jenny: -6 },
          next: 'a2_s08b_bargain_cold'
        },
        {
          label: '沉默是金',
          effects: { smoothness: -8, brotherhood: 3 },
          affinity: { marcus: 10 },
          next: 'a2_s09_red_packet'
        },
        {
          label: '大叫：「開門、開門、開門！」',
          effects: { brotherhood: 3, smoothness: 2, bridesmaidImpression: -4 },
          next: 'a2_s09_red_packet'
        }
      ]
    },

    a2_s08b_groom_money: {
      id: 'a2_s08b_groom_money',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '新郎細聲黑面',
      bg: 'bridal_door',
      chars: [{ id: 'groom', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: 'groom', emotion: 'angry', text: '「（細聲）喂！啲錢係我出㗎，你唔問我一聲就幫我加碼？」' },
        { speaker: 'protagonist', text: '（……原來幫姊妹說話，新郎條氣未必順。）' }
      ],
      next: 'a2_s09_red_packet'
    },

    a2_s08b_bargain_cold: {
      id: 'a2_s08b_bargain_cold',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '姊妹嫌孤寒',
      bg: 'bridal_door',
      chars: [
        { id: 'jenny', slot: 'left', emotion: 'angry' },
        { id: 'onnie', slot: 'right', emotion: 'neutral' }
      ],
      lines: [
        { speaker: 'jenny', emotion: 'angry', text: '「講價講到咁孤寒，你哋班兄弟真係好意思講出口？」' }
      ],
      next: 'a2_s09_red_packet'
    },

    a2_s09_red_packet: {
      id: 'a2_s09_red_packet',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '開門利是・好意頭成交',
      bg: 'bridal_door',
      chars: [
        { id: 'sam', slot: 'left', emotion: 'neutral' },
        { id: 'alexis', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '無論頭先門口點講，最後兩邊都係要睇實質誠意——' },
        { speaker: 'sam', emotion: 'neutral', text: '「利是袋我早就分好，一定啱心意。」' },
        { speaker: 'alexis', emotion: 'happy', text: '「好！收到好意頭！新郎準備好讀愛的宣言未呀？」' }
      ],
      next: 'a2_s10_door_open'
    },

    a2_s10_door_open: {
      id: 'a2_s10_door_open',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '開門！新娘登場',
      bg: 'bridal_door',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'happy' },
        { id: 'bride', slot: 'center', emotion: 'happy' },
        { id: 'alexis', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '新郎一口氣讀完愛的宣言，房門終於大開！著住褂皇嘅新娘紅住眼眶望住新郎，兩個大學拍拖多年嘅人終於喺呢一刻擁抱埋一齊。' },
        { speaker: 'bride', emotion: 'happy', text: '「（笑中帶淚）你今日頭先跳舞真係好核突，但我好開心。」' },
        { speaker: 'groom', emotion: 'happy', text: '「老婆，我哋返去向長輩斟茶啦！」' },
        { speaker: 'alexis', emotion: 'happy', text: '「（同 Onnie 抱一抱）中學 6D 鐵三角第一個嫁得出喇……」' }
      ],
      effects: { mood: 2, smoothness: 2 },
      next: 'a2_s11_act2_end'
    },

    a2_s11_act2_end: {
      id: 'a2_s11_act2_end',
      act: 2,
      actTitle: '第二幕・接新娘',
      sceneTitle: '第二幕完・轉場斟茶',
      bg: 'tea_room',
      chars: [],
      lines: [
        { speaker: null, text: '接新娘大功告成！一眾兄弟姊妹浩浩蕩蕩護送新人去套房向長輩斟茶。' },
        { speaker: null, text: '【第二幕《接新娘》完成！即將進入第三幕《長輩斟茶》】' }
      ],
      next: 'a3_s01_tea_arrive'
    }
  };

  Object.assign(WG.SCENES, ACT2);
})(window.WeddingGame);
