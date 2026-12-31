window.WeddingGame = window.WeddingGame || {};
window.WeddingGame.SCENES = window.WeddingGame.SCENES || {};

(function (WG) {
  'use strict';

  /**
   * 第六幕《婚禮》（27 場・證婚高潮）
   * - 接待賓客互動 Hub（Diana／Alexis／Momo）
   * - 進場前連環危機（救 BGM／搵戒指盒／安撫新郎 3 條互斥分支）
   * - Gordon 試咪出糗、律師最後提點、派花瓣筒、新郎信任檢定
   * - 進場、父親交棒、交換戒指宣誓、吻新娘、簽證書
   * - 姊妹團態度檢定、拋花球混戰、森好感條件場、影相馬拉松
   */
  const ACT6 = {
    a6_s01_ceremony_prep: {
      id: 'a6_s01_ceremony_prep',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '證婚禮堂・開場前廿分鐘',
      bg: 'ceremony_hall',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'flustered' },
        { id: 'sam', slot: 'right', emotion: 'neutral' }
      ],
      lines: [
        { speaker: null, text: '【第六幕・婚禮】賓客陸續入座，燈光柔和得似電影場景。但後台嘅緊張氣氛卻升到最高點。' },
        { speaker: 'groom', emotion: 'flustered', text: '「我隻手出晒冷汗……一陣講誓詞會唔會口窒窒㗎？」' },
        { speaker: 'sam', emotion: 'neutral', text: '「我哋準備好就得，仲有時間先幫手迎賓同點齊物資。」' }
      ],
      next: 'a6_s01b_guest_reception'
    },

    a6_s01b_guest_reception: {
      id: 'a6_s01b_guest_reception',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '接待處・幫邊位姊妹迎賓？',
      bg: 'reception_desk',
      chars: [],
      lines: [
        { speaker: null, text: '簽到處人來人往，三位姊妹各守一個崗位。你想行埋去幫邊個頂住陣腳？' }
      ],
      choices: [
        { label: '幫 Diana 派場刊同指引 VIP 座位', next: 'a6_s01c_rec_diana' },
        { label: '幫 Alexis 執齊賓客簽名筆同回禮券', next: 'a6_s01c_rec_alexis' },
        { label: '幫 Momo 招呼年輕朋友影即影即有', next: 'a6_s01c_rec_momo' }
      ]
    },

    a6_s01c_rec_diana: {
      id: 'a6_s01c_rec_diana',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: 'VIP 接待・Diana 嘅配合',
      bg: 'reception_desk',
      chars: [{ id: 'diana', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: 'diana', emotion: 'cool', text: '「前面兩排係雙方親戚。有啲阿叔係咁想問我攞電話，你企喺隔離會清靜好多。」' },
        { speaker: 'protagonist', text: '（……企喺高冷美人隔離幫佢擋阿叔，算係今日最奇幻嘅任務。）' }
      ],
      effects: { smoothness: 3, bridesmaidImpression: 6, heartbeat: 6 },
      affinity: { diana: 10 },
      next: 'a6_s02_pre_ceremony_crisis'
    },

    a6_s01c_rec_alexis: {
      id: 'a6_s01c_rec_alexis',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '簽到枱・Alexis 搵返支金筆',
      bg: 'reception_desk',
      chars: [{ id: 'alexis', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'alexis', emotion: 'happy', text: '「啊！原來支簽名金筆碌咗入台布底！多謝你又幫我救一次場，我今日真係論盡到唔好意思。」' }
      ],
      effects: { smoothness: 3, bridesmaidImpression: 6, heartbeat: 6, mood: 2 },
      affinity: { alexis: 10 },
      next: 'a6_s02_pre_ceremony_crisis'
    },

    a6_s01c_rec_momo: {
      id: 'a6_s01c_rec_momo',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '影相角・Momo 嘅笑容',
      bg: 'reception_desk',
      chars: [{ id: 'momo', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「好啦到你企過去影一張！唔準扮 Cool，笑多啲！」' },
        { speaker: 'protagonist', text: '（睇住佢遞出張即影即有，氣氛突然特別輕鬆。）' }
      ],
      effects: { smoothness: 2, bridesmaidImpression: 6, heartbeat: 10, mood: 2 },
      affinity: { momo: 10 },
      flags: { momoChat: true },
      next: 'a6_s02_pre_ceremony_crisis'
    },

    a6_s02_pre_ceremony_crisis: {
      id: 'a6_s02_pre_ceremony_crisis',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '證婚前突發連環危機！',
      bg: 'ceremony_hall',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'flustered' },
        { id: 'sam', slot: 'right', emotion: 'flustered' }
      ],
      lines: [
        { speaker: 'onnie', emotion: 'flustered', text: '「死火！進場首 BGM 個 USB 讀唔到！同埋我頭先搵唔到放對結婚戒指嗰個絨盒！」' },
        { speaker: 'protagonist', text: '（只剩五分鐘！我一次過只可以頂一個位，揀邊樣先？）' }
      ],
      choices: [
        {
          label: '衝去控制室用自己電話駁藍牙救 BGM！',
          minStamina: 25,
          effects: { smoothness: 6, stamina: -14, brotherhood: 3, groomDissatisfaction: 6 },
          affinity: { sam: 8, onnie: 6 },
          next: 'a6_s03_fix_bgm'
        },
        {
          label: '幫手喺後台同新娘房之間狂搵結婚戒指盒！',
          minStamina: 25,
          effects: { smoothness: -5, bridesmaidImpression: 8, stamina: -14, groomDissatisfaction: -10 },
          affinity: { groom: 8, alexis: 6 },
          next: 'a6_s03_find_ring'
        },
        {
          label: '留低陪住新郎做深呼吸，交畀森同 Marcus 救場',
          effects: { brotherhood: 8, smoothness: -6, groomDissatisfaction: -10, mood: 2 },
          affinity: { groom: 10, marcus: 6 },
          flags: { broCare: true },
          next: 'a6_s03_calm_groom'
        }
      ]
    },

    a6_s03_fix_bgm: {
      id: 'a6_s03_fix_bgm',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '音響神救場・成功駁線',
      bg: 'ceremony_hall',
      chars: [{ id: 'sam', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: null, text: '你喺三十秒內用手機連上禮堂音響，剛好播到進場嗰段前奏，但戒指盒遲咗兩分鐘先搵返，搞到新郎出晒冷汗！' },
        { speaker: 'sam', emotion: 'happy', text: '「正呀！我終於搵返個戒指盒啦，喺西裝袋內格。」' }
      ],
      next: 'a6_s03b_gordon_mic_check'
    },

    a6_s03_find_ring: {
      id: 'a6_s03_find_ring',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '搵返戒指盒・驚險過關',
      bg: 'ceremony_hall',
      chars: [{ id: 'alexis', slot: 'center', emotion: 'flustered' }],
      lines: [
        { speaker: null, text: '你喺化妝枱個紙袋底摸到個絨盒——原來係笨拙嘅 Alexis 驚唔見所以收得太入！' },
        { speaker: null, text: '（但與此同時音響播咗三秒手機廣告，好彩 Marcus 即刻衝過去 cut 走。）' },
        { speaker: 'alexis', emotion: 'flustered', text: '「（嚇到眼眶紅晒）對唔住呀，好彩你搵到……」' }
      ],
      next: 'a6_s03b_gordon_mic_check'
    },

    a6_s03_calm_groom: {
      id: 'a6_s03_calm_groom',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '定住新郎・老友之間嘅信任',
      bg: 'ceremony_hall',
      chars: [{ id: 'groom', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'groom', emotion: 'happy', text: '「呼……好彩你喺度。頭先聽你講返我哋去旅行啲蝦碌嘢，嗰次好似仲緊張啲，而家個心突然定晒。」' },
        { speaker: null, text: '（但門外森同 Onnie 自己兩邊撲火搵戒指兼救音響，差啲趕唔切開場，成個後台亂咗一陣。）' }
      ],
      next: 'a6_s03b_gordon_mic_check'
    },

    a6_s03b_gordon_mic_check: {
      id: 'a6_s03b_gordon_mic_check',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: 'Gordon 試咪差啲講錯嘢',
      bg: 'ceremony_hall',
      chars: [
        { id: 'gordon', slot: 'left', emotion: 'smug' },
        { id: 'marcus', slot: 'right', emotion: 'cool' }
      ],
      lines: [
        { speaker: 'gordon', emotion: 'smug', text: '「喂喂喂——試咪試咪！靚女姊妹團喺後面聽得清唔清楚？」' },
        { speaker: 'marcus', emotion: 'cool', text: '「（一巴拍低枝咪）你條命係咪唔想要？Abbie 喺第三行望實你！」' }
      ],
      choices: [
        {
          label: '即刻補鑊：「我哋嘅靚女新娘都好快出嚟喇，各位賓客請準備關手機靜音，儀式好快開始！」',
          effects: { smoothness: 3, bridesmaidImpression: 4, brotherhood: 3 },
          next: 'a6_s03c_lawyer_briefing'
        },
        {
          label: '忍笑望住 Gordon 即刻縮成一團',
          effects: { mood: 2, smoothness: -3 },
          next: 'a6_s03c_lawyer_briefing'
        },
        {
          label: '走去後面同姊妹講 Gordon 壞話',
          effects: { bridesmaidImpression: 5, smoothness: -8, mood: 2 },
          affinity: { gordon: -6, momo: 4, onnie: 4 },
          next: 'a6_s03b_gossip_reply'
        }
      ]
    },

    a6_s03b_gossip_reply: {
      id: 'a6_s03b_gossip_reply',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '姊妹團深有同感',
      bg: 'ceremony_hall',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'cool' },
        { id: 'momo', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'momo', emotion: 'happy', text: '「終於有兄弟講真話！佢由朝早到依家真係超級尷尬！」' },
        { speaker: 'onnie', emotion: 'cool', text: '「好彩你同佢唔係同一類人。」' }
      ],
      next: 'a6_s03c_lawyer_briefing'
    },

    a6_s03c_lawyer_briefing: {
      id: 'a6_s03c_lawyer_briefing',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '律師最後提點',
      bg: 'ceremony_hall',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'neutral' },
        { id: 'sam', slot: 'right', emotion: 'neutral' }
      ],
      lines: [
        { speaker: null, text: '證婚律師最後對一次流程：「新郎企右邊、新娘企左邊、講誓詞唔使急，最緊要睇實支筆同戒指。」' },
        { speaker: 'sam', emotion: 'neutral', text: '「放心，所有簽署用品我都放好晒喺台上。」' }
      ],
      next: 'a6_s04_groom_trust'
    },

    a6_s04_groom_trust: {
      id: 'a6_s04_groom_trust',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '進場前最後安排',
      bg: 'ceremony_hall',
      chars: [],
      lines: [
        { speaker: null, text: '律師準備叫新郎上台。新郎最後望咗你一眼——' }
      ],
      next: (state) => (state.hidden.groomDissatisfaction < 30 ? 'a6_s04_trust_high' : 'a6_s04_trust_low')
    },

    a6_s04_trust_high: {
      id: 'a6_s04_trust_high',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '新郎安心把流程交畀你',
      bg: 'ceremony_hall',
      chars: [{ id: 'groom', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'groom', emotion: 'happy', text: '「{player}，一陣遞戒指同開門嘅暗號，我同森睇實你手勢！」' }
      ],
      effects: { brotherhood: 3, smoothness: 3 },
      next: 'a6_s04b_flower_petals'
    },

    a6_s04_trust_low: {
      id: 'a6_s04_trust_low',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '新郎唔敢將關鍵位交畀你',
      bg: 'ceremony_hall',
      chars: [{ id: 'groom', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: 'groom', emotion: 'angry', text: '「（簡短）陣間你企返喺後排睇住啲門就得。」' },
        { speaker: 'protagonist', text: '（個心有啲沉……今日真係積落咗唔少不滿。）' }
      ],
      effects: { mood: -12, smoothness: -6 },
      next: 'a6_s04b_flower_petals'
    },

    a6_s04b_flower_petals: {
      id: 'a6_s04b_flower_petals',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '走廊派花瓣筒・細路仔大亂',
      bg: 'ceremony_hall',
      chars: [{ id: 'jenny', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: null, text: '臨進場前，有兩個細路仔搶花瓣筒玩到灑晒滿地。' },
        { speaker: 'jenny', emotion: 'angry', text: '「啲細路好煩呀，撒晒啲花瓣陣間仲影唔影相？」' }
      ],
      choices: [
        {
          label: '笑住哄返兩個細路仔，講明「新娘出門先可以撒」',
          effects: { smoothness: 3, bridesmaidImpression: 6, stamina: -4 },
          affinity: { jenny: 4, onnie: 4 },
          next: 'a6_s05_march_in'
        },
        {
          label: '交畀家長處理，自己返去睇住大門',
          effects: { smoothness: 2 },
          next: 'a6_s05_march_in'
        },
        {
          label: '安慰 Jenny：「小朋友係咁喇...」',
          effects: { bridesmaidImpression: -4 },
          affinity: { jenny: -6 },
          next: 'a6_s04c_jenny_weak'
        }
      ]
    },

    a6_s04c_jenny_weak: {
      id: 'a6_s04c_jenny_weak',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: 'Jenny 覺得你好弱',
      bg: 'ceremony_hall',
      chars: [{ id: 'jenny', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: 'jenny', emotion: 'angry', text: '「咩叫係咁喇，呢啲小朋友唔話唔得。」' },
        { speaker: 'protagonist', text: '（……完全反效果。）' }
      ],
      next: 'a6_s05_march_in'
    },

    a6_s05_march_in: {
      id: 'a6_s05_march_in',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '大門打開・婚禮進行曲',
      bg: 'ceremony_hall',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'happy' },
        { id: 'bride', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '禮堂兩扇大門徐徐打開。新娘挽住爸爸嘅手行過花拱門，全場響起溫柔嘅掌聲。' },
        { speaker: null, text: '台邊嘅阿軍靜靜拎起紙巾抹眼角，連平時最嘴賤嘅 Jenny 都望住台上冇出聲。' }
      ],
      effects: { mood: 3 },
      next: 'a6_s05b_dad_handover'
    },

    a6_s05b_dad_handover: {
      id: 'a6_s05b_dad_handover',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '父親交棒・全場靜咗一秒',
      bg: 'ceremony_hall',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'flustered' },
        { id: 'bride', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '新娘爸爸停低腳步，輕輕將個女隻手交到新郎手中，拍咗佢膊頭兩下：「以後交畀你照顧。」' },
        { speaker: 'protagonist', text: '（……唔知點解，平時成日講爛笑話嘅我，呢一刻鼻頭有少少酸。）' }
      ],
      effects: { mood: 3 },
      next: 'a6_s06_vow_moment'
    },

    a6_s06_vow_moment: {
      id: 'a6_s06_vow_moment',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '交換戒指・我願意',
      bg: 'ceremony_hall',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'happy' },
        { id: 'bride', slot: 'center', emotion: 'happy' },
        { id: 'ahgwan', slot: 'right', emotion: 'sad' }
      ],
      lines: [
        { speaker: 'groom', emotion: 'happy', text: '「由大學認識到而家七年，我應承你，以後無論順境定逆境，我都一定喺你身邊。」' },
        { speaker: 'bride', emotion: 'happy', text: '「我願意！」' },
        { speaker: 'ahgwan', emotion: 'sad', text: '「（細聲）大個仔啦……我哋中學踢波嗰個傻仔真係結婚啦。」' }
      ],
      choices: [
        {
          label: '帶頭大力拍掌歡呼，推高全場氣氛',
          effects: { smoothness: 3, brotherhood: 3, mood: 3, stamina: -3 },
          affinity: { ahgwan: 6, groom: 4 },
          next: 'a6_s06b_kiss_cheers'
        },
        {
          label: '幫阿軍遞張紙巾，一齊安靜望住呢一刻',
          effects: { brotherhood: 4, mood: 4 },
          affinity: { ahgwan: 10 },
          flags: { broCare: true },
          next: 'a6_s06b_kiss_cheers'
        }
      ]
    },

    a6_s06b_kiss_cheers: {
      id: 'a6_s06b_kiss_cheers',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '禮成・歡呼與花瓣雨',
      bg: 'ceremony_hall',
      chars: [
        { id: 'groom', slot: 'left', emotion: 'happy' },
        { id: 'bride', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: null, text: '律師笑住宣布：「新郎可以吻新娘啦！」全場即刻爆發出掌聲同口哨聲！' }
      ],
      choices: [
        {
          label: '舉機連拍幫新人紀錄呢一秒',
          effects: { smoothness: 2, brotherhood: 4, mood: 2 },
          next: 'a6_s06c_signing_cert'
        },
        {
          label: '帶頭撒晒成筒花瓣做電影感慢動作',
          effects: { smoothness: 3, bridesmaidImpression: 4, mood: 3 },
          next: 'a6_s06c_signing_cert'
        },
        {
          label: '舉高雙手帶頭起鬨歡呼：「錫耐啲呀！」',
          effects: { smoothness: 3, brotherhood: 3, mood: 3, stamina: -5 },
          affinity: { groom: 4 },
          next: 'a6_s06c_signing_cert'
        }
      ]
    },

    a6_s06c_signing_cert: {
      id: 'a6_s06c_signing_cert',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '簽署結婚證書',
      bg: 'ceremony_hall',
      chars: [{ id: 'marcus', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: null, text: '新人同證婚人逐一簽名，鏡頭「咔嚓、咔嚓」閃個不停。' },
        { speaker: 'marcus', emotion: 'cool', text: '「由呢支筆落紙開始，每個星期四晚踢波嘅申請表格正式轉為兩級審批。」' }
      ],
      next: 'a6_s07_bridesmaid_check'
    },

    a6_s07_bridesmaid_check: {
      id: 'a6_s07_bridesmaid_check',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '證婚後・姊妹團嘅態度',
      bg: 'ceremony_hall',
      chars: [],
      lines: [
        { speaker: null, text: '簽完結婚證書，大家排隊上台影證婚合照。' }
      ],
      next: (state) => (state.hidden.bridesmaidImpression >= 60 ? 'a6_s07_sisters_warm' : 'a6_s07_sisters_cold')
    },

    a6_s07_sisters_warm: {
      id: 'a6_s07_sisters_warm',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '姊妹團大讚「最可靠兄弟」',
      bg: 'ceremony_hall',
      chars: [
        { id: 'onnie', slot: 'left', emotion: 'happy' },
        { id: 'momo', slot: 'right', emotion: 'happy' }
      ],
      lines: [
        { speaker: 'onnie', emotion: 'happy', text: '「兄弟，你今日真係救咗我哋好多次，晚宴一齊輕鬆下啦！」' },
        { speaker: 'momo', emotion: 'happy', text: '「你今晚敬酒唔好偷雞呀！」' }
      ],
      effects: { smoothness: 2, mood: 2 },
      next: 'a6_s07b_bouquet_toss'
    },

    a6_s07_sisters_cold: {
      id: 'a6_s07_sisters_cold',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '合照企最邊位',
      bg: 'ceremony_hall',
      chars: [{ id: 'jenny', slot: 'center', emotion: 'angry' }],
      lines: [
        { speaker: 'jenny', emotion: 'angry', text: '「企開啲啦，咪擋住姊妹團影相。」' },
        { speaker: 'protagonist', text: '（被安排企咗去相框最角落……今晚晚宴可能要小心啲。）' }
      ],
      effects: { mood: -6 },
      next: 'a6_s07b_bouquet_toss'
    },

    a6_s07b_bouquet_toss: {
      id: 'a6_s07b_bouquet_toss',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '拋花球大混戰',
      bg: 'ceremony_hall',
      chars: [
        { id: 'momo', slot: 'left', emotion: 'happy' },
        { id: 'alexis', slot: 'center', emotion: 'flustered' },
        { id: 'diana', slot: 'right', emotion: 'cool' }
      ],
      lines: [
        { speaker: null, text: '「三、二、一——」新娘轉身拋出花球！Diana 優雅企定唔郁，Momo 跳到最高，Alexis 仲驚慌到縮開一步——' },
        { speaker: 'momo', emotion: 'happy', text: '「（差半吋）呀！竟然彈落地上碌咗去 Gordon 腳邊！」' },
        { speaker: 'protagonist', text: '（全場又爆笑成一片。）' }
      ],
      effects: { mood: 2 },
      next: 'a6_s08_photo_marathon'
    },

    a6_s08_photo_marathon: {
      id: 'a6_s08_photo_marathon',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '影相馬拉松',
      bg: 'ceremony_hall',
      chars: [{ id: 'marcus', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: 'marcus', emotion: 'cool', text: '「恭喜大家熬過朝早同證婚。最後一關——晚宴擺酒同敬酒戰場，準備好個肝未？」' }
      ],
      effects: { stamina: -6 },
      next: (state) => {
        if (state.stats.stamina <= 25) return 'a6_s08b_fatigue_fumble';
        return (state.affinity.sam || 0) >= 65 ? 'a6_s08c_sam_chat' : 'a6_s09_act6_end';
      }
    },

    a6_s08b_fatigue_fumble: {
      id: 'a6_s08b_fatigue_fumble',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '體力見底・合照差啲失足',
      bg: 'ceremony_hall',
      chars: [{ id: 'marcus', slot: 'center', emotion: 'cool' }],
      lines: [
        { speaker: null, text: '你跑足一日雙腳開始發軟，上台企位嗰陣差啲絆倒，仲連續眨眼搞到攝影師要補影多兩張！' },
        { speaker: 'marcus', emotion: 'cool', text: '「（低聲扶住你）兄弟你塊面青晒喎，晚宴記得搵位抖下。」' }
      ],
      effects: { smoothness: -6, mood: -6 },
      next: (state) => ((state.affinity.sam || 0) >= 65 ? 'a6_s08c_sam_chat' : 'a6_s09_act6_end')
    },

    // 好感檢定：只有森好感 >= 65 先會觸發嘅隱藏幕間對話
    a6_s08c_sam_chat: {
      id: 'a6_s08c_sam_chat',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '後台五分鐘・森嘅放心',
      bg: 'corridor',
      chars: [{ id: 'sam', slot: 'center', emotion: 'happy' }],
      lines: [
        { speaker: 'sam', emotion: 'happy', text: '「平時做伴郎總係得我一個人驚甩轆。今日有你一齊頂，我覺得輕鬆咗一半。」' },
        { speaker: 'protagonist', text: '（原來平時唔多出聲嘅森，心入面一直都記住大家嘅幫忙。）' }
      ],
      effects: { smoothness: 3, brotherhood: 3, mood: 3 },
      next: 'a6_s09_act6_end'
    },

    a6_s09_act6_end: {
      id: 'a6_s09_act6_end',
      act: 6,
      actTitle: '第六幕・婚禮',
      sceneTitle: '第六幕完・晚宴開席！',
      bg: 'banquet_hall',
      chars: [],
      lines: [
        { speaker: null, text: '【第六幕《婚禮》完成！即將進入第七幕《晚宴》】' }
      ],
      next: 'a7_s01_banquet_prep'
    }
  };

  Object.assign(WG.SCENES, ACT6);
})(window.WeddingGame);
