window.WeddingGame = window.WeddingGame || {};
window.WeddingGame.SCENES = window.WeddingGame.SCENES || {};

(function (WG) {
  'use strict';

  /**
   * 第五幕《外拍・西九文化區》（14 場）
   * - 西九海濱大風危機（可加姊妹團印象）
   * - 3 條互斥外拍分組：Diana（禮貌幫手 vs 臭朵陷阱）／Momo（海邊沉默心事・解鎖心動值）／兄弟搞鬼大合照
   * - Gordon 趁空檔撩女被女友打嚟、Jenny 高踭鞋鬧爆
   */
  const ACT5 = {
    a5_s01_wk_arrive: {
      id: 'a5_s01_wk_arrive',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '西九文化區・海濱草地',
      bg: 'west_kowloon',
      chars: [
        { id: 'bride', slot: 'left', emotion: 'happy' },
        { id: 'groom', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '【第五幕・外拍・西九文化區】維港海景超靚，但海風亦大到幾乎可以將人吹起。' },
        { speaker: 'bride', emotion: 'happy', text: '「嘩，啲風吹到我啲頭髮變咗獅子頭咁呀！」' },
        { speaker: 'groom', emotion: 'happy', text: '「唔緊要，攝影師話咁樣先有電影感！」' }
      ],
      next: 'a5_s02_wind_crisis'
    },

    a5_s02_wind_crisis: {
      id: 'a5_s02_wind_crisis',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '大風突襲・頭紗飛走危機！',
      bg: 'west_kowloon',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'flustered' },
        { id: 'alexis', slot: 'right', emotion: 'flustered' }
      ],
      lines: [
        { speaker: null, text: '一陣超強陣風吹過，新娘條長頭紗同攝影師塊反光板同時飛起，差啲撲向海邊欄杆！' },
        { speaker: 'onnie', emotion: 'flustered', text: '「哎呀快啲幫手擋住啲風呀！啲頭髮全部遮晒新娘塊面啦！」' }
      ],
      choices: [
        {
          label: '即刻企去上風位用西裝褸幫姊妹團同新娘擋風',
          effects: { bridesmaidImpression: 12, smoothness: -4, brotherhood: -6, stamina: -14, mood: 2 },
          affinity: { onnie: 8, diana: 6, bride: 6 },
          flags: { wkWindWall: true },
          next: 'a5_s02b_wind_coat_backfire'
        },
        {
          label: '衝去救攝影師塊反光板，順便幫森壓住道具箱',
          effects: { smoothness: 5, brotherhood: 3, stamina: -14 },
          affinity: { sam: 10 },
          flags: { wkWindWall: true },
          next: 'a5_s03_group_hub'
        },
        {
          label: '舉手機影低大家頭髮亂飛嘅黑圖笑到肚痛',
          effects: { bridesmaidImpression: -10, smoothness: -10, mood: 5, groomDissatisfaction: 8 },
          affinity: { jenny: -6, onnie: -8 },
          next: 'a5_s03_group_hub'
        }
      ]
    },

    a5_s02b_wind_coat_backfire: {
      id: 'a5_s02b_wind_coat_backfire',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '唔齊裝・吹到凍晒',
      bg: 'west_kowloon',
      chars: [{ id: 'gordon', slot: 'center', emotion: 'smug' }],
      lines: [
        { speaker: 'gordon', emotion: 'smug', text: '「嘩，除晒褸影合照得你一個唔齊裝，凍唔凍呀？」' },
        { speaker: 'protagonist', text: '（……好心擋風反而搞到自己唔齊裝兼吹到凍晒。）' }
      ],
      next: 'a5_s03_group_hub'
    },

    a5_s03_group_hub: {
      id: 'a5_s03_group_hub',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '外拍空檔・揀邊組跟住',
      bg: 'west_kowloon',
      chars: [],
      lines: [
        { speaker: null, text: '攝影師幫新人影緊單人照，其他兄弟姊妹有十分鐘自由活動時間。你想行去邊一邊？' }
      ],
      choices: [
        {
          label: '去睇下被風吹到披肩亂飛嘅高冷美人 Diana',
          next: 'a5_s04_diana_route'
        },
        {
          label: '行去海邊欄杆搵獨自沉默嘅 Momo',
          next: 'a5_s04_momo_route'
        },
        {
          label: '同兄弟團（阿軍／Marcus）研究搞鬼大合照 Pose',
          flags: { broCare: true },
          next: 'a5_s04_bro_shoot'
        }
      ]
    },

    a5_s04_diana_route: {
      id: 'a5_s04_diana_route',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '西九海邊・Diana',
      bg: 'west_kowloon',
      chars: [{ id: 'diana', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: 'diana', emotion: 'cool', text: '「呢度海風凍過酒店好多。我條披肩就嚟飛落海。」' }
      ],
      choices: [
        {
          label: '正正經經幫佢執返個髮夾同披肩：「企入面啲無咁當風。」',
          effects: { bridesmaidImpression: 8, smoothness: 2, heartbeat: 15 },
          affinity: { diana: 10 },
          next: 'a5_s05_gordon_pickup'
        },
        {
          label: '乘機靠近講：「風咁大，不如我企近啲擋風？」',
          effects: { bridesmaidImpression: -20, smoothness: -6, mood: -6 },
          affinity: { diana: -20 },
          flags: { scumbagStrike: true },
          next: 'a5_s04_diana_reject'
        }
      ]
    },

    a5_s04_diana_reject: {
      id: 'a5_s04_diana_reject',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '當眾食檸檬・臭朵傳遍姊妹團',
      bg: 'west_kowloon',
      chars: [
        { id: 'diana', slot: 'left', emotion: 'angry' },
        { id: 'onnie', slot: 'right', emotion: 'angry' }
      ],
      lines: [
        { speaker: 'diana', emotion: 'angry', text: '「你行開啲。同埋唔好以為今日你做兄弟就可以亂講嘢。」' },
        { speaker: 'onnie', emotion: 'angry', text: '「（同新娘講）有個兄弟真係好痴線！」' },
        { speaker: 'protagonist', text: '（成個姊妹團都望住我……今次真係徹底臭朵。）' }
      ],
      next: 'a5_s05_gordon_pickup'
    },

    a5_s04_momo_route: {
      id: 'a5_s04_momo_route',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '西九海邊・卸下笑臉嘅 Momo',
      bg: 'west_kowloon',
      chars: [{ id: 'momo', slot: 'center', emotion: 'sad' }],
      flags: { momoChat: true },
      lines: [
        { speaker: null, text: '同頭先喺鏡頭前又笑又跳嘅佢完全兩個人。Momo 雙手扶住海邊欄杆，安靜望住遠處嘅船，睇落有少少單薄。' },
        { speaker: 'momo', emotion: 'sad', text: '「Sorry...係咪有事搵我？」' }
      ],
      choices: [
        {
          label: '語帶輕鬆咁講：「無呀，都係吹下海風充下電。」',
          next: 'a5_s04_momo_recharge'
        },
        {
          label: '笑笑口鼓勵佢：「但係有你氣氛真係好好呀！」',
          effects: { bridesmaidImpression: 4, mood: 3 },
          affinity: { momo: 6 },
          next: 'a5_s05_gordon_pickup'
        },
        {
          label: '問佢有無事',
          next: 'a5_s04_momo_fine'
        }
      ]
    },

    a5_s04_momo_recharge: {
      id: 'a5_s04_momo_recharge',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '海邊充電・安慰 Momo',
      bg: 'west_kowloon',
      chars: [{ id: 'momo', slot: 'center', emotion: 'sad' }],
      lines: [
        { speaker: 'momo', emotion: 'sad', text: '「係啊，有時好似我咁太嘈都要充下電。」' }
      ],
      choices: [
        {
          label: '「攰就唔好逼自己笑，我陪你吹多兩分鐘風。」',
          effects: { heartbeat: 25, bridesmaidImpression: 8, mood: 5 },
          unlockHidden: 'heartbeat',
          affinity: { momo: 20 },
          flags: { momoQuietNoticed: true, heartTarget: 'momo' },
          next: 'a5_s04_momo_heart'
        },
        {
          label: '「其實你唔講嘢嗰陣都幾可愛。」',
          effects: { heartbeat: 20, bridesmaidImpression: 6, mood: 4 },
          unlockHidden: 'heartbeat',
          affinity: { momo: 14 },
          flags: { momoQuietNoticed: true, heartTarget: 'momo' },
          next: 'a5_s04_momo_heart'
        },
        {
          label: '「咁你慢慢充，我行開啲唔阻你！」',
          effects: { bridesmaidImpression: 4 },
          affinity: { momo: 4 },
          next: 'a5_s05_gordon_pickup'
        }
      ]
    },

    a5_s04_momo_fine: {
      id: 'a5_s04_momo_fine',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: 'Momo 扮笑帶過',
      bg: 'west_kowloon',
      chars: [{ id: 'momo', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「無事呀！我邊會有事，哈哈！快啲返去準備影相啦！」' },
        { speaker: null, text: '佢即刻切換返招牌燦爛笑容，轉身行返去大隊。' }
      ],
      next: 'a5_s05_gordon_pickup'
    },

    a5_s04_momo_heart: {
      id: 'a5_s04_momo_heart',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '海風之中・心跳加速',
      bg: 'west_kowloon',
      chars: [{ id: 'momo', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: null, text: 'Momo 明顯呆咗兩秒，跟住輕輕將個頭垂低咗少少。' },
        { speaker: 'momo', emotion: 'flustered', text: '「……成日講多過做嘅我，今日好似第一次有人真係睇穿我唔想講嘢嘅時候。」' },
        { speaker: 'protagonist', text: '（海風吹過，我突然發現自己個心跳好似快咗半拍。）' }
      ],
      next: 'a5_s05_gordon_pickup'
    },

    a5_s04_bro_shoot: {
      id: 'a5_s04_bro_shoot',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '兄弟搞鬼大合照',
      bg: 'west_kowloon',
      chars: [
        { id: 'ahgwan', slot: 'left', emotion: 'happy' },
        { id: 'marcus', slot: 'right', emotion: 'smug' }
      ],
      lines: [
        { speaker: 'marcus', emotion: 'smug', text: '「嚟，扮晒型男行路！阿軍你收起書生樣，要似拍緊《無間道》！」' },
        { speaker: 'ahgwan', emotion: 'happy', text: '「（狂笑）我喺加拿大三年都冇試過咁中二病！」' },
        { speaker: null, text: '五個男人喺西九大風下跳起連影十幾張相，笑到成個人都鬆晒。' }
      ],
      effects: { brotherhood: 6, stamina: -4, mood: 4 },
      affinity: { ahgwan: 8, marcus: 8 },
      next: 'a5_s05_gordon_pickup'
    },

    a5_s05_gordon_pickup: {
      id: 'a5_s05_gordon_pickup',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: 'Gordon 偷撩女仔・女友突然來電',
      bg: 'west_kowloon',
      chars: [
        { id: 'gordon', slot: 'left', emotion: 'flustered' },
        { id: 'marcus', slot: 'right', emotion: 'cool' }
      ],
      lines: [
        { speaker: null, text: '臨收隊前，你見到 Gordon 啱啱想行埋去問姊妹團影雙人相，褲袋電話突然響起——來電顯示係佢拍拖多年嘅女朋友 Abbie！' },
        { speaker: 'gordon', emotion: 'flustered', text: '「（即刻變乖仔聲）BB～無呀我幫緊兄弟拎嘢咋～無女仔喺隔離呀！」' },
        { speaker: 'marcus', emotion: 'cool', text: '「（嘆氣）有色心無色膽嘅極致。」' }
      ],
      next: 'a5_s06_jenny_heels'
    },

    a5_s06_jenny_heels: {
      id: 'a5_s06_jenny_heels',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: 'Jenny 高踭鞋陷草地',
      bg: 'west_kowloon',
      chars: [
        { id: 'jenny', slot: 'left', emotion: 'angry' },
        { id: 'onnie', slot: 'right', emotion: 'neutral' }
      ],
      lines: [
        { speaker: 'jenny', emotion: 'angry', text: '「X！西九塊草地咁軟，我對高踭鞋插咗入泥度啦！邊個天才話嚟呢度外拍㗎？」' },
        { speaker: 'onnie', emotion: 'neutral', text: '「（忍住翻白眼）……我哋事前有講過著平底鞋換㗎。」' }
      ],
      choices: [
        {
          label: '拎森預備好嘅膠袋同紙巾幫手清理鞋踭',
          effects: { bridesmaidImpression: 8, smoothness: 3, stamina: -4 },
          affinity: { jenny: 10, sam: 4 },
          next: 'a5_s07_sunset_check'
        },
        {
          label: '當睇唔到，快啲返上旅遊巴嘆冷氣',
          effects: { stamina: 4, bridesmaidImpression: -4 },
          next: 'a5_s07_sunset_check'
        },
        {
          label: '記起 Jenny 好串，即刻影低笑佢先！',
          effects: { bridesmaidImpression: -12, mood: 3 },
          affinity: { jenny: -15 },
          next: 'a5_s06b_jenny_caught'
        }
      ]
    },

    a5_s06b_jenny_caught: {
      id: 'a5_s06b_jenny_caught',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '影低黑圖被當場斷正',
      bg: 'west_kowloon',
      chars: [{ id: 'jenny', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: 'jenny', emotion: 'angry', text: '「喂！你做咩舉機影我？快啲 Delete 佢呀！」' },
        { speaker: 'protagonist', text: '（……即刻收機急急腳行返去旅遊巴。）' }
      ],
      next: 'a5_s07_sunset_check'
    },

    a5_s07_sunset_check: {
      id: 'a5_s07_sunset_check',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '黃昏維港・心情檢定',
      bg: 'west_kowloon',
      chars: [],
      lines: [
        { speaker: null, text: '太陽慢慢沉落維港，金色光線灑落所有人身上。上車返酒店證婚前，你企喺海邊最後回頭望咗一眼。' }
      ],
      next: (state) => (state.hidden.mood >= 55 ? 'a5_s07_mood_high' : 'a5_s07_mood_low')
    },

    a5_s07_mood_high: {
      id: 'a5_s07_mood_high',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '微風同笑聲剛剛好',
      bg: 'west_kowloon',
      chars: [],
      lines: [
        { speaker: 'protagonist', text: '（雖然跑咗大半日好攰，但望住身邊呢班老友，突然覺得做兄弟其實都幾幸福。）' }
      ],
      effects: { stamina: 4 },
      next: 'a5_s08_act5_end'
    },

    a5_s07_mood_low: {
      id: 'a5_s07_mood_low',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '有點疲倦同悶悶不樂',
      bg: 'west_kowloon',
      chars: [],
      lines: [
        { speaker: 'protagonist', text: '（今日好似撞咗唔少板……差啲忘記咗呢個係我十幾年老友嘅大日子）' },
        { speaker: 'protagonist', text: '（深呼吸一下：仲有證婚同晚宴，唔可以再失誤！）' }
      ],
      next: 'a5_s08_act5_end'
    },

    a5_s08_act5_end: {
      id: 'a5_s08_act5_end',
      act: 5,
      actTitle: '第五幕・外拍',
      sceneTitle: '第五幕完・趕返酒店證婚！',
      bg: 'ceremony_hall',
      chars: [],
      lines: [
        { speaker: null, text: '旅遊巴準時返到酒店，換衫補妝後，今日最莊嚴嘅一刻即將開始——' },
        { speaker: null, text: '【第五幕《外拍・西九文化區》完成！即將進入第六幕《婚禮》】' }
      ],
      next: 'a6_s01_ceremony_prep'
    }
  };

  Object.assign(WG.SCENES, ACT5);
})(window.WeddingGame);
