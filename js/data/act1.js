window.WeddingGame = window.WeddingGame || {};
window.WeddingGame.SCENES = window.WeddingGame.SCENES || {};

(function (WG) {
  'use strict';

  /**
   * 第一幕《兄弟團集合》（完整 16 場，含互斥分支與記憶考驗）
   * - 前一晚訊息明確寫明：明早 7:30 酒店大門集合，兄弟房係 712 號房
   * - 鬧鐘 4 分支決定起始體力（5:45→70 / 6:00→80 / 6:15→90 / 6:30→100）
   * - 酒店 Lobby 員工考問房號（4 選 1：712）
   * - 6:15 巴士飛站遲到；6:30 遲到兼漏煲呔（新郎有後備煲呔，3 選 1 各自扣不同數值）
   */
  const ACT1 = {
    a1_s01_night_msg: {
      id: 'a1_s01_night_msg',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '前一晚・鬧鐘抉擇',
      bg: 'bedroom_night',
      chars: [],
      lines: [
        { speaker: null, text: '【前一晚 23:15・屋企睡房】' },
        { speaker: null, text: '臨瞓前，電話「叮」一聲響——兄弟團 WhatsApp 群組跳出新郎嘅最後提醒。' },
        { speaker: 'groom', emotion: 'happy', text: '「各位兄弟！聽日 7:30 酒店大門集合，唔好遲到啊！兄弟房係 712 號房，下午外拍去西九文化區，早啲瞓，聽朝見！」' },
        { speaker: 'marcus', emotion: 'cool', text: '「收到。友情提示：邊個遲到，聽日負責幫 Gordon 頂酒。」' },
        { speaker: 'gordon', emotion: 'smug', text: '「頂咩酒⋯⋯」' },
        { speaker: 'protagonist', text: '（睇一睇 Google Maps……由屋企搭車去酒店，預計車程 35 分鐘。咁我應該較幾點鬧鐘好呢？）' }
      ],
      choices: [
        {
          label: '5:45 鬧鐘（預計 6:30 出發・早到穩陣）',
          setStamina: 75,
          flags: { arrival: 'early', alarm: '5:45' },
          effects: { mood: 2 },
          next: 'a1_s02_lobby_check'
        },
        {
          label: '6:00 鬧鐘（預計 6:45 出發・時間啱啱好）',
          setStamina: 80,
          flags: { arrival: 'ontime', alarm: '6:00' },
          effects: { mood: 3 },
          next: 'a1_s02_lobby_check'
        },
        {
          label: '6:15 鬧鐘（預計 7:00 出發・博一博唔塞車）',
          setStamina: 85,
          flags: { arrival: 'bus_skip', alarm: '6:15' },
          next: 'a1_s02_lobby_check'
        },
        {
          label: '6:30 鬧鐘（預計 7:00 趕出門・瞓盡佢！）',
          setStamina: 100,
          flags: { arrival: 'forgot_bowtie', alarm: '6:30' },
          next: 'a1_s02_lobby_check'
        }
      ]
    },

    a1_s02_lobby_check: {
      id: 'a1_s02_lobby_check',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '酒店 Lobby・拍卡上房',
      bg: 'hotel_lobby',
      chars: [],
      lines: [
        { speaker: null, text: '【第二朝・酒店大堂 Lobby】' },
        { speaker: null, text: '終於去到酒店！𨋢口要拍房卡先上到去，大堂職員望住你套西裝，禮貌咁微笑問你：' },
        { speaker: null, text: '「先生早晨！請問你係去邊間房幫手做兄弟團呀？我幫你登記同拍卡上樓。」' },
        { speaker: 'protagonist', text: '（唔係嘛……昨晚新郎喺群組講過係幾多號房嚟嘅？）' }
      ],
      choices: [
        {
          label: '「唔該，712 號房！」',
          flags: { lobbyCorrect: true },
          effects: { mood: 2 },
          next: 'a1_s02_lobby_right'
        },
        {
          label: '「應該係……721 號房？」',
          flags: { lobbyCorrect: false },
          effects: { bridesmaidImpression: -5, stamina: -5, mood: -8 },
          next: 'a1_s02_lobby_wrong'
        },
        {
          label: '「係咪 718 號房呀？」',
          flags: { lobbyCorrect: false },
          effects: { bridesmaidImpression: -5, stamina: -5, mood: -8 },
          next: 'a1_s02_lobby_wrong'
        },
        {
          label: '「812 號房，多謝！」',
          flags: { lobbyCorrect: false },
          effects: { bridesmaidImpression: -5, stamina: -5, mood: -8 },
          next: 'a1_s02_lobby_wrong'
        }
      ]
    },

    a1_s02_lobby_right: {
      id: 'a1_s02_lobby_right',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '順利拍卡上樓',
      bg: 'hotel_lobby',
      chars: [],
      lines: [
        { speaker: null, text: '職員即刻點頭：「啱呀，712 號房！呢邊請，祝你哋今日玩得開心。」' },
        { speaker: 'protagonist', text: '（好彩有記實！慳返啲時間又唔使呆等，順順利利上到房。）' }
      ],
      next: (state) => {
        const arr = state.flags.arrival;
        if (arr === 'early') return 'a1_s03_early';
        if (arr === 'ontime') return 'a1_s04_ontime';
        if (arr === 'bus_skip') return 'a1_s05_bus_skip';
        return 'a1_s06_forgot_bowtie';
      }
    },

    a1_s02_lobby_wrong: {
      id: 'a1_s02_lobby_wrong',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '記錯房號・尷尬呆等',
      bg: 'hotel_lobby',
      chars: [{ id: 'onnie', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: null, text: '職員皺一皺眉查完系統：「唔好意思呀先生，呢間房唔係今日婚禮嘅兄弟房喎……不如你再搵朋友確認下？」' },
        { speaker: null, text: '你喺 Lobby 企咗成十分鐘，兄弟團全部唔聽電話，最後焗住打畀新娘伴娘 Onnie 落嚟救你。' },
        { speaker: 'onnie', emotion: 'angry', text: '「係 712 號房呀……朝早已經夠忙啦，兄弟們可唔可以記好少少基本資料呀？」' },
        { speaker: 'protagonist', text: '（真係勁唔好意思……體力同印象分雙雙跌咗一截。）' }
      ],
      next: (state) => {
        const arr = state.flags.arrival;
        if (arr === 'early') return 'a1_s03_early';
        if (arr === 'ontime') return 'a1_s04_ontime';
        if (arr === 'bus_skip') return 'a1_s05_bus_skip';
        return 'a1_s06_forgot_bowtie';
      }
    },

    // 互斥分支 1：早到（5:45 鬧鐘）
    a1_s03_early: {
      id: 'a1_s03_early',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '早到・遇見森與阿軍',
      bg: 'room_712',
      chars: [
        { id: 'sam', slot: 'left', emotion: 'neutral' },
        { id: 'ahgwan', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '【6:55・712 號房】你竟然係全場最早到嘅其中一個！' },
        { speaker: 'sam', emotion: 'neutral', text: '「咦，咁早呀。我啱啱點完啲花車絲帶同對講機，枱面有熱水自己斟啦。」' },
        { speaker: 'ahgwan', emotion: 'happy', text: '「{player}！好耐冇見！我由加拿大帶咗啲手信返嚟，遲啲派畀大家！」' },
        { speaker: 'groom', emotion: 'happy', text: '「（遠處嗌）正呀！！係咪仲差 Gordon？」' }
      ],
      choices: [
        {
          label: '幫森一齊點齊物資清單',
          effects: { smoothness: 3, brotherhood: 4, stamina: -5, groomDissatisfaction: -5 },
          affinity: { sam: 10 },
          flags: { broCare: true },
          next: 'a1_s04b_mcdonalds'
        },
        {
          label: '同阿軍傾計敘舊，問佢返香港習唔習慣',
          effects: { brotherhood: 4, mood: 3, groomDissatisfaction: -3 },
          affinity: { ahgwan: 10 },
          flags: { chattedAhgwanEarly: true, broCare: true },
          next: 'a1_s04b_mcdonalds'
        }
      ]
    },

    // 互斥分支 2：準時（6:00 鬧鐘）
    a1_s04_ontime: {
      id: 'a1_s04_ontime',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '準時・同 Marcus 搭𨋢',
      bg: 'room_712',
      chars: [{ id: 'marcus', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: null, text: '【7:20・712 號房門口】時間啱啱好，仲喺𨋢口撞見高高瘦瘦嘅 Marcus。' },
        { speaker: 'marcus', emotion: 'cool', text: '「準時，係成年人最後嘅尊嚴。入面位 Gordon 已經照咗二十分鐘鏡，我覺得佢仲緊張過新郎。」' },
        { speaker: 'marcus', emotion: 'smug', text: '「記住今日嘅生存法則：少啲惹 Jenny，多啲幫森執手尾，新郎就唔會發癲。」' },
        { speaker: 'protagonist', text: '（聽完 Marcus 一輪金句分析，突然覺得自己今日好似多咗個軍師。）' }
      ],
      effects: { smoothness: 2, brotherhood: 4 },
      affinity: { marcus: 8 },
      next: 'a1_s04b_mcdonalds'
    },

    // 早到／準時專屬後續：麥當勞早餐
    a1_s04b_mcdonalds: {
      id: 'a1_s04b_mcdonalds',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '麥當勞早餐・幫唔幫手拎去姊妹房？',
      bg: 'room_712',
      chars: [{ id: 'sam', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: null, text: '距離齊人出發仲有少少時間，外賣員啱啱送上嚟兩大袋熱辣辣嘅麥當勞早餐，森接過之後望住大家：' },
        { speaker: 'sam', emotion: 'neutral', text: '「我順便買咗兄弟同姊妹團嘅麥當勞早餐，不過我手頭仲要點對花襟，邊個幫手拎一袋落去畀姊妹？」' }
      ],
      choices: [
        {
          label: '自動請纓幫森拎早餐落去畀姊妹',
          effects: { bridesmaidImpression: 8, stamina: -4, smoothness: 2 },
          affinity: { sam: 6, onnie: 5, momo: 5 },
          flags: { sisterHelp: true },
          next: 'a1_s04c_mcd_sisters'
        },
        {
          label: '自己先食個豬柳蛋漢堡回氣',
          effects: { stamina: 8, mood: 2 },
          next: 'a1_s04c_mcd_eat'
        }
      ]
    },

    a1_s04c_mcd_sisters: {
      id: 'a1_s04c_mcd_sisters',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '送早餐去姊妹房',
      bg: 'corridor',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'happy' },
        { id: 'momo', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「哇！有熱辣辣麥當勞呀！多謝兄弟！」' }
      ],
      next: 'a1_s07_room712_intro'
    },

    a1_s04c_mcd_eat: {
      id: 'a1_s04c_mcd_eat',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '食飽先開工',
      bg: 'room_712',
      chars: [{ id: 'sam', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: 'protagonist', text: '（食完個熱辣辣豬柳蛋漢堡，個人即刻有返電！）' }
      ],
      next: 'a1_s07_room712_intro'
    },

    // 互斥分支 3：巴士飛站遲到（6:15 鬧鐘）
    a1_s05_bus_skip: {
      id: 'a1_s05_bus_skip',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '巴士飛站・遲到到達',
      bg: 'room_712',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'angry' },
        { id: 'gordon', slot: 'center', emotion: 'smug' },
        { id: 'ahgwan', slot: 'right', emotion: 'neutral' }
      ],
      lines: [
        { speaker: null, text: '【7:58・712 號房】6:15 起身時間本身已經掹掹緊，點知喺巴士站仲遇到巴士飛站！' },
        { speaker: null, text: '你氣喘喘咁推開門，成間房靜咗一秒。' },
        { speaker: 'groom', emotion: 'angry', text: '「{player}，話咗 7:30 集合㗎嘛……而家差唔多八點啦，我哋陣間仲要影相㗎！」' },
        { speaker: 'gordon', emotion: 'smug', text: '「嘩，你遲過我喎，咁都算奇蹟。」' },
        { speaker: 'ahgwan', emotion: 'neutral', text: '「算啦算啦，人都到齊就快啲出發，唔好阻住流程。」' },
        { speaker: 'protagonist', text: '（兄弟同新郎明顯有啲微言……婚禮順利度同心情都跌咗一截。）' }
      ],
      effects: { smoothness: -16, groomDissatisfaction: 12, mood: -12, brotherhood: -6 },
      next: 'a1_s07_room712_intro'
    },

    // 互斥分支 4：遲到＋漏帶煲呔（6:30 鬧鐘，用戶原創 3 選 1）
    a1_s06_forgot_bowtie: {
      id: 'a1_s06_forgot_bowtie',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '遲到兼漏帶煲呔！',
      bg: 'room_712',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'angry' },
        { id: 'marcus', slot: 'right', emotion: 'cool' }
      ],
      lines: [
        { speaker: null, text: '【8:02・712 號房】6:30 鬧鐘一響你已經狂衝出門，結果去到酒店先摸到個領口空空如也——你漏帶咗兄弟煲呔！' },
        { speaker: 'groom', emotion: 'angry', text: '「你遲到就算啦，點解連條兄弟煲呔都漏咗喺屋企？！一陣影大合照你打算點呀？」' },
        { speaker: 'marcus', emotion: 'cool', text: '「經典。遲到係技術失誤，漏煲呔係態度問題。你想點處理？」' }
      ],
      effects: { smoothness: -16, groomDissatisfaction: 10 },
      choices: [
        {
          label: '搭的士即刻返屋企拎煲呔',
          effects: { brotherhood: -14, bridesmaidImpression: -10, stamina: -5, mood: -6 },
          flags: { tookTaxiHome: true },
          next: 'a1_s06_bowtie_resolve'
        },
        {
          label: '先唔戴煲呔完成朝早行程，午膳再決定',
          effects: { groomDissatisfaction: 20, mood: -8, bridesmaidImpression: -20 },
          flags: { bowtieChoice: 'wait_lunch' },
          next: 'a1_s06_bowtie_resolve'
        },
        {
          label: '提議「不如所有兄弟一齊唔戴煲呔」',
          effects: { groomDissatisfaction: 25, brotherhood: -21 },
          flags: { bowtieChoice: 'nobody_wears' },
          next: 'a1_s06_bowtie_resolve'
        }
      ]
    },

    a1_s06_bowtie_resolve: {
      id: 'a1_s06_bowtie_resolve',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '後備煲呔救命',
      bg: 'room_712',
      chars: [{ id: 'groom', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: null, text: '正當氣氛僵到冰點嗰陣，新郎突然拍一拍自己個背囊，摷咗一陣——拎咗條一模一樣嘅後備煲呔出嚟。' },
        { speaker: 'groom', emotion: 'angry', text: '「算我唔話你……我袋入面其實有條後備。快啲戴返好啦，今日咪再咁甩轆！」' },
        { speaker: 'protagonist', text: '（好彩有後備煲呔，但啱啱個處理決定……明顯已經有啲出事。）' }
      ],
      next: 'a1_s07_room712_intro'
    },

    a1_s07_room712_intro: {
      id: 'a1_s07_room712_intro',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '712 號房・五個男人嘅清晨',
      bg: 'room_712',
      chars: [
        { id: 'gordon', slot: 'left', emotion: 'smug' },
        { id: 'sam', slot: 'center', emotion: 'neutral' },
        { id: 'marcus', slot: 'right', emotion: 'cool' }
      ],
      lines: [
        { speaker: null, text: '成班中學波友終於齊人喺 712 號房。雖然各自變化好大，但一埋位嗰份吵鬧感覺同十幾年前一模一樣。' },
        { speaker: 'gordon', emotion: 'smug', text: '「喂，聽講新娘個姊妹團有個 Model 級高冷美人叫 Diana 喎！我拍拖咁多年都要見識下世面先！」' },
        { speaker: 'marcus', emotion: 'cool', text: '「你收皮啦。你有女朋友喇！Abbie 如果聽到呢句，你下星期踢波應該要坐輪椅嚟。同埋我見人哋 Diana 連其他姊妹都未必理。」' },
        { speaker: 'sam', emotion: 'neutral', text: '「（默默燙緊衫）我執好晒五對花襟同開門利是袋啦……有邊個幫手搬個紙箱落樓下花車？」' }
      ],
      next: 'a1_s08_gordon_vs_sam'
    },

    a1_s08_gordon_vs_sam: {
      id: 'a1_s08_gordon_vs_sam',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: 'Gordon 推卸搬物資',
      bg: 'room_712',
      chars: [
        { id: 'gordon', slot: 'left', emotion: 'angry' },
        { id: 'sam', slot: 'right', emotion: 'neutral' }
      ],
      lines: [
        { speaker: 'gordon', emotion: 'angry', text: '「搬重嘢流晒汗點見姊妹呀？一箱你搞掂啦。」' },
        { speaker: 'sam', emotion: 'neutral', text: '「……哦，好呀，我一個人應該都得。」' },
        { speaker: 'protagonist', text: '（睇住森一個人準備托一大箱嘢，我應該點做？）' }
      ],
      choices: [
        {
          label: '即刻行埋去：「森，我同你一齊搬！」',
          effects: { stamina: -14, brotherhood: 6, smoothness: 3, mood: 2 },
          affinity: { sam: 12, gordon: -3 },
          flags: { helpedSamCarry: true, broCare: true },
          next: 'a1_s08b_carry_sam'
        },
        {
          label: '用 Marcus 式話術氹 Gordon：「啲姊妹最鍾意大隻搬重嘢嘅男人喎。」',
          effects: { smoothness: 3, brotherhood: 3, mood: 2 },
          affinity: { marcus: -5, gordon: 5, sam: 6 },
          next: 'a1_s08b_carry_gordon'
        },
        {
          label: '扮睇手機置身事外，慳返啲體力',
          effects: { brotherhood: -11, smoothness: -8, groomDissatisfaction: 6 },
          affinity: { sam: -10, ahgwan: -5 },
          next: 'a1_s08b_carry_skip'
        }
      ]
    },

    a1_s08b_carry_sam: {
      id: 'a1_s08b_carry_sam',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '拍住上搬紙箱',
      bg: 'room_712',
      chars: [{ id: 'sam', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'sam', emotion: 'happy', text: '「唔該晒你！兩個人搬快好多。」' }
      ],
      next: 'a1_s09_corridor_choice'
    },

    a1_s08b_carry_gordon: {
      id: 'a1_s08b_carry_gordon',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: 'Gordon 即刻上鉤',
      bg: 'room_712',
      chars: [
        { id: 'gordon', slot: 'left', emotion: 'smug' },
        { id: 'sam', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'gordon', emotion: 'smug', text: '「係咩？咁又係，等我露兩手先！」' }
      ],
      next: 'a1_s09_corridor_choice'
    },

    a1_s08b_carry_skip: {
      id: 'a1_s08b_carry_skip',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '氣氛有少少尷尬',
      bg: 'room_712',
      chars: [{ id: 'sam', slot: 'center', emotion: 'sad' }],
      lines: [
        { speaker: 'protagonist', text: '（森自己一個默默托起個大紙箱行出門口，氣氛有少少尷尬。）' }
      ],
      next: 'a1_s09_corridor_choice'
    },

    a1_s09_corridor_choice: {
      id: 'a1_s09_corridor_choice',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '走廊・初遇姊妹團',
      bg: 'corridor',
      chars: [],
      lines: [
        { speaker: null, text: '落樓下前仲有十分鐘空檔。你行出走廊透下氣，順便睇下姊妹團嗰邊準備成點。' },
        { speaker: null, text: '遠處見到三個唔同方向都有動靜——你只夠時間行去一個位：' }
      ],
      choices: [
        {
          label: '行去左邊：高冷美人 Diana 獨自喺𨋢口睇住一堆重袋',
          next: 'a1_s10_meet_diana'
        },
        {
          label: '行去中間：Alexis 好似跌晒一地花瓣',
          next: 'a1_s11_meet_alexis_onnie'
        },
        {
          label: '行去右邊：氣氛擔當 Momo 自己一個企喺窗邊發呆',
          next: 'a1_s12_meet_momo'
        }
      ]
    },

    // 互斥分支 A：Diana 初遇
    a1_s10_meet_diana: {
      id: 'a1_s10_meet_diana',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '走廊初遇・Diana',
      bg: 'corridor',
      chars: [{ id: 'diana', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: null, text: '真人果然有幾分 Model 氣場。Diana 一身鼠尾草綠色姊妹裙，面無表情咁企喺兩袋道具隔離。' },
        { speaker: 'diana', emotion: 'cool', text: '「唔該，如果你係兄弟團，呢兩袋花球要攞去新娘房。」' }
      ],
      choices: [
        {
          label: '正正經經幫手拎：「冇問題，我即刻幫你送過去。」',
          effects: { bridesmaidImpression: 10, smoothness: 3, stamina: -5, heartbeat: 5 },
          affinity: { diana: 8 },
          flags: { sisterHelp: true },
          next: 'a1_s13_groom_check'
        },
        {
          label: '忍唔住撩佢兩句：「我係兄弟團之{player}，而家即刻幫靚靚姊妹送花先！」',
          effects: { bridesmaidImpression: -15, mood: 5 },
          affinity: { diana: -12 },
          flags: { dianaFlirtStrike: true },
          next: 'a1_s10_diana_cold'
        }
      ]
    },

    a1_s10_diana_cold: {
      id: 'a1_s10_diana_cold',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '食咗一記高冷白眼',
      bg: 'corridor',
      chars: [{ id: 'diana', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: 'diana', emotion: 'cool', text: '「唔該兄弟團之{player}。」' },
        { speaker: 'protagonist', text: '（……好 cool 呀。但起碼有交流呀）' }
      ],
      next: 'a1_s13_groom_check'
    },

    // 互斥分支 B：Alexis / Onnie / Jenny 初遇
    a1_s11_meet_alexis_onnie: {
      id: 'a1_s11_meet_alexis_onnie',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '走廊初遇・Alexis、Onnie 與 Jenny',
      bg: 'corridor',
      chars: [
        { id: 'alexis', slot: 'left', emotion: 'flustered' },
        { id: 'onnie', slot: 'center', emotion: 'neutral' },
        { id: 'jenny', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: 'alexis', emotion: 'flustered', text: '「死火啦！我個袋穿咗，啲花瓣跌晒落地⋯⋯」' },
        { speaker: 'jenny', emotion: 'angry', text: '「頂，叫咗你唔好咁論盡㗎啦！Onnie 你睇緊咩流程啫，連個袋都唔檢查？」' },
        { speaker: 'onnie', emotion: 'neutral', text: '「（強忍微笑）唔緊要啦 Jenny，而家執返咪得囉。Alexis 唔好緊張。」' },
        { speaker: 'protagonist', text: '（呢兩個姊妹表面笑住，實質火藥味濃到爆炸⋯⋯）' }
      ],
      choices: [
        {
          label: '踎低默默幫 Alexis 執返花瓣，唔好理兩個鬧交',
          effects: { bridesmaidImpression: 10, smoothness: 3, stamina: -5, mood: 2, heartbeat: 5 },
          affinity: { alexis: 12, onnie: 8 },
          flags: { sisterHelp: true },
          next: 'a1_s13_groom_check'
        },
        {
          label: '講句爛笑話打圓場：「當提早綵排撒花囉！」',
          effects: { bridesmaidImpression: -5, mood: 2 },
          affinity: { jenny: 4, onnie: -5 },
          next: 'a1_s13_groom_check'
        }
      ]
    },

    // 互斥分支 C：Momo 初遇（反差感伏筆）
    a1_s12_meet_momo: {
      id: 'a1_s12_meet_momo',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '走廊初遇・Momo 嘅反差',
      bg: 'corridor',
      chars: [{ id: 'momo', slot: 'center', emotion: 'sad' }],
      flags: { momoChat: true, sisterHelp: true },
      lines: [
        { speaker: null, text: '窗邊企住個細細粒嘅女仔，望住手機屏幕靜靜地發呆，眼神有少少疲倦同惹人憐憫。' },
        { speaker: null, text: '一聽到你腳步聲，佢竟然喺半秒內切換成超燦爛笑容：' },
        { speaker: 'momo', emotion: 'happy', text: '「哈囉哈囉！你係兄弟團呀嘛？我係 Momo！陣間接新娘記得大聲啲喎，我負責睇氣氛㗎——喂呢兩袋紙巾可唔可以順便幫我拎？」' },
        { speaker: 'protagonist', text: '（呢位姊妹能量真係超高）' }
      ],
      choices: [
        {
          label: '輕聲回覆：「OK！等我幫你啦！」',
          effects: { bridesmaidImpression: 5, mood: 3, heartbeat: 3 },
          affinity: { momo: 5 },
          flags: { momoQuietNoticed: true },
          next: 'a1_s12b_momo_reply'
        },
        {
          label: '配合佢講笑：「收到！Momo 小姐講乜都照做！」',
          effects: { bridesmaidImpression: 6, heartbeat: 10 },
          affinity: { momo: 10 },
          next: 'a1_s12b_momo_reply'
        },
        {
          label: '開心地回覆：「好在有氣氛擔當，陣間靠你喇！」',
          effects: { bridesmaidImpression: 5, mood: 2, heartbeat: 5 },
          affinity: { momo: 5 },
          flags: { momoQuietNoticed: true },
          next: 'a1_s12b_momo_reply'
        }
      ]
    },

    a1_s12b_momo_reply: {
      id: 'a1_s12b_momo_reply',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: 'Momo 燦爛一笑',
      bg: 'corridor',
      chars: [{ id: 'momo', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「哈哈，多謝你呀！咁陣間接新娘門口見啦！」' }
      ],
      next: 'a1_s13_groom_check'
    },

    // 條件檢定場：新郎對主角態度
    a1_s13_groom_check: {
      id: 'a1_s13_groom_check',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '出發前・新郎私下對話',
      bg: 'room_712',
      chars: [{ id: 'groom', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: null, text: '返到 712 號房，準備落去接新娘之前，新郎行埋嚟叫住你。' }
      ],
      next: (state) => (state.hidden.groomDissatisfaction >= 20 ? 'a1_s13_groom_cold' : 'a1_s13_groom_warm')
    },

    a1_s13_groom_warm: {
      id: 'a1_s13_groom_warm',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '波友之間嘅真心話',
      bg: 'room_712',
      chars: [{ id: 'groom', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'protagonist', text: '「唔係仲緊張嘛？」' },
        { speaker: 'groom', emotion: 'flustered', text: '「哈哈⋯」' },
        { speaker: 'protagonist', text: '「今日你最緊要係娶到老婆先！唔好諗咁多啦！」' },
        { speaker: 'groom', emotion: 'happy', text: '「哈哈，咁今日就靠晒你哋班中學死黨啦！」' }
      ],
      effects: { brotherhood: 3, mood: 3, groomDissatisfaction: -5 },
      affinity: { groom: 8 },
      next: 'a1_s14_ahgwan_tip'
    },

    a1_s13_groom_cold: {
      id: 'a1_s13_groom_cold',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '新郎臉色唔太好',
      bg: 'room_712',
      chars: [{ id: 'groom', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: 'groom', emotion: 'angry', text: '「{player}，一陣接新娘同斟茶，你醒神啲，唔好再出錯啦。」' },
        { speaker: 'protagonist', text: '（……語氣真係凍咗唔少，之後嘅行程一定要補救返。）' }
      ],
      effects: { mood: -9 },
      next: 'a1_s14_ahgwan_tip'
    },

    a1_s14_ahgwan_tip: {
      id: 'a1_s14_ahgwan_tip',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '阿軍嘅細心觀察',
      bg: 'room_712',
      chars: [{ id: 'ahgwan', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: 'ahgwan', emotion: 'neutral', text: '「{player}，我頭先落去拎咖啡嗰陣留意到——伴娘 Onnie 同 Jenny 講嘢句句有骨，陣間接新娘記得小心睇風向。」' },
        { speaker: 'ahgwan', emotion: 'happy', text: '「同埋唔好畀 Gordon 搶晒鏡做啲尷尬嘢，陣間靠你同 Marcus 壓住場！」' }
      ],
      affinity: { ahgwan: 4 },
      next: 'a1_s15_gear_check'
    },

    a1_s15_gear_check: {
      id: 'a1_s15_gear_check',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '出發前最後點齊裝備',
      bg: 'room_712',
      chars: [
        { id: 'sam', slot: 'left', emotion: 'neutral' },
        { id: 'marcus', slot: 'right', emotion: 'cool' }
      ],
      lines: [
        { speaker: 'sam', emotion: 'neutral', text: '「開門利是、花襟、手花、飲用水……全部點齊晒！」' },
        { speaker: 'marcus', emotion: 'cool', text: '「各位，第一幕熱身完畢。跟住落嚟就係今日第一個大 Boss——接新娘。」' }
      ],
      next: 'a1_s16_act1_end'
    },

    a1_s16_act1_end: {
      id: 'a1_s16_act1_end',
      act: 1,
      actTitle: '第一幕・兄弟團集合',
      sceneTitle: '第一幕完・殺去新娘房！',
      bg: 'bridal_door',
      chars: [
        { id: 'groom', slot: 'center', emotion: 'happy' },
        { id: 'gordon', slot: 'left', emotion: 'smug' },
        { id: 'ahgwan', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '五個西裝骨骨嘅男人浩浩蕩蕩出發去新娘房。門後已經傳來姊妹團嘅笑聲同尖叫聲……' },
        { speaker: null, text: '【第一幕《兄弟團集合》完成！即將進入第二幕《接新娘》】' }
      ],
      next: 'a2_s01_brother_talk'
    }
  };

  Object.assign(WG.SCENES, ACT1);
})(window.WeddingGame);
