window.WeddingGame = window.WeddingGame || {};

(function (WG) {
  'use strict';

  /**
   * 全部 12 位角色定稿資料（對應 Storyline.docx 及作者草稿）。
   * camp: 'couple' | 'groomsmen' | 'bridesmaids'
   */
  WG.CHARACTERS = {
    protagonist: {
      id: 'protagonist',
      name: 'Jonathan',
      role: '男主角・兄弟團',
      camp: 'groomsmen',
      color: '#3f5f8f',
      accent: '#91b4e3',
      initials: '我',
      initialAffinity: 100,
      bio: '單身、隨和觀察型。作為新郎中學踢波死黨，今日要一邊幫兄弟團撐場，一邊應付各種突發鬧劇。',
      traits: ['單身', '隨和', '觀察型']
    },
    groom: {
      id: 'groom',
      name: 'Toto',
      role: '新郎・大學同學',
      camp: 'couple',
      color: '#8c6239',
      accent: '#e0b97e',
      initials: '郎',
      initialAffinity: 60,
      bio: '與新娘為大學同學，已經拍拖七年，與所有兄弟團為中學同學。平時經常一齊踢足球同睇波，為人直接。',
      traits: ['拍拖七年', '波友', '為人直接']
    },
    bride: {
      id: 'bride',
      name: '新娘',
      role: '新娘・大學同學',
      camp: 'couple',
      color: '#b8687a',
      accent: '#f0bcc6',
      initials: '娘',
      initialAffinity: 55,
      bio: '與新郎為大學同學，同所有姊妹團係中學女校同學，的確情如姊妹。',
      traits: ['女校鐵三角', '重情義']
    },
    gordon: {
      id: 'gordon',
      name: 'Gordon',
      role: '兄弟團・風頭擔當',
      camp: 'groomsmen',
      color: '#2e6f73',
      accent: '#81c7c9',
      initials: 'Go',
      initialAffinity: 45,
      bio: '有一個拍拖 10 多年嘅女朋友，有色心無色膽，經常渴望撩其他女仔。愛出風頭、運動超好、自我中心、唔識幫手只愛做自己鍾意嘅事。外貌比較 MK，肌肉紮實。',
      traits: ['MK 肌肉男', '有色心無色膽', '愛出風頭']
    },
    ahgwan: {
      id: 'ahgwan',
      name: '阿軍',
      role: '兄弟團・加拿大返港',
      camp: 'groomsmen',
      color: '#466a58',
      accent: '#98c7ae',
      initials: '軍',
      initialAffinity: 58,
      bio: '外貌似書生。移民加拿大多年，特登返香港做兄弟，觀察力強。因為好多年冇同兄弟成日相處，非常期待今次婚禮。冷靜、心地善良。',
      traits: ['書生', '觀察力強', '冷靜善良']
    },
    marcus: {
      id: 'marcus',
      name: 'Marcus',
      role: '兄弟團・金句軍師',
      camp: 'groomsmen',
      color: '#4c547d',
      accent: '#9ea8d6',
      initials: 'Ma',
      initialAffinity: 52,
      bio: '外貌瘦削高大。口才伶俐、轉數快，成日爆金句。外向、忠誠，會落力為朋友，但有一點高傲感覺，普通人難以接近。善於處理人際關係。',
      traits: ['口才伶俐', '轉數快', '略帶高傲']
    },
    sam: {
      id: 'sam',
      name: '森',
      role: '伴郎・幕後功臣',
      camp: 'groomsmen',
      color: '#6b655c',
      accent: '#beb5a7',
      initials: '森',
      initialAffinity: 55,
      bio: '外貌普通、矮小瘦削。內向，默默工作嘅人，努力為朋友，唔奢求任何目光，默默耕耘。新郎嘅伴郎。',
      traits: ['伴郎', '默默耕耘', '內向可靠']
    },
    onnie: {
      id: 'onnie',
      name: 'Onnie',
      role: '伴娘・流程總管',
      camp: 'bridesmaids',
      color: '#9c5264',
      accent: '#e09aad',
      initials: 'On',
      initialAffinity: 45,
      bio: '外貌普通，對男女關係一竅不通。最可信嘅姊妹，亦係新娘嘅伴娘。同 Jenny 面和心不和。',
      traits: ['伴娘', '最可信', '與 Jenny 不和']
    },
    jenny: {
      id: 'jenny',
      name: 'Jenny',
      role: '姊妹團・爆粗直女',
      camp: 'bridesmaids',
      color: '#a64d3f',
      accent: '#e3968a',
      initials: 'Je',
      initialAffinity: 38,
      bio: '非常爛口，口直心快，攻擊別人毫不保留，容易令人覺得被攻擊，喺姊妹圈內關係一般。',
      traits: ['非常爛口', '口直心快', '難搞']
    },
    diana: {
      id: 'diana',
      name: 'Diana',
      role: '姊妹團・高冷美人',
      camp: 'bridesmaids',
      color: '#6c567b',
      accent: '#c2a6d4',
      initials: 'Di',
      initialAffinity: 40,
      bio: '外貌非常漂亮，有高冷美人稱號，全場最靚，恍如 Model。同人溝通相對冷漠，同姊妹之間都唔算非常熟絡。',
      traits: ['高冷美人', 'Model 級', '慢熱']
    },
    alexis: {
      id: 'alexis',
      name: 'Alexis',
      role: '姊妹團・鐵三角',
      camp: 'bridesmaids',
      color: '#8e6b4f',
      accent: '#d6b394',
      initials: 'Al',
      initialAffinity: 48,
      bio: 'Alexis、Onnie 同新娘係最要好嘅朋友，三個由中學年代已經成日小圈子出街。比較笨拙，心地善良，存在感比較低。',
      traits: ['笨拙', '心地善良', '鐵三角']
    },
    momo: {
      id: 'momo',
      name: 'Momo',
      role: '姊妹團・氣氛擔當',
      camp: 'bridesmaids',
      color: '#c06c84',
      accent: '#f5b3c4',
      initials: 'Mo',
      initialAffinity: 50,
      bio: '非常熱情，姊妹團內嘅氣氛擔當、小可愛，口才伶俐、講多過做；但沉默時彷彿惹人憐憫，同熱情嘅日常有好大落差。',
      traits: ['氣氛擔當', '反差感', '口才伶俐']
    }
  };

  WG.CHARACTER_LIST = Object.values(WG.CHARACTERS);
})(window.WeddingGame);
