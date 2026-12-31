window.WeddingGame = window.WeddingGame || {};
window.WeddingGame.SCENES = window.WeddingGame.SCENES || {};

(function (WG) {
  'use strict';

  /**
   * 第八幕《執拾》（12 場・收束所有角色線與最終 9 結局）
   */
  const ACT8 = {
    a8_s01_cleanup_start: {
      id: 'a8_s01_cleanup_start',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '散席後・燈光慢慢轉暗',
      bg: 'rooftop_cleanup',
      chars: [
        { id: 'sam', slot: 'left', emotion: 'neutral' },
        { id: 'ahgwan', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '【第八幕・執拾】最後一批賓客揮手離去，成個宴會廳突然靜落嚟。地上係零散嘅綵帶同未拆嘅回禮盒。' },
        { speaker: 'sam', emotion: 'neutral', text: '「仲有最後幾箱物資同新人嘅西裝袋要搬去車度。」' },
        { speaker: 'ahgwan', emotion: 'happy', text: '「真係攰到行唔郁，但好唔捨得今日就咁完。」' }
      ],
      next: 'a8_s02_missing_earrings'
    },

    a8_s02_missing_earrings: {
      id: 'a8_s02_missing_earrings',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '最後小插曲・唔見咗新娘耳環',
      bg: 'rooftop_cleanup',
      chars: [
        { id: 'alexis', slot: 'left', emotion: 'flustered' },
        { id: 'onnie', slot: 'right', emotion: 'neutral' }
      ],
      lines: [
        { speaker: 'alexis', emotion: 'flustered', text: '「大鑊……新娘換衫除低嗰對珍珠耳環好似唔見咗一隻！」' },
        { speaker: 'onnie', emotion: 'neutral', text: '「大家冷靜啲，一齊望一望台邊同化妝間。」' }
      ],
      choices: [
        {
          label: '開住電話電筒爬低逐張枱底搵',
          minStamina: 20,
          effects: { smoothness: 4, bridesmaidImpression: 8, stamina: -6 },
          affinity: { alexis: 8, onnie: 6 },
          next: 'a8_s03_final_hub'
        },
        {
          label: '叫森一齊核對所有化妝袋拉鍊格',
          effects: { smoothness: 5, brotherhood: 4 },
          affinity: { sam: 8 },
          next: 'a8_s03_final_hub'
        },
        {
          label: '可能同姊妹會有下場，保留體力，坐下好過',
          effects: { stamina: 6, smoothness: -10, bridesmaidImpression: -4 },
          next: 'a8_s03_final_hub'
        }
      ]
    },

    a8_s03_final_hub: {
      id: 'a8_s03_final_hub',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '最後十分鐘・你想陪邊個傾計？',
      bg: 'rooftop_cleanup',
      chars: [],
      lines: [
        { speaker: null, text: '耳環搵返啦！剩低最後十分鐘，大家各自收拾緊嘢。你想行去邊個隔離做今日最後一段對話？' }
      ],
      choices: [
        {
          label: '陪伴郎森留低搬埋最後一箱雜物',
          flags: { broCare: true },
          next: 'a8_s04_sam_talk'
        },
        {
          label: '去酒店門口送就嚟返加拿大嘅阿軍',
          flags: { broCare: true },
          next: 'a8_s04_ahgwan_talk'
        },
        {
          label: '走去走廊邊陪靜靜摺回禮袋嘅 Momo',
          requires: (state) => (state.flags.momoChats || 0) >= 6,
          next: 'a8_s04_momo_talk'
        },
        {
          label: '留低同成班兄弟圍埋吹水（Marcus／Gordon／新郎）',
          flags: { broCare: true },
          next: 'a8_s04_bros_circle'
        },
        {
          label: '鼓起勇氣行去問 Diana 交換聯絡方式',
          requires: (state) => Boolean(state.unlocked.heartbeat && (state.flags.heartTarget === 'diana' || state.flags.heartTarget === 'alexis') && (state.affinity.diana || 0) >= (state.affinity.alexis || 0)),
          next: 'a8_s04_false_hope_diana'
        },
        {
          label: '鼓起勇氣行去問 Alexis 交換聯絡方式',
          requires: (state) => Boolean(state.unlocked.heartbeat && (state.flags.heartTarget === 'diana' || state.flags.heartTarget === 'alexis') && (state.affinity.alexis || 0) > (state.affinity.diana || 0)),
          next: 'a8_s04_false_hope_alexis'
        }
      ]
    },

    a8_s04_false_hope_diana: {
      id: 'a8_s04_false_hope_diana',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '表白翻車・姊妹團即時拉黑！',
      bg: 'corridor',
      chars: [
        { id: 'diana', slot: 'left', emotion: 'angry' },
        { id: 'onnie', slot: 'center', emotion: 'angry' },
        { id: 'jenny', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: null, text: '你以為今日一路累積嘅「心動值」代表有機會，點知一開口問 Diana 拎聯絡方式——' },
        { speaker: 'diana', emotion: 'angry', text: '「唔使啦，今日係我朋友婚禮，唔係相親局。」' },
        { speaker: 'onnie', emotion: 'angry', text: '「兄弟，你頭先幫手原來係有企圖㗎？」' },
        { speaker: 'jenny', emotion: 'angry', text: '「嘩，臭朵到爆！成個姊妹團以後都唔好再同佢講嘢！」' }
      ],
      effects: { bridesmaidImpression: -25, mood: -15 },
      flags: { scumbagFlag: true },
      next: 'a8_s05_couple_farewell'
    },

    a8_s04_false_hope_alexis: {
      id: 'a8_s04_false_hope_alexis',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '表白翻車・姊妹團即時拉黑！',
      bg: 'corridor',
      chars: [
        { id: 'alexis', slot: 'left', emotion: 'flustered' },
        { id: 'onnie', slot: 'center', emotion: 'angry' },
        { id: 'jenny', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: null, text: '你以為今日一路累積嘅「心動值」代表有機會，點知一開口問 Alexis 拎聯絡方式——' },
        { speaker: 'alexis', emotion: 'flustered', text: '「呃……我同你其實唔熟喎，對唔住呀⋯⋯」' },
        { speaker: 'onnie', emotion: 'angry', text: '「兄弟，你頭先幫手原來係有企圖㗎？」' },
        { speaker: 'jenny', emotion: 'angry', text: '「嘩，臭朵到爆！成個姊妹團以後都唔好再同佢講嘢！」' }
      ],
      effects: { bridesmaidImpression: -25, mood: -15 },
      flags: { scumbagFlag: true },
      next: 'a8_s05_couple_farewell'
    },

    a8_s04_sam_talk: {
      id: 'a8_s04_sam_talk',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '同森嘅無聲默契',
      bg: 'rooftop_cleanup',
      chars: [{ id: 'sam', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: null, text: '你哋兩個將最後一個紙箱推上車，成場再冇人催、冇人嗌。' },
        { speaker: 'sam', emotion: 'happy', text: '「其實成日最辛苦嘅係你幫我頂住咁多突發事。……多謝你，兄弟。」' }
      ],
      effects: { smoothness: 3, brotherhood: 3, mood: 3 },
      affinity: { sam: 18 },
      next: 'a8_s05_couple_farewell'
    },

    a8_s04_ahgwan_talk: {
      id: 'a8_s04_ahgwan_talk',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '送別阿軍・異鄉約定',
      bg: 'hotel_lobby',
      chars: [{ id: 'ahgwan', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'ahgwan', emotion: 'happy', text: '「聽晚班機就飛返多倫多啦。今日有你喺度，覺得自己好似從來冇走過。」' },
        { speaker: 'ahgwan', emotion: 'happy', text: '「下次到你結婚，記住一定要預埋我！」' }
      ],
      effects: { brotherhood: 4, mood: 4 },
      affinity: { ahgwan: 18 },
      next: 'a8_s05_couple_farewell'
    },

    a8_s04_momo_talk: {
      id: 'a8_s04_momo_talk',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '散席後・同 Momo 嘅安靜時刻',
      bg: 'corridor',
      chars: [{ id: 'momo', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: null, text: '成條走廊只剩返昏黃嘅燈。Momo 唔再需要撐起全場氣氛，靜靜靠住牆邊。' },
        { speaker: 'momo', emotion: 'flustered', text: '「今日好似比我預想中開心好多……（對你抿嘴一笑）你呢？」' },
        { speaker: 'protagonist', text: '「老實講，今日最開心嘅時間，應該就係同你一齊唔使扮嘢嘅呢幾分鐘。」' },
        { speaker: 'momo', emotion: 'flustered', text: '「（輕輕笑咗一下，塊面微微紅起）……你講嘢真係越來越犯規。」' }
      ],
      effects: { heartbeat: 18, mood: 4 },
      affinity: { momo: 18 },
      next: 'a8_s05_couple_farewell'
    },

    a8_s04_bros_circle: {
      id: 'a8_s04_bros_circle',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '五個男人嘅最後吹水',
      bg: 'rooftop_cleanup',
      chars: [
        { id: 'marcus', slot: 'left', emotion: 'cool' },
        { id: 'gordon', slot: 'right', emotion: 'smug' }
      ],
      lines: [
        { speaker: 'gordon', emotion: 'smug', text: '「老實講，今日我表現最少有九十分啦。」' },
        { speaker: 'marcus', emotion: 'cool', text: '「如果你將嗰句『無女仔喺隔離呀』計入表演分，係有一百分嘅。」' },
        { speaker: null, text: '成班人又笑成一團，好似朝早 7:30 仲未開始一樣。' }
      ],
      effects: { brotherhood: 4, mood: 3 },
      affinity: { marcus: 8, gordon: 6 },
      next: 'a8_s05_couple_farewell'
    },

    a8_s05_couple_farewell: {
      id: 'a8_s05_couple_farewell',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '新人最後道別',
      bg: 'hotel_lobby',
      chars: [],
      lines: [
        { speaker: null, text: '送埋所有物資上車，新郎同新娘拖住手行到你面前，講咗今日最後一句說話——' }
      ],
      next: (state) => ((state.hidden.groomDissatisfaction >= 55 || state.stats.smoothness <= 35) ? 'a8_s06_farewell_tense' : 'a8_s06_farewell_warm')
    },

    a8_s06_farewell_warm: {
      id: 'a8_s06_farewell_warm',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '最真誠嘅「多謝兄弟」',
      bg: 'hotel_lobby',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'happy' },
        { id: 'bride', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'groom', emotion: 'happy', text: '「{player}，今日真係辛苦晒你！改日等我哋蜜月返嚟，請你食餐好嘅！」' },
        { speaker: 'bride', emotion: 'happy', text: '「多謝你今日幫咗我哋咁多忙呀！」' }
      ],
      next: 'a8_s07_midnight_walk'
    },

    a8_s06_farewell_tense: {
      id: 'a8_s06_farewell_tense',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '有點尷尬嘅散場',
      bg: 'hotel_lobby',
      chars: [{ id: 'groom', slot: 'center', emotion: 'neutral' }],
      lines: [
        { speaker: 'groom', emotion: 'neutral', text: '「……辛苦晒，今日發生好多嘢，我同老婆上去休息先啦。」' },
        { speaker: 'protagonist', text: '（……夜風吹埋嚟，突然覺得今日嘅尾聲有少少複雜。）' }
      ],
      next: 'a8_s07_midnight_walk'
    },

    a8_s07_midnight_walk: {
      id: 'a8_s07_midnight_walk',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '凌晨酒店門外',
      bg: 'rooftop_cleanup',
      chars: [],
      lines: [
        { speaker: null, text: '你鬆開條戴咗成日嘅煲呔，望住維港對面仲未熄晒嘅燈光。' },
        { speaker: null, text: '由前一晚較鬧鐘開始，每一個決定、笑聲、失誤同心動，都終於匯聚成屬於你嘅結局。' }
      ],
      next: 'a8_s08_ending_trigger'
    },

    a8_s08_ending_trigger: {
      id: 'a8_s08_ending_trigger',
      act: 8,
      actTitle: '第八幕・執拾',
      sceneTitle: '今日嘅婚禮，正式落幕',
      bg: 'rooftop_cleanup',
      chars: [],
      lines: [
        { speaker: null, text: '【正在結算你的專屬結局……】' }
      ],
      triggerEnding: true
    }
  };

  Object.assign(WG.SCENES, ACT8);
})(window.WeddingGame);
