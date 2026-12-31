# 《兄弟團大作戰》完整純文字劇本（STORY_SCRIPT）

> 本檔案由 `act1.js`～`act8.js` 及 `endings.js` 自動匯出，方便你直接以純文字審閱、修改對白與分支。
> 改完之後話我知「同步返落遊戲」，我就會按你改動更新返對應嘅 `.js` 檔。

**數值標籤說明**：`(隱)` = 正常遊玩時對玩家隱藏（`Ctrl+D` 作者面板可見）。

================================================================
## 第一幕・兄弟團集合（共 29 場・act1.js）
================================================================

### [a1_s01_night_msg] 前一晚・鬧鐘抉擇
背景：bedroom_night ｜ 出場：（無）

- 旁白：【前一晚 23:15・屋企睡房】
- 旁白：臨瞓前，電話「叮」一聲響——兄弟團 WhatsApp 群組跳出新郎嘅最後提醒。
- 新郎 (happy)：「各位兄弟！聽日 7:30 酒店大門集合，唔好遲到啊！兄弟房係 712 號房，下午外拍去西九文化區，早啲瞓，聽朝見！」
- Marcus (cool)：「收到。友情提示：邊個遲到，聽日負責幫 Gordon 頂酒。」
- Gordon (smug)：「頂咩酒⋯⋯」
- 男主角：（睇一睇 Google Maps……由屋企搭車去酒店，預計車程 35 分鐘。咁我應該較幾點鬧鐘好呢？）

**[選項]**
1. 5:45 鬧鐘（預計 6:30 出發・早到穩陣）
   - 效果：設定起始體力=75 ｜ 數值 主角心情(隱): 2 ｜ 旗標 arrival: 'early', alarm: '5:45'
   - 跳去：`a1_s02_lobby_check`
2. 6:00 鬧鐘（預計 6:45 出發・時間啱啱好）
   - 效果：設定起始體力=80 ｜ 數值 主角心情(隱): 3 ｜ 旗標 arrival: 'ontime', alarm: '6:00'
   - 跳去：`a1_s02_lobby_check`
3. 6:15 鬧鐘（預計 7:00 出發・博一博唔塞車）
   - 效果：設定起始體力=85 ｜ 旗標 arrival: 'bus_skip', alarm: '6:15'
   - 跳去：`a1_s02_lobby_check`
4. 6:30 鬧鐘（預計 7:00 趕出門・瞓盡佢！）
   - 效果：設定起始體力=100 ｜ 旗標 arrival: 'forgot_bowtie', alarm: '6:30'
   - 跳去：`a1_s02_lobby_check`

---

### [a1_s02_lobby_check] 酒店 Lobby・拍卡上房
背景：hotel_lobby ｜ 出場：（無）

- 旁白：【第二朝・酒店大堂 Lobby】
- 旁白：終於去到酒店！𨋢口要拍房卡先上到去，大堂職員望住你套西裝，禮貌咁微笑問你：
- 旁白：「先生早晨！請問你係去邊間房幫手做兄弟團呀？我幫你登記同拍卡上樓。」
- 男主角：（唔係嘛……昨晚新郎喺群組講過係幾多號房嚟嘅？）

**[選項]**
1. 「唔該，712 號房！」
   - 效果：數值 主角心情(隱): 2 ｜ 旗標 lobbyCorrect: true
   - 跳去：`a1_s02_lobby_right`
2. 「應該係……721 號房？」
   - 效果：數值 姊妹印象(隱): -5, 體力: -5, 主角心情(隱): -8 ｜ 旗標 lobbyCorrect: false
   - 跳去：`a1_s02_lobby_wrong`
3. 「係咪 718 號房呀？」
   - 效果：數值 姊妹印象(隱): -5, 體力: -5, 主角心情(隱): -8 ｜ 旗標 lobbyCorrect: false
   - 跳去：`a1_s02_lobby_wrong`
4. 「812 號房，多謝！」
   - 效果：數值 姊妹印象(隱): -5, 體力: -5, 主角心情(隱): -8 ｜ 旗標 lobbyCorrect: false
   - 跳去：`a1_s02_lobby_wrong`

---

### [a1_s02_lobby_right] 順利拍卡上樓
背景：hotel_lobby ｜ 出場：（無）

- 旁白：職員即刻點頭：「啱呀，712 號房！呢邊請，祝你哋今日玩得開心。」
- 男主角：（好彩有記實！慳返啲時間又唔使呆等，順順利利上到房。）

→ 條件跳轉：`const arr = state.flags.arrival; if (arr === 'early') return 'a1_s03_early'; if (arr === 'ontime') return 'a1_s04_ontime'; if (arr === 'bus_skip') return 'a1_s05_bus_skip'; return 'a1_s06_forgot_bowtie';`

---

### [a1_s02_lobby_wrong] 記錯房號・尷尬呆等
背景：hotel_lobby ｜ 出場：Onnie(center/angry)

- 旁白：職員皺一皺眉查完系統：「唔好意思呀先生，呢間房唔係今日婚禮嘅兄弟房喎……不如你再搵朋友確認下？」
- 旁白：你喺 Lobby 企咗成十分鐘，兄弟團全部唔聽電話，最後焗住打畀新娘伴娘 Onnie 落嚟救你。
- Onnie (angry)：「係 712 號房呀……朝早已經夠忙啦，兄弟們可唔可以記好少少基本資料呀？」
- 男主角：（真係勁唔好意思……體力同印象分雙雙跌咗一截。）

→ 條件跳轉：`const arr = state.flags.arrival; if (arr === 'early') return 'a1_s03_early'; if (arr === 'ontime') return 'a1_s04_ontime'; if (arr === 'bus_skip') return 'a1_s05_bus_skip'; return 'a1_s06_forgot_bowtie';`

---

### [a1_s03_early] 早到・遇見森與阿軍
背景：room_712 ｜ 出場：森(left/neutral)、阿軍(right/happy)

- 旁白：【6:55・712 號房】你竟然係全場最早到嘅其中一個！
- 森 (neutral)：「咦，咁早呀。我啱啱點完啲花車絲帶同對講機，枱面有熱水自己斟啦。」
- 阿軍 (happy)：「{player}！好耐冇見！我由加拿大帶咗啲手信返嚟，遲啲派畀大家！」
- 新郎 (happy)：「（遠處嗌）正呀！！係咪仲差 Gordon？」

**[選項]**
1. 幫森一齊點齊物資清單
   - 效果：數值 婚禮順利: 3, 兄弟友誼: 4, 體力: -5, 新郎不滿(隱): -5 ｜ 好感 森: 10
   - 跳去：`a1_s04b_mcdonalds`
2. 同阿軍傾計敘舊，問佢返香港習唔習慣
   - 效果：數值 兄弟友誼: 4, 主角心情(隱): 3, 新郎不滿(隱): -3 ｜ 好感 阿軍: 10 ｜ 旗標 chattedAhgwanEarly: true
   - 跳去：`a1_s04b_mcdonalds`

---

### [a1_s04_ontime] 準時・同 Marcus 搭𨋢
背景：room_712 ｜ 出場：Marcus(center/cool)
【本場效果】數值 婚禮順利: 2, 兄弟友誼: 4 ｜ 好感 Marcus: 8

- 旁白：【7:20・712 號房門口】時間啱啱好，仲喺𨋢口撞見高高瘦瘦嘅 Marcus。
- Marcus (cool)：「準時，係成年人最後嘅尊嚴。入面位 Gordon 已經照咗二十分鐘鏡，我覺得佢仲緊張過新郎。」
- Marcus (smug)：「記住今日嘅生存法則：少啲惹 Jenny，多啲幫森執手尾，新郎就唔會發癲。」
- 男主角：（聽完 Marcus 一輪金句分析，突然覺得自己今日好似多咗個軍師。）

→ 跳去：`a1_s04b_mcdonalds`

---

### [a1_s04b_mcdonalds] 麥當勞早餐・幫唔幫手拎去姊妹房？
背景：room_712 ｜ 出場：森(center/neutral)

- 旁白：距離齊人出發仲有少少時間，外賣員啱啱送上嚟兩大袋熱辣辣嘅麥當勞早餐，森接過之後望住大家：
- 森 (neutral)：「我順便買咗兄弟同姊妹團嘅麥當勞早餐，不過我手頭仲要點對花襟，邊個幫手拎一袋落去畀姊妹？」

**[選項]**
1. 自動請纓幫森拎早餐落去畀姊妹
   - 效果：數值 姊妹印象(隱): 8, 體力: -4, 婚禮順利: 2 ｜ 好感 森: 6, Onnie: 5, Momo: 5 ｜ 旗標 sisterHelp: true
   - 跳去：`a1_s04c_mcd_sisters`
2. 自己先食個豬柳蛋漢堡回氣
   - 效果：數值 體力: 8, 主角心情(隱): 2
   - 跳去：`a1_s04c_mcd_eat`

---

### [a1_s04c_mcd_sisters] 送早餐去姊妹房
背景：corridor ｜ 出場：Onnie(left/happy)、Momo(right/happy)

- Momo (happy)：「哇！有熱辣辣麥當勞呀！多謝兄弟！」

→ 跳去：`a1_s07_room712_intro`

---

### [a1_s04c_mcd_eat] 食飽先開工
背景：room_712 ｜ 出場：森(center/neutral)

- 男主角：（食完個熱辣辣豬柳蛋漢堡，個人即刻有返電！）

→ 跳去：`a1_s07_room712_intro`

---

### [a1_s05_bus_skip] 巴士飛站・遲到到達
背景：room_712 ｜ 出場：新郎(left/angry)、Gordon(center/smug)、阿軍(right/neutral)
【本場效果】數值 婚禮順利: -16, 新郎不滿(隱): 12, 主角心情(隱): -12, 兄弟友誼: -6

- 旁白：【7:58・712 號房】6:15 起身時間本身已經掹掹緊，點知喺巴士站仲遇到巴士飛站！
- 旁白：你氣喘喘咁推開門，成間房靜咗一秒。
- 新郎 (angry)：「{player}，話咗 7:30 集合㗎嘛……而家差唔多八點啦，我哋陣間仲要影相㗎！」
- Gordon (smug)：「嘩，你遲過我喎，咁都算奇蹟。」
- 阿軍 (neutral)：「算啦算啦，人都到齊就快啲出發，唔好阻住流程。」
- 男主角：（兄弟同新郎明顯有啲微言……婚禮順利度同心情都跌咗一截。）

→ 跳去：`a1_s07_room712_intro`

---

### [a1_s06_forgot_bowtie] 遲到兼漏帶煲呔！
背景：room_712 ｜ 出場：新郎(left/angry)、Marcus(right/cool)
【本場效果】數值 婚禮順利: -16, 新郎不滿(隱): 10

- 旁白：【8:02・712 號房】6:30 鬧鐘一響你已經狂衝出門，結果去到酒店先摸到個領口空空如也——你漏帶咗兄弟煲呔！
- 新郎 (angry)：「你遲到就算啦，點解連條兄弟煲呔都漏咗喺屋企？！一陣影大合照你打算點呀？」
- Marcus (cool)：「經典。遲到係技術失誤，漏煲呔係態度問題。你想點處理？」

**[選項]**
1. 搭的士即刻返屋企拎煲呔
   - 效果：數值 兄弟友誼: -14, 姊妹印象(隱): -10, 體力: -5, 主角心情(隱): -6 ｜ 旗標 tookTaxiHome: true
   - 跳去：`a1_s06_bowtie_resolve`
2. 先唔戴煲呔完成朝早行程，午膳再決定
   - 效果：數值 新郎不滿(隱): 20, 主角心情(隱): -8, 姊妹印象(隱): -20 ｜ 旗標 bowtieChoice: 'wait_lunch'
   - 跳去：`a1_s06_bowtie_resolve`
3. 提議「不如所有兄弟一齊唔戴煲呔」
   - 效果：數值 新郎不滿(隱): 25, 兄弟友誼: -21 ｜ 旗標 bowtieChoice: 'nobody_wears'
   - 跳去：`a1_s06_bowtie_resolve`

---

### [a1_s06_bowtie_resolve] 後備煲呔救命
背景：room_712 ｜ 出場：新郎(center/angry)

- 旁白：正當氣氛僵到冰點嗰陣，新郎突然拍一拍自己個背囊，摷咗一陣——拎咗條一模一樣嘅後備煲呔出嚟。
- 新郎 (angry)：「算我唔話你……我袋入面其實有條後備。快啲戴返好啦，今日咪再咁甩轆！」
- 男主角：（好彩有後備煲呔，但啱啱個處理決定……明顯已經有啲出事。）

→ 跳去：`a1_s07_room712_intro`

---

### [a1_s07_room712_intro] 712 號房・五個男人嘅清晨
背景：room_712 ｜ 出場：Gordon(left/smug)、森(center/neutral)、Marcus(right/cool)

- 旁白：成班中學波友終於齊人喺 712 號房。雖然各自變化好大，但一埋位嗰份吵鬧感覺同十幾年前一模一樣。
- Gordon (smug)：「喂，聽講新娘個姊妹團有個 Model 級高冷美人叫 Diana 喎！我拍拖咁多年都要見識下世面先！」
- Marcus (cool)：「你收皮啦。你有女朋友喇！Abbie 如果聽到呢句，你下星期踢波應該要坐輪椅嚟。同埋我見人哋 Diana 連其他姊妹都未必理。」
- 森 (neutral)：「（默默燙緊衫）我執好晒五對花襟同開門利是袋啦……有邊個幫手搬個紙箱落樓下花車？」

→ 跳去：`a1_s08_gordon_vs_sam`

---

### [a1_s08_gordon_vs_sam] Gordon 推卸搬物資
背景：room_712 ｜ 出場：Gordon(left/angry)、森(right/neutral)

- Gordon (angry)：「搬重嘢流晒汗點見姊妹呀？一箱你搞掂啦。」
- 森 (neutral)：「……哦，好呀，我一個人應該都得。」
- 男主角：（睇住森一個人準備托一大箱嘢，我應該點做？）

**[選項]**
1. 即刻行埋去：「森，我同你一齊搬！」
   - 效果：數值 體力: -14, 兄弟友誼: 6, 婚禮順利: 3, 主角心情(隱): 2 ｜ 好感 森: 12, Gordon: -3 ｜ 旗標 helpedSamCarry: true
   - 跳去：`a1_s08b_carry_sam`
2. 用 Marcus 式話術氹 Gordon：「啲姊妹最鍾意大隻搬重嘢嘅男人喎。」
   - 效果：數值 婚禮順利: 3, 兄弟友誼: 3, 主角心情(隱): 2 ｜ 好感 Marcus: -5, Gordon: 5, 森: 6
   - 跳去：`a1_s08b_carry_gordon`
3. 扮睇手機置身事外，慳返啲體力
   - 效果：數值 兄弟友誼: -11, 婚禮順利: -8, 新郎不滿(隱): 6 ｜ 好感 森: -10, 阿軍: -5
   - 跳去：`a1_s08b_carry_skip`

---

### [a1_s08b_carry_sam] 拍住上搬紙箱
背景：room_712 ｜ 出場：森(center/happy)

- 森 (happy)：「唔該晒你！兩個人搬快好多。」

→ 跳去：`a1_s09_corridor_choice`

---

### [a1_s08b_carry_gordon] Gordon 即刻上鉤
背景：room_712 ｜ 出場：Gordon(left/smug)、森(right/happy)

- Gordon (smug)：「係咩？咁又係，等我露兩手先！」

→ 跳去：`a1_s09_corridor_choice`

---

### [a1_s08b_carry_skip] 氣氛有少少尷尬
背景：room_712 ｜ 出場：森(center/sad)

- 男主角：（森自己一個默默托起個大紙箱行出門口，氣氛有少少尷尬。）

→ 跳去：`a1_s09_corridor_choice`

---

### [a1_s09_corridor_choice] 走廊・初遇姊妹團
背景：corridor ｜ 出場：（無）

- 旁白：落樓下前仲有十分鐘空檔。你行出走廊透下氣，順便睇下姊妹團嗰邊準備成點。
- 旁白：遠處見到三個唔同方向都有動靜——你只夠時間行去一個位：

**[選項]**
1. 行去左邊：高冷美人 Diana 獨自喺𨋢口睇住一堆重袋
   - 跳去：`a1_s10_meet_diana`
2. 行去中間：Alexis 好似跌晒一地花瓣
   - 跳去：`a1_s11_meet_alexis_onnie`
3. 行去右邊：氣氛擔當 Momo 自己一個企喺窗邊發呆
   - 跳去：`a1_s12_meet_momo`

---

### [a1_s10_meet_diana] 走廊初遇・Diana
背景：corridor ｜ 出場：Diana(center/cool)

- 旁白：真人果然有幾分 Model 氣場。Diana 一身鼠尾草綠色姊妹裙，面無表情咁企喺兩袋道具隔離。
- Diana (cool)：「唔該，如果你係兄弟團，呢兩袋花球要攞去新娘房。」

**[選項]**
1. 正正經經幫手拎：「冇問題，我即刻幫你送過去。」
   - 效果：數值 姊妹印象(隱): 10, 婚禮順利: 3, 體力: -5, 心動值: 5 ｜ 好感 Diana: 8 ｜ 旗標 sisterHelp: true
   - 跳去：`a1_s13_groom_check`
2. 忍唔住撩佢兩句：「我係兄弟團之{player}，而家即刻幫靚靚姊妹送花先！」
   - 效果：數值 姊妹印象(隱): -15, 主角心情(隱): 5 ｜ 好感 Diana: -12 ｜ 旗標 dianaFlirtStrike: true
   - 跳去：`a1_s10_diana_cold`

---

### [a1_s10_diana_cold] 食咗一記高冷白眼
背景：corridor ｜ 出場：Diana(center/cool)

- Diana (cool)：「唔該兄弟團之{player}。」
- 男主角：（……好 cool 呀。但起碼有交流呀）

→ 跳去：`a1_s13_groom_check`

---

### [a1_s11_meet_alexis_onnie] 走廊初遇・Alexis、Onnie 與 Jenny
背景：corridor ｜ 出場：Alexis(left/flustered)、Onnie(center/neutral)、Jenny(right/angry)

- Alexis (flustered)：「死火啦！我個袋穿咗，啲花瓣跌晒落地⋯⋯」
- Jenny (angry)：「頂，叫咗你唔好咁論盡㗎啦！Onnie 你睇緊咩流程啫，連個袋都唔檢查？」
- Onnie (neutral)：「（強忍微笑）唔緊要啦 Jenny，而家執返咪得囉。Alexis 唔好緊張。」
- 男主角：（呢兩個姊妹表面笑住，實質火藥味濃到爆炸⋯⋯）

**[選項]**
1. 踎低默默幫 Alexis 執返花瓣，唔好理兩個鬧交
   - 效果：數值 姊妹印象(隱): 10, 婚禮順利: 3, 體力: -5, 主角心情(隱): 2, 心動值: 5 ｜ 好感 Alexis: 12, Onnie: 8 ｜ 旗標 sisterHelp: true
   - 跳去：`a1_s13_groom_check`
2. 講句爛笑話打圓場：「當提早綵排撒花囉！」
   - 效果：數值 姊妹印象(隱): -5, 主角心情(隱): 2 ｜ 好感 Jenny: 4, Onnie: -5
   - 跳去：`a1_s13_groom_check`

---

### [a1_s12_meet_momo] 走廊初遇・Momo 嘅反差
背景：corridor ｜ 出場：Momo(center/sad)
【本場效果】旗標 momoChat: true, sisterHelp: true

- 旁白：窗邊企住個細細粒嘅女仔，望住手機屏幕靜靜地發呆，眼神有少少疲倦同惹人憐憫。
- 旁白：一聽到你腳步聲，佢竟然喺半秒內切換成超燦爛笑容：
- Momo (happy)：「哈囉哈囉！你係兄弟團呀嘛？我係 Momo！陣間接新娘記得大聲啲喎，我負責睇氣氛㗎——喂呢兩袋紙巾可唔可以順便幫我拎？」
- 男主角：（呢位姊妹能量真係超高）

**[選項]**
1. 輕聲回覆：「OK！等我幫你啦！」
   - 效果：數值 姊妹印象(隱): 5, 主角心情(隱): 3, 心動值: 3 ｜ 好感 Momo: 5 ｜ 旗標 momoQuietNoticed: true
   - 跳去：`a1_s12b_momo_reply`
2. 配合佢講笑：「收到！Momo 小姐講乜都照做！」
   - 效果：數值 姊妹印象(隱): 6, 心動值: 10 ｜ 好感 Momo: 10
   - 跳去：`a1_s12b_momo_reply`
3. 開心地回覆：「好在有氣氛擔當，陣間靠你喇！」
   - 效果：數值 姊妹印象(隱): 5, 主角心情(隱): 2, 心動值: 5 ｜ 好感 Momo: 5 ｜ 旗標 momoQuietNoticed: true
   - 跳去：`a1_s12b_momo_reply`

---

### [a1_s12b_momo_reply] Momo 燦爛一笑
背景：corridor ｜ 出場：Momo(center/happy)

- Momo (happy)：「哈哈，多謝你呀！咁陣間接新娘門口見啦！」

→ 跳去：`a1_s13_groom_check`

---

### [a1_s13_groom_check] 出發前・新郎私下對話
背景：room_712 ｜ 出場：新郎(center/neutral)

- 旁白：返到 712 號房，準備落去接新娘之前，新郎行埋嚟叫住你。

→ 條件跳轉：`(state.hidden.groomDissatisfaction >= 20 ? 'a1_s13_groom_cold' : 'a1_s13_groom_warm')`

---

### [a1_s13_groom_warm] 波友之間嘅真心話
背景：room_712 ｜ 出場：新郎(center/happy)
【本場效果】數值 兄弟友誼: 3, 主角心情(隱): 3, 新郎不滿(隱): -5 ｜ 好感 新郎: 8

- 男主角：「唔係仲緊張嘛？」
- 新郎 (flustered)：「哈哈⋯」
- 男主角：「今日你最緊要係娶到老婆先！唔好諗咁多啦！」
- 新郎 (happy)：「哈哈，咁今日就靠晒你哋班中學死黨啦！」

→ 跳去：`a1_s14_ahgwan_tip`

---

### [a1_s13_groom_cold] 新郎臉色唔太好
背景：room_712 ｜ 出場：新郎(center/angry)
【本場效果】數值 主角心情(隱): -9

- 新郎 (angry)：「{player}，一陣接新娘同斟茶，你醒神啲，唔好再出錯啦。」
- 男主角：（……語氣真係凍咗唔少，之後嘅行程一定要補救返。）

→ 跳去：`a1_s14_ahgwan_tip`

---

### [a1_s14_ahgwan_tip] 阿軍嘅細心觀察
背景：room_712 ｜ 出場：阿軍(center/neutral)
【本場效果】好感 阿軍: 4

- 阿軍 (neutral)：「{player}，我頭先落去拎咖啡嗰陣留意到——伴娘 Onnie 同 Jenny 講嘢句句有骨，陣間接新娘記得小心睇風向。」
- 阿軍 (happy)：「同埋唔好畀 Gordon 搶晒鏡做啲尷尬嘢，陣間靠你同 Marcus 壓住場！」

→ 跳去：`a1_s15_gear_check`

---

### [a1_s15_gear_check] 出發前最後點齊裝備
背景：room_712 ｜ 出場：森(left/neutral)、Marcus(right/cool)

- 森 (neutral)：「開門利是、花襟、手花、飲用水……全部點齊晒！」
- Marcus (cool)：「各位，第一幕熱身完畢。跟住落嚟就係今日第一個大 Boss——新娘房門外。」

→ 跳去：`a1_s16_act1_end`

---

### [a1_s16_act1_end] 第一幕完・殺去新娘房！
背景：bridal_door ｜ 出場：新郎(center/happy)、Gordon(left/smug)、阿軍(right/happy)

- 旁白：五個西裝骨骨嘅男人浩浩蕩蕩出發去新娘房。門後已經傳來姊妹團嘅笑聲同尖叫聲……
- 旁白：【第一幕《兄弟團集合》完成！即將進入第二幕《接新娘》】

→ 跳去：`a2_s01_brother_talk`

---

================================================================
## 第二幕・接新娘（共 26 場・act2.js）
================================================================

### [a2_s01_brother_talk] 新娘房門前・Brother Talk
背景：bridal_door ｜ 出場：Gordon(left/smug)、新郎(center/happy)、Marcus(right/cool)

- 旁白：【第二幕・接新娘】酒店 12 樓走廊，距離開門仲有五分鐘。
- 旁白：五個男人圍成一個細圈，開戰前純吹水 Brother Talk：
- Gordon (smug)：「真係好耐無試過咁齊人，都唔知上次係幾時。」

**[選項]**
1. 「咪係阿軍去加拿大之前囉！」
   - 跳去：`a2_s01b_brother_talk_reply`
2. 「係咪機場個次，送阿軍機個次囉！」
   - 跳去：`a2_s01b_brother_talk_reply`
3. （沉默）
   - 跳去：`a2_s01b_brother_talk_reply`

---

### [a2_s01b_brother_talk_reply] 新娘房門前・重聚笑聲
背景：bridal_door ｜ 出場：阿軍(left/happy)、新郎(right/happy)

- 阿軍 (happy)：「邊有咁耐，個個都結婚我都係咁返嚟啦！」
- 新郎 (happy)：「結婚大日子梗係要返啦！」

→ 跳去：`a2_s02_door_standoff`

---

### [a2_s02_door_standoff] 門口對峙・Momo 同 Jenny
背景：bridal_door ｜ 出場：Momo(left/happy)、Marcus(center/cool)、Jenny(right/angry)

- 旁白：房門拉開一條罅！Momo 企正中間微笑揮手，但佢隔離嘅 Jenny 已經雙手叉腰面露殺氣。
- Momo (happy)：「歡迎各位兄弟！今日新娘好期待你哋嘅表現㗎，規矩簡單——過兩關、交利是、讀宣言！」
- Jenny (angry)：「咪講咁多廢話啦，總之邊個兄弟 hea 玩，開門利是即時加倍！唔好以為著套西裝就過到骨呀！」
- Marcus (cool)：「（細聲）好似真係要認真⋯」

→ 跳去：`a2_s02b_stand_position`

---

### [a2_s02b_stand_position] 玩遊戲前・你想企邊個位？
背景：bridal_door ｜ 出場：Gordon(left/smug)、森(right/neutral)

- 旁白：準備開始接新娘遊戲，五位兄弟要排隊企好位，新娘喺房入面開緊手機直播。你想企邊？

**[選項]**
1. 企最前排 C 位（近姊妹團，鏡頭最清晰）
   - 效果：數值 姊妹印象(隱): 6, 婚禮順利: 2, 體力: -4 ｜ 好感 Momo: 4, Diana: 3 ｜ 旗標 gamePosition: 'front'
   - 跳去：`a2_s03_game1_dance`
2. 企新郎隔離（穩陣照應，方便隨時救場）
   - 效果：數值 婚禮順利: 3, 兄弟友誼: 3, 新郎不滿(隱): -4 ｜ 好感 新郎: 5 ｜ 旗標 gamePosition: 'middle'
   - 跳去：`a2_s03_game1_dance`
3. 縮去後排企森同阿軍隔離（低調省體力）
   - 效果：數值 體力: -2, 兄弟友誼: 4, 姊妹印象(隱): -4 ｜ 好感 森: 5, 阿軍: 4 ｜ 旗標 gamePosition: 'back'
   - 跳去：`a2_s03_game1_dance`

---

### [a2_s03_game1_dance] Game 1・女團舞挑戰
背景：bridal_door ｜ 出場：Onnie(left/happy)、Momo(center/happy)、Jenny(right/smug)

- Momo (happy)：「第一關！兄弟團要一齊跟住音樂跳呢隻超洗腦女團舞，新娘喺房入面開住直播睇實你哋㗎！」
- 男主角：（音樂一響，森即刻僵硬似機械人，Gordon 已經開始除西裝褸。我應該幾落力跳？）

**[選項]**
1. 豁出去跳到爆汗！連表情管理都做足
   - 效果：數值 姊妹印象(隱): 12, 婚禮順利: 4, 體力: -18, 主角心情(隱): 3 ｜ 好感 Onnie: 6, Momo: 8, 新郎: 4 ｜ 旗標 danceEffort: 'hard'
2. 正常配合跳齊基本動作（穩陣交差）
   - 效果：數值 兄弟友誼: 3, 姊妹印象(隱): 5, 婚禮順利: 3, 體力: -6 ｜ 好感 Onnie: 3 ｜ 旗標 danceEffort: 'mid'
   - 跳去：`a2_s04_dance_mid`
3. 企喺後排 hea 跳兼扮扭傷腳偷懶
   - 效果：數值 兄弟友誼: -11, 姊妹印象(隱): -12, 婚禮順利: -10, 新郎不滿(隱): 12, 主角心情(隱): -6 ｜ 好感 Jenny: -8, Onnie: -6 ｜ 旗標 danceEffort: 'lazy'
   - 跳去：`a2_s04_dance_lazy`

---

### [a2_s04_dance_hard] 爆汗神演出・姊妹團狂叫
背景：bridal_door ｜ 出場：Momo(left/happy)、Alexis(right/happy)
【本場效果】數值 兄弟友誼: 6

- 旁白：你一個轉身加單眼派心，走廊即刻爆發尖叫！房入面嘅新娘笑到喺直播畫面拍爛張床。
- Momo (happy)：「嘩！呢位兄弟簡直係 C 位出道啦！你跳得好過 BigBang 喎！」
- Alexis (happy)：「真係好落力……我都忍唔住笑到眼淚飆出嚟。」
- 男主角：（喘晒氣……但見到大家笑成咁，呢隻汗流得值！）

→ 跳去：`a2_s04b_thirsty_choice`

---

### [a2_s04_dance_steal_spotlight] C 位太搶鏡・Gordon 當場寸爆！
背景：bridal_door ｜ 出場：Gordon(left/angry)、新郎(right/angry)
【本場效果】數值 兄弟友誼: -10, 新郎不滿(隱): 10 ｜ 好感 Gordon: -6, 新郎: -6

- 旁白：你企正最前排 C 位跳到爆汗派心，姊妹團尖叫連連，但新郎反而完全被你遮住喺後面……
- Gordon (angry)：「你博咩啫，又唔係你結婚！搶晒新郎鏡好型咩？」
- 新郎 (angry)：「（勉強笑一笑，眼神有少少無奈）……係跳得幾落力嘅。」
- 男主角：（……太過火，搶咗老友風頭添。）

→ 跳去：`a2_s04b_thirsty_choice`

---

### [a2_s04_dance_mid] 穩陣過關・氣氛平穩
背景：bridal_door ｜ 出場：Onnie(left/happy)、阿軍(right/happy)

- Onnie (happy)：「唔錯唔錯，拍子都啱，算你哋五位兄弟夠合作！」
- 阿軍 (happy)：「（擦汗）好彩我喺加拿大有睇開 Kpop，勉強跟到兩步。」

→ 跳去：`a2_s04b_thirsty_choice`

---

### [a2_s04_dance_lazy] hea 跳被斷正
背景：bridal_door ｜ 出場：Jenny(left/angry)、新郎(right/angry)

- Jenny (angry)：「喂！後排嗰位，你腳軟定唔想幫兄弟呀？當新娘睇唔到咩！」
- 新郎 (angry)：「（壓低聲線）{player}，一場嚟到畀啲誠意得唔得？」
- 男主角：（……尷尬到想搵窿捐，姊妹團對我個印象明顯扣分。）

→ 跳去：`a2_s04b_thirsty_choice`

---

### [a2_s04b_thirsty_choice] 跳完舞好口渴・問邊個攞水？
背景：bridal_door ｜ 出場：（無）

- 旁白：跳完整隻舞，你喉嚨乾到就嚟冒煙，距離第二關仲有一分鐘空檔。你想問邊個攞水？

**[選項]**
1. 問企喺門邊嘅高冷美人 Diana 借水
2. 問捧住紙箱嘅 Alexis 攞水
3. 問揸住兩支飲品嘅 Momo 攞水
4. 返去搵伴郎森攞兄弟團後備水
   - 跳去：`a2_s04c_water_sam`

---

### [a2_s04c_water_sister_cool] 姊妹冷淡回應
背景：bridal_door ｜ 出場：Jenny(center/cool)
【本場效果】數值 體力: 2, 姊妹印象(隱): -4, 主角心情(隱): -4

- 旁白：你行埋去想同姊妹借水，對方明顯冷淡咗半拍。
- Jenny (cool)：「頭先跳舞你都冇乜點郁，點會咁快口渴呀？自己搵森攞水啦。」
- 男主角：（……原來頭先偷懶，真係全場姊妹都記住。）

→ 跳去：`a2_s05_gordon_showoff`

---

### [a2_s04c_water_diana] Diana 遞出細支礦泉水
背景：bridal_door ｜ 出場：Diana(center/cool)
【本場效果】數值 體力: 5, 姊妹印象(隱): 6, 心動值: 6, 主角心情(隱): 3 ｜ 好感 Diana: 8

- Diana (cool)：「（由手袋拎出一支未開封細支水）我有多。唔使咁客氣。」
- 男主角：（……雖然語氣淡淡，但原來佢都有留意到大家攰。）

→ 跳去：`a2_s05_gordon_showoff`

---

### [a2_s04c_water_alexis] Alexis 論盡遞水
背景：bridal_door ｜ 出場：Alexis(center/flustered)
【本場效果】數值 體力: 5, 姊妹印象(隱): 6, 心動值: 6, 主角心情(隱): 2 ｜ 好感 Alexis: 8

- Alexis (flustered)：「哦哦！我有我有——哎呀個樽蓋差啲跌落地！你快啲飲啦，唔好冷親。」
- 男主角：（雖然有啲論盡，但份心意真係好暖。）

→ 跳去：`a2_s05_gordon_showoff`

---

### [a2_s04c_water_momo] Momo 嘅冰凍飲品
背景：bridal_door ｜ 出場：Momo(center/happy)
【本場效果】數值 體力: 5, 姊妹印象(隱): 6, 心動值: 6, 主角心情(隱): 2 ｜ 好感 Momo: 8 ｜ 旗標 momoChat: true

- Momo (happy)：「哈哈！睇你跳到塊面紅晒，呢支冰水獎勵你㗎！記得下關繼續撐住場呀！」
- 男主角：（飲落嗰啖水特別涼，個心亦唔知點解鬆咗少少。）

→ 跳去：`a2_s05_gordon_showoff`

---

### [a2_s04c_water_sam] 森嘅萬能背囊
背景：bridal_door ｜ 出場：森(center/neutral)
【本場效果】數值 體力: 6, 婚禮順利: 2, 兄弟友誼: 4 ｜ 好感 森: 6

- 森 (neutral)：「（默默遞出支常溫水加紙巾）有寶礦力粉，要唔要順便飲？」
- 男主角：（伴郎嘅袋簡直係多啦 A 夢。）

→ 跳去：`a2_s05_gordon_showoff`

---

### [a2_s05_gordon_showoff] Gordon 搶鏡差啲撞跌道具
背景：bridal_door ｜ 出場：Gordon(left/smug)、Marcus(center/cool)、Diana(right/cool)

- 旁白：跳完舞，Gordon 仲未肯收科，突然喺 Diana 前做咗兩下單手掌上壓。
- Gordon (smug)：「點呀，表現夠唔夠好？運動細胞夠唔夠強先？」
- 旁白：姊妹團一齊畀咗個極冷淡嘅反應：「Wowww。」
- Marcus (cool)：「（搖頭）尷尬嘅標準示範。兄弟，你救唔救場？」

**[選項]**
1. 即刻拉 Gordon 返嚟：「好啦好啦留返啲力氣陣間搬嘢！」
   - 效果：數值 姊妹印象(隱): 6, 婚禮順利: 2, 兄弟友誼: 3 ｜ 好感 Diana: 5, Gordon: 2
   - 跳去：`a2_s06_game2_quiz`
2. 跟住起鬨吹口哨：「兄弟團好嘢！」
   - 效果：數值 姊妹印象(隱): -10, 婚禮順利: -6, 新郎不滿(隱): 6 ｜ 好感 Diana: -8, Gordon: 6
   - 跳去：`a2_s06_game2_quiz`
3. 跟住姊妹團畀反應：「Wowww」
   - 效果：數值 姊妹印象(隱): -5 ｜ 好感 Diana: -8, Gordon: 6
   - 跳去：`a2_s06_game2_quiz`
4. 沉默
   - 效果：數值 主角心情(隱): -3
   - 跳去：`a2_s06_game2_quiz`

---

### [a2_s06_game2_quiz] Game 2・新郎問答考驗
背景：bridal_door ｜ 出場：新郎(left/flustered)、Alexis(center/happy)、Jenny(right/angry)

- 旁白：第二關係快問快答！新郎好威咁一口氣答啱咗前兩題（「拍拖紀念日」同「新娘最怕嘅昆蟲」）。
- Alexis (happy)：「最後一題！新娘第一次同你去日本旅行，第一晚發現帶漏咗邊樣嘢？」
- 新郎 (flustered)：「（大腦當機，細聲求救）死火……我真係斷片啦！」
- 男主角：（呢一刻，我應該點幫新郎？）

**[選項]**
1. 保持沉默，由新郎自己諗
   - 效果：數值 婚禮順利: -10, 新郎不滿(隱): 6
   - 跳去：`a2_s07_quiz_silent`
2. 厚住面皮幫新郎向姊妹團求提示
   - 效果：數值 姊妹印象(隱): 10, 婚禮順利: 3, 兄弟友誼: 3, 新郎不滿(隱): -5 ｜ 好感 新郎: 6, Alexis: 5
   - 跳去：`a2_s07_quiz_beg`
3. 求其大聲講個答案救場：「係風筒呀！」
   - 效果：數值 婚禮順利: 2, 兄弟友誼: 3, 姊妹印象(隱): 6, 主角心情(隱): 2
   - 跳去：`a2_s07_quiz_bluff`

---

### [a2_s07_quiz_silent] 沉默十秒・時間到！
背景：bridal_door ｜ 出場：Marcus(left/cool)、Jenny(center/smug)、Momo(right/happy)

- 旁白：「十、九、八……時間到！」走廊空氣一度凝固。
- Marcus (cool)：「（求其大聲救場）係水壺呀！」
- Momo (happy)：「哈哈哈哈點會有人去日本帶水壺呀！」
- Jenny (smug)：「痴線，亂吹都唔好咁離譜啦，罰飲！」
- 旁白：雖然答錯咗，但全場爆笑到氣氛反而鬆咗唔少。

→ 跳去：`a2_s08_onnie_jenny_clash`

---

### [a2_s07_quiz_beg] Alexis 偷畀提示！
背景：bridal_door ｜ 出場：Alexis(left/flustered)、新郎(right/happy)

- 男主角：「各位姊妹，新郎緊張到失憶啦，畀個兩隻字提示救救命啦！」
- Alexis (flustered)：「（心軟細聲）……隱形。」
- 新郎 (happy)：「啊！係隱形眼鏡盒！！多謝兄弟、多謝姊妹！」

→ 跳去：`a2_s08_onnie_jenny_clash`

---

### [a2_s07_quiz_bluff] 「風筒」震撼全場
背景：bridal_door ｜ 出場：Jenny(left/smug)、Momo(right/happy)

- Momo (happy)：「哈哈哈哈點會有人去日本帶風筒呀，酒店咪有囉！」
- Jenny (smug)：「痴線，亂吹都唔好咁離譜啦，罰飲！」
- 旁白：雖然答錯咗，但全場爆笑到氣氛反而鬆咗唔少。

→ 跳去：`a2_s08_onnie_jenny_clash`

---

### [a2_s08_onnie_jenny_clash] Onnie 同 Jenny 嘅暗湧
背景：bridal_door ｜ 出場：Onnie(left/neutral)、Jenny(right/angry)

- 旁白：到最後講開門利是數目，兩個姊妹突然喺門口意見唔啱。
- Jenny (angry)：「佢哋頭先亂答，最少要 $8,888 先開門！Onnie 你唔好成日做老好人啦。」
- Onnie (neutral)：「（笑容僵硬）er...(細聲) Jenny，我係為流程著想。」
- 男主角：（呢個位係真係考情商……）

**[選項]**
1. 順住 Onnie 講：「開門梗係要誠意，兄弟我哋加碼到 $3,888 好唔好？」
   - 效果：數值 婚禮順利: 4, 姊妹印象(隱): 8, 新郎不滿(隱): 10, 兄弟友誼: -6 ｜ 好感 Onnie: 10, Jenny: -6, 新郎: -6
   - 跳去：`a2_s08b_groom_money`
2. 企硬幫新郎講價：「$1,888 已經好意頭啦，大家唔好傷和氣！」
   - 效果：數值 兄弟友誼: 6, 新郎不滿(隱): -6, 姊妹印象(隱): -10, 婚禮順利: -4 ｜ 好感 新郎: 6, Onnie: -6, Jenny: -6
   - 跳去：`a2_s08b_bargain_cold`
3. 沉默是金
   - 效果：數值 婚禮順利: -8, 兄弟友誼: 3 ｜ 好感 Marcus: 10
   - 跳去：`a2_s09_red_packet`
4. 大叫：「開門、開門、開門！」
   - 效果：數值 兄弟友誼: 3, 婚禮順利: 2, 姊妹印象(隱): -4
   - 跳去：`a2_s09_red_packet`

---

### [a2_s08b_groom_money] 新郎細聲黑面
背景：bridal_door ｜ 出場：新郎(center/angry)

- 新郎 (angry)：「（細聲）喂！啲錢係我出㗎，你唔問我一聲就幫我加碼？」
- 男主角：（……原來幫姊妹說話，新郎條氣未必順。）

→ 跳去：`a2_s09_red_packet`

---

### [a2_s08b_bargain_cold] 姊妹嫌孤寒
背景：bridal_door ｜ 出場：Jenny(left/angry)、Onnie(right/neutral)

- Jenny (angry)：「講價講到咁孤寒，你哋班兄弟真係好意思講出口？」

→ 跳去：`a2_s09_red_packet`

---

### [a2_s09_red_packet] 開門利是・好意頭成交
背景：bridal_door ｜ 出場：森(left/neutral)、Alexis(right/happy)

- 旁白：無論頭先門口點講，最後兩邊都係要睇實質誠意——
- 森 (neutral)：「利是袋我早就分好，一定啱心意。」
- Alexis (happy)：「好！收到好意頭！新郎準備好讀愛的宣言未呀？」

→ 跳去：`a2_s10_door_open`

---

### [a2_s10_door_open] 開門！新娘登場
背景：bridal_door ｜ 出場：新郎(left/happy)、新娘(center/happy)、Alexis(right/happy)
【本場效果】數值 主角心情(隱): 2, 婚禮順利: 2

- 旁白：新郎一口氣讀完愛的宣言，房門終於大開！著住褂皇嘅新娘紅住眼眶望住新郎，兩個大學拍拖多年嘅人終於喺呢一刻擁抱埋一齊。
- 新娘 (happy)：「（笑中帶淚）你今日頭先跳舞真係好核突，但我好開心。」
- 新郎 (happy)：「老婆，我哋返去向長輩斟茶啦！」
- Alexis (happy)：「（同 Onnie 抱一抱）中學 6D 鐵三角第一個嫁得出喇……」

→ 跳去：`a2_s11_act2_end`

---

### [a2_s11_act2_end] 第二幕完・轉場斟茶
背景：tea_room ｜ 出場：（無）

- 旁白：接新娘大功告成！一眾兄弟姊妹浩浩蕩蕩護送新人去套房向長輩斟茶。
- 旁白：【第二幕《接新娘》完成！即將進入第三幕《長輩斟茶》】

→ 跳去：`a3_s01_tea_arrive`

---

================================================================
## 第三幕・長輩斟茶（共 31 場・act3.js）
================================================================

### [a3_s01_tea_arrive] 酒店套房・斟茶準備
背景：tea_room ｜ 出場：新娘(left/happy)、Onnie(right/neutral)

- 旁白：【第三幕・長輩斟茶】客廳坐滿雙方長輩，氣氛溫馨又帶少少傳統儀式嘅緊張感。
- Onnie (neutral)：「兄弟團麻煩幫手維持下通道，一陣親戚要排隊影大合照同飲茶。」

→ 跳去：`a3_s02_red_umbrella`

---

### [a3_s02_red_umbrella] 突發・唔見咗紅傘同熱水！
背景：tea_room ｜ 出場：森(center/flustered)

- 森 (flustered)：「死火，把紅傘去咗邊呀？同埋保溫壺啲熱水都開始唔夠。」
- 男主角：（呢個時候正正需要有人跑腿……）

**[選項]**
1. 即刻自己衝落樓下搵紅傘
   - 效果：數值 體力: -15, 婚禮順利: 5, 兄弟友誼: 4 ｜ 好感 森: 8, 新郎: 4
   - 跳去：`a3_s03_alexis_tray_crisis`
2. 留低幫手斟熱水，叫 Gordon 落去跑腿：「你跑得最快嘛！」
   - 效果：數值 婚禮順利: 3, 兄弟友誼: -7 ｜ 好感 Gordon: -10
   - 跳去：`a3_s03_alexis_tray_crisis`
3. 責怪阿森：「你唔係負責睇住啲物資咩？快啲去搵返把紅傘啦，我哋都唔知放喺邊。」
   - 效果：數值 婚禮順利: -8, 姊妹印象(隱): -10, 兄弟友誼: -7 ｜ 好感 森: -10
   - 跳去：`a3_s03_alexis_tray_crisis`

---

### [a3_s03_alexis_tray_crisis] Alexis 笨拙茶盤危機！
背景：tea_room ｜ 出場：Alexis(left/flustered)、Onnie(center/neutral)、Jenny(right/angry)

- 旁白：輪到第二批長輩，Alexis 捧住一盤裝滿蓮子紅棗茶嘅茶杯行出嚟，腳下一個踉蹌——
- Alexis (flustered)：「哎呀呀呀！我隻手震呀……差啲成盤茶傾落新娘條裙度！」
- Jenny (angry)：「（壓低聲但全場聽到）又係你，真係論盡到頂點。」
- Onnie (neutral)：「（深呼吸）Alexis 慢慢企穩，放低畀我。」

**[選項]**
1. 即刻幫 Alexis 接實茶盤，細聲講：「唔使驚。」
   - 效果：數值 姊妹印象(隱): 10, 婚禮順利: 5, 體力: -5, 主角心情(隱): 2, 心動值: 6 ｜ 好感 Alexis: 12, Onnie: 8
   - 跳去：`a3_s04_help_alexis`
2. 企喺隔離，交畀 Onnie 處理
   - 效果：數值 婚禮順利: 5 ｜ 好感 Onnie: 8
   - 跳去：`a3_s04_help_sam`
3. 接住茶盤乘機講：「手震唔緊要，拖住我就定啦。」
   - 效果：數值 姊妹印象(隱): -20, 新郎不滿(隱): 10, 婚禮順利: 5, 體力: -5, 主角心情(隱): 2 ｜ 好感 Alexis: -12, Onnie: -15 ｜ 旗標 scumbagStrike: true
   - 跳去：`a3_s04_flirt_alexis`

---

### [a3_s04_help_alexis] 穩住全場・Alexis 鬆一口氣
背景：tea_room ｜ 出場：Alexis(left/happy)、Momo(right/happy)

- Alexis (happy)：「呼……多謝你呀！如果頭先真係淋濕新娘條裙，我應該會內疚成世。」
- Momo (happy)：「（遠處點頭）兄弟做到嘢。」

→ 跳去：`a3_s04b_gold_label`

---

### [a3_s04_help_sam] Onnie 穩住茶盤
背景：tea_room ｜ 出場：Alexis(left/happy)、Onnie(right/happy)

- Alexis (happy)：「呼……多謝你呀！如果頭先真係淋濕新娘條裙，我應該會內疚成世。」
- Onnie (happy)：「無事啦，慢慢放低就得，唔使緊張！」

→ 跳去：`a3_s04b_gold_label`

---

### [a3_s04_flirt_alexis] 全場結冰・臭朵警告！
背景：tea_room ｜ 出場：Onnie(left/angry)、Alexis(center/flustered)、Jenny(right/angry)

- Alexis (flustered)：「（嚇到退後一步）呃……唔使啦，我自己得……」
- Onnie (angry)：「兄弟，你搞咩呀？」
- Jenny (angry)：「嘩，你同 Gordon 原來同一類人嚟㗎？嘔心。」
- 男主角：（完蛋……「臭朵」兩個字好似已經寫咗喺我額頭上面。）

→ 跳去：`a3_s04b_gold_label`

---

### [a3_s04b_gold_label] 地下執到「新娘舅父」貼紙
背景：tea_room ｜ 出場：（無）

- 旁白：你行過沙發邊，發現地下跌咗一個細細張貼紙，上面寫住「新娘舅父」——應該係原本貼喺金器盒上面作識別用嘅！
- 男主角：（呢啲貼紙一唔見就好易搞亂邊個送邊套金器……交畀邊位姊妹處理好？）

**[選項]**
1. 交畀 Alexis
   - 效果：數值 婚禮順利: 3, 姊妹印象(隱): 4 ｜ 好感 Alexis: 8
   - 跳去：`a3_s04c_label_alexis`
2. 交畀 Diana
   - 效果：數值 婚禮順利: 3, 姊妹印象(隱): 4 ｜ 好感 Diana: 8
   - 跳去：`a3_s04c_label_diana`
3. 交畀 Momo
   - 效果：數值 婚禮順利: 2, 姊妹印象(隱): 4, 心動值: 4 ｜ 好感 Momo: 8 ｜ 旗標 momoChat: true, sisterHelp: true
   - 跳去：`a3_s04c_label_momo`
4. 交畀 Jenny
   - 效果：數值 婚禮順利: 2, 姊妹印象(隱): 2 ｜ 好感 Jenny: 8
   - 跳去：`a3_s04c_label_jenny`

---

### [a3_s04c_label_alexis] Alexis 即刻貼返好
背景：tea_room ｜ 出場：Alexis(center/happy)

- Alexis (happy)：「嘩！好彩你執到呀，差啲就亂晒邊盒係舅父送嘅！」

→ 跳去：`a3_s05_elder_questions`

---

### [a3_s04c_label_diana] Diana 妥善收好
背景：tea_room ｜ 出場：Diana(center/cool)

- Diana (cool)：「唔該，我幫你貼返上金器盒面。」

→ 跳去：`a3_s05_elder_questions`

---

### [a3_s04c_label_momo] Momo 讚你眼利
背景：tea_room ｜ 出場：Momo(center/happy)

- Momo (happy)：「哇你咁眼利嘅！一陣我交返畀 Onnie 記低佢，唔該晒！」

→ 跳去：`a3_s05_elder_questions`

---

### [a3_s04c_label_jenny] Jenny 接過貼紙
背景：tea_room ｜ 出場：Jenny(center/neutral)

- Jenny (neutral)：「算你細心，陣間搞亂金器盒又畀長輩話。」

→ 跳去：`a3_s05_elder_questions`

---

### [a3_s05_elder_questions] 長輩連環靈魂拷問
背景：tea_room ｜ 出場：Marcus(center/cool)

- 旁白：啱啱企定，新郎嘅三姨婆已經笑眯眯咁拉住你隻手：「後生仔幾靚仔喎，拍拖未呀？幾時輪到你擺酒？」
- Marcus (cool)：「（喺隔離忍笑）歡迎來到香港婚禮嘅真正高難度關卡。」

**[選項]**
1. 笑笑口敷衍過關：「姨婆我努力緊啦，你今日條絲巾好靚呀！」
   - 效果：數值 婚禮順利: 3, 主角心情(隱): 2
   - 跳去：`a3_s06_pantry_clash`
2. 轉移火力指向隔離：「Gordon 準備求婚啦，問佢啦！」
   - 效果：數值 主角心情(隱): 3, 兄弟友誼: -7 ｜ 好感 Gordon: -4
   - 跳去：`a3_s06_pantry_clash`
3. 笑笑口敷衍過關：「哈哈…」
   - 效果：數值 婚禮順利: 3, 主角心情(隱): -3
   - 跳去：`a3_s06_pantry_clash`
4. 乘機 chok 下姊妹感情狀態：「有無姊妹都係未拍拖呀，可以一齊過嚟答！」
   - 效果：數值 姊妹印象(隱): -20, 主角心情(隱): 2
   - 跳去：`a3_s05b_elder_chok_cold`
5. 主動幫手維持秩序，催促三姨婆同親戚快啲排隊影相
   - 效果：數值 婚禮順利: -8, 新郎不滿(隱): 10 ｜ 好感 新郎: -6
   - 跳去：`a3_s05b_elder_rush_backfire`

---

### [a3_s05b_elder_rush_backfire] 催長輩反效果
背景：tea_room ｜ 出場：（無）

- 旁白：新娘爸爸行埋嚟輕輕拍你膊頭提醒：「後生仔，自己人嚟㗎，唔好似旅行團導遊咁催老人家啦！」
- 男主角：（……原來太趕住推進度，反而得罪咗長輩同新郎。）

→ 跳去：`a3_s06_pantry_clash`

---

### [a3_s05b_elder_chok_cold] 姊妹集體零反應
背景：tea_room ｜ 出場：Onnie(left/angry)、Jenny(right/angry)

- 旁白：隔離幾個姊妹即刻擰轉面扮聽唔到，Onnie 冷冷望咗你一眼，連空氣都靜咗兩秒。
- 男主角：（……好似講錯嘢添。）

→ 跳去：`a3_s06_pantry_clash`

---

### [a3_s06_pantry_clash] 茶水間門外・意外聽到
背景：corridor ｜ 出場：Onnie(left/angry)、Jenny(right/angry)

- 旁白：你行過茶水間門口，唔小心聽到 Onnie 同 Jenny 壓低把聲喺度爭執：
- Jenny (angry)：「Onnie 你咪再當自己聖人啦！有啲嘢我講得直係事實！」
- Onnie (angry)：「你可以講得直，但今日係新娘大日子，可唔可以收斂少少你把口？」
- 男主角：（呢兩個中學女校同學，真係積怨已久⋯⋯）

**[選項]**
1. 輕輕敲門扮唔知：「兩位姊妹，新郎催影大合照啦！」
   - 效果：數值 婚禮順利: 4, 姊妹印象(隱): -4 ｜ 好感 Onnie: 6, Jenny: -10
   - 跳去：`a3_s06b_pantry_jenny`
2. 即刻退後兩步當無聽到
   - 效果：數值 婚禮順利: -6, 主角心情(隱): 2
   - 跳去：`a3_s06b_pantry_delay`
3. 繼續偷聽，了解更多詳情
   - 效果：數值 主角心情(隱): 2 ｜ 旗標 knowsGirlsSchoolSecret: true
   - 跳去：`a3_s06b_girls_school_secret`

---

### [a3_s06b_pantry_jenny] 被打斷嘅火藥味
背景：corridor ｜ 出場：Onnie(left/neutral)、Jenny(right/angry)

- Jenny (angry)：「喂，你企喺門口偷聽咗幾耐呀？」
- Onnie (neutral)：「算啦 Jenny，出返去影大合照先。」

→ 跳去：`a3_s06c_tea_sister_hub`

---

### [a3_s06b_pantry_delay] 拖慢大合照流程
背景：corridor ｜ 出場：（無）

- 旁白：你靜靜退開咗，結果佢哋兩個喺茶水間再爭執咗十分鐘，大合照流程足足拖慢咗一截。

→ 跳去：`a3_s06c_tea_sister_hub`

---

### [a3_s06b_girls_school_secret] 女校舊怨・暗湧嘅真相
背景：corridor ｜ 出場：Onnie(left/sad)、Jenny(right/angry)

- Jenny (angry)：「中學嗰陣你哋就扮好人，我講真說話永遠都係最乞人憎嗰個！」
- Onnie (sad)：「……只係你每次講完嘢大家都唔識點接。」
- 男主角：（原來佢哋面和心不和嘅原因，係由中學時期一直積落嚟⋯⋯）

→ 跳去：`a3_s06c_tea_sister_hub`

---

### [a3_s06c_tea_sister_hub] 斟茶空檔・幫邊位姊妹手？
背景：tea_room ｜ 出場：（無）

- 旁白：第二輪斟茶同影相之間有五分鐘空檔，見到各位姊妹都各自忙緊。你想行過去幫邊個？

**[選項]**
1. 幫高冷美人 Diana 睇住放滿龍鳳鈪嘅金飾盒
   - 跳去：`a3_s06d_help_diana`
2. 幫 Alexis 按順序執齊長輩派嘅利是封
   - 跳去：`a3_s06d_help_alexis`
3. 幫 Momo 舉手機影幾張自然花絮相
   - 跳去：`a3_s06d_help_momo`
4. 留低幫森執拾空茶杯
   - 效果：數值 婚禮順利: 3, 兄弟友誼: 4 ｜ 好感 森: 6
   - 跳去：`a3_s07_ahgwan_gate`

---

### [a3_s06d_help_diana] 守住金飾盒・Diana 嘅微笑
背景：tea_room ｜ 出場：Diana(center/cool)
【本場效果】數值 婚禮順利: 3, 姊妹印象(隱): 6, 心動值: 6 ｜ 好感 Diana: 10 ｜ 旗標 sisterHelp: true

- Diana (cool)：「唔該。睇住咁貴重嘅金飾我都有啲驚。」
- 男主角：（佢今日難得多講咗兩句，應該算唔錯嘅進展！）

→ 跳去：`a3_s07_ahgwan_gate`

---

### [a3_s06d_help_alexis] 整齊利是封・Alexis 大感激
背景：tea_room ｜ 出場：Alexis(center/happy)
【本場效果】數值 婚禮順利: 3, 姊妹印象(隱): 6, 心動值: 6, 主角心情(隱): 3 ｜ 好感 Alexis: 10 ｜ 旗標 sisterHelp: true

- Alexis (happy)：「嘩，你寫字好整齊呀！咁樣新娘今晚點數就唔會亂啦，真係好多謝你！」

→ 跳去：`a3_s07_ahgwan_gate`

---

### [a3_s06d_help_momo] 花絮鏡頭・Momo 偷影返你
背景：tea_room ｜ 出場：Momo(center/happy)
【本場效果】數值 婚禮順利: 2, 姊妹印象(隱): 6, 心動值: 6, 主角心情(隱): 2 ｜ 好感 Momo: 10 ｜ 旗標 momoChat: true, sisterHelp: true

- Momo (happy)：「企定唔好郁呀——幫你影低張認真幫手嘅花絮相，陣間晚宴嗰陣 send 返畀你睇！」
- 男主角：（唔知點解，被佢咁近影咗一張相，塊面有少少熱。）

→ 跳去：`a3_s07_ahgwan_gate`

---

### [a3_s07_ahgwan_gate] 短暫喘氣
背景：balcony_view ｜ 出場：（無）

- 旁白：忙完一輪，你走出走廊伸一伸懶腰。

→ 條件跳轉：`((state.affinity.ahgwan || 0) >= 60 ? 'a3_s07_ahgwan_nostalgia' : 'a3_s08_gordon_balcony')`

---

### [a3_s07_ahgwan_nostalgia] 窗邊・阿軍嘅真心話
背景：balcony_view ｜ 出場：阿軍(center/neutral)

- 旁白：阿軍企喺露台邊望住樓下街景，回想起頭先屋入面啲長輩連環拷問，突然有感而發。
- 阿軍 (neutral)：「喺加拿大嗰邊，咩都靜好多。香港呢種又逼又嘈、親戚又問左問右嘅氣氛……有時都好掛住。」

**[選項]**
1. 「你下次返香港，隨時約班兄弟出嚟踢波！」
   - 效果：數值 兄弟友誼: 4, 主角心情(隱): 2 ｜ 好感 阿軍: 10
   - 跳去：`a3_s08_gordon_balcony`
2. 「係呀，雖然有時嘈到頭痛，但好過無人理。」
   - 效果：數值 兄弟友誼: 4, 主角心情(隱): 2 ｜ 好感 阿軍: 5
   - 跳去：`a3_s08_gordon_balcony`
3. 「係呀，加拿大又貴又要畀 Tips，都係香港好。」
   - 效果：數值 兄弟友誼: -7, 主角心情(隱): 2 ｜ 好感 阿軍: -10
   - 跳去：`a3_s08_gordon_balcony`

---

### [a3_s08_gordon_balcony] 露台・Gordon 偷懶自拍
背景：balcony_view ｜ 出場：Gordon(center/smug)

- 旁白：轉角見到 Gordon 企喺露台偷懶，一邊舉手機擺 Pose 自拍，一邊敷衍覆緊佢拍拖多年女友嘅短訊。
- Gordon (smug)：「陣間午飯之後係咪去邊度外拍呀？」

**[選項]**
1. 西九
   - 效果：數值 兄弟友誼: 3, 姊妹印象(隱): 6, 婚禮順利: 2 ｜ 好感 Gordon: 4, Onnie: 4
   - 跳去：`a3_s08b_gordon_wk_right`
2. 香港公園
   - 效果：數值 婚禮順利: -6
   - 跳去：`a3_s08b_gordon_wk_wrong`
3. 藝術館門外
   - 效果：數值 婚禮順利: -6
   - 跳去：`a3_s08b_gordon_wk_wrong`

---

### [a3_s08b_gordon_wk_right] 答啱西九文化區
背景：balcony_view ｜ 出場：Gordon(center/smug)

- Gordon (smug)：「啱！西九文化區！等陣去到一定要影返輯靚相！」

→ 跳去：`a3_s09_impression_check`

---

### [a3_s08b_gordon_wk_wrong] 記錯外拍地點
背景：balcony_view ｜ 出場：Gordon(left/flustered)、Onnie(right/angry)

- Onnie (angry)：「（經過）係西九文化區呀！唔好記錯地點帶錯隊！」

→ 跳去：`a3_s09_impression_check`

---

### [a3_s09_impression_check] 斟茶完畢・姊妹團風向
背景：tea_room ｜ 出場：（無）

- 旁白：斟茶儀式終於順順利利進入尾聲。你行過去幫手收拾利是封同空杯，感受到姊妹團望住你嘅眼神——

→ 條件跳轉：`(state.hidden.bridesmaidImpression >= 55 ? 'a3_s09_warm' : 'a3_s09_cold')`

---

### [a3_s09_warm] 姊妹團主動遞水
背景：tea_room ｜ 出場：Momo(center/happy)
【本場效果】數值 體力: 5, 主角心情(隱): 2 ｜ 好感 Momo: 5, Onnie: 4

- Momo (happy)：「喂兄弟！你今日真係好幫得手喎！」

→ 跳去：`a3_s10_act3_end`

---

### [a3_s09_cold] 冷淡對待
背景：tea_room ｜ 出場：Onnie(center/neutral)
【本場效果】數值 主角心情(隱): -6

- Onnie (neutral)：「唔該，放低啲杯喺度得㗎啦。」
- 男主角：（語氣明顯保持距離……睇嚟要靠下午嘅表現追返分。）

→ 跳去：`a3_s10_act3_end`

---

### [a3_s10_act3_end] 第三幕完・終於有得食午飯！
背景：room_712 ｜ 出場：（無）

- 旁白：個肚終於打晒鼓。距離下午外拍仲有唔多唔少四十五分鐘，返去新郎房食外賣飯盒補充能量！
- 旁白：【第三幕《長輩斟茶》完成！即將進入第四幕《午膳》】

→ 跳去：`a4_s01_lunch_arrive`

---

================================================================
## 第四幕・午膳（共 24 場・act4.js）
================================================================

### [a4_s01_lunch_arrive] 新郎房・外賣飯盒時間
背景：lunch_room ｜ 出場：阿軍(center/happy)

- 旁白：【第四幕・午膳】忙完一整個朝早，大夥兒返到新郎房（712 號房）抖一抖，準備開飯食外賣飯盒。
- 阿軍 (happy)：「嘩，冷氣終於凍返晒！森話外賣同下午外拍物資啱啱送到樓下大堂。」

→ 跳去：`a4_s01b_downstairs_help`

---

### [a4_s01b_downstairs_help] 落唔落樓下幫手拎飯盒同物資？
背景：lunch_room ｜ 出場：森(center/neutral)

- 森 (neutral)：「外賣有成二十個飯盒加幾袋凍飲，有邊個落去幫我手推上嚟？」
- 男主角：（雙腳其實已經好攰……落唔落樓下幫手好？）

**[選項]**
1. 「走！我陪你落樓下幫手搬上嚟！」
   - 效果：數值 體力: -12, 婚禮順利: 4, 兄弟友誼: 3, 姊妹印象(隱): 6, 主角心情(隱): 3 ｜ 好感 森: 8, Onnie: 4 ｜ 旗標 helpedLunchPickup: true
   - 跳去：`a4_s01c_help_yes`
2. 「唔好意思，我喺房睇住啲嘢順便抖兩分鐘先……」
   - 效果：數值 體力: 6, 婚禮順利: -6, 新郎不滿(隱): 4 ｜ 好感 森: -4 ｜ 旗標 helpedLunchPickup: false
   - 跳去：`a4_s01c_help_no`
3. 推 Marcus 出去：「本身安排你嘅崗位就係體力勞動啦」
   - 效果：數值 兄弟友誼: -6, 主角心情(隱): 2 ｜ 好感 Marcus: -8 ｜ 旗標 helpedLunchPickup: false
   - 跳去：`a4_s01c_help_marcus`

---

### [a4_s01c_help_marcus] Marcus 記低呢筆數
背景：lunch_room ｜ 出場：Marcus(center/cool)

- Marcus (cool)：「好呀，呢筆數我記喺晚宴致辭度！」
- 男主角：（……睇嚟陣間晚宴要小心啲佢把口。）

→ 跳去：`a4_s02_lunch_menu`

---

### [a4_s01c_help_yes] 樓下大堂・順利推齊飯盒
背景：hotel_lobby ｜ 出場：森(left/happy)、Onnie(right/happy)

- 森 (happy)：「唔該晒，兩個人一車搞掂快好多！」
- Onnie (happy)：「（經過點頭）你真係每次有重嘢都肯出手，抵讚。」

→ 跳去：`a4_s02_lunch_menu`

---

### [a4_s01c_help_no] 留喺新郎房攤一陣
背景：lunch_room ｜ 出場：Gordon(center/smug)

- Gordon (smug)：「啱啦，保存體力最緊要！等陣森會搞掂。」
- 男主角：（坐低回咗少少氣，但個心有少少唔好意思……）

→ 跳去：`a4_s02_lunch_menu`

---

### [a4_s02_lunch_menu] 新郎房・揀邊個飯盒？
背景：lunch_room ｜ 出場：Marcus(center/cool)

- 旁白：幾大袋外賣鋪滿成張茶几。
- Marcus (cool)：「今日體力消耗大，揀邊個飯盒決定你下午喺西九會唔會被風吹走。你攞邊個？」

**[選項]**
1. 雪菜肉絲米外賣飯盒
   - 效果：數值 體力: 6, 主角心情(隱): 3 ｜ 旗標 ateSnowVegNoodle: true
   - 跳去：`a4_s03_seat_hub`
2. 叉燒煎蛋飯盒＋凍檸茶
   - 效果：數值 體力: 8, 主角心情(隱): 3
   - 跳去：`a4_s03_seat_hub`
3. 海南雞飯外賣飯盒
   - 效果：數值 體力: 8, 主角心情(隱): 3
   - 跳去：`a4_s03_seat_hub`
4. 三文治
   - 效果：數值 體力: 5
   - 跳去：`a4_s03_seat_hub`

---

### [a4_s03_seat_hub] 新郎房・坐邊一邊食飯？
背景：lunch_room ｜ 出場：（無）

- 旁白：大家各自拎住飯盒搵位坐——你想埋去邊一邊？

**[選項]**
1. 同兄弟團圍埋喺窗邊吹水（阿軍／Gordon／Marcus）
   - 跳去：`a4_s04_bro_table`
2. 企喺茶几邊同森／Onnie 邊食邊對下午西九 Run-down
   - 跳去：`a4_s04_logistics_table`
3. 行去隔離張梳化，同嚟攞飯盒嘅姊妹傾計

---

### [a4_s04_marcus_tease] 兄弟暗寸・重色輕友
背景：lunch_room ｜ 出場：Marcus(center/smug)
【本場效果】數值 兄弟友誼: -8, 新郎不滿(隱): 6

- Marcus (smug)：「重色輕友，由朝早幫到而家，你今日係咪報名做姊妹團㗎？」
- 男主角：（……班兄弟好似已經開始有啲微言。）

→ 跳去：`a4_s04_sister_pick`

---

### [a4_s04_bro_table] 兄弟吹水圈・踢波同八卦
背景：lunch_room ｜ 出場：阿軍(left/happy)、Gordon(center/smug)、Marcus(right/cool)
【本場效果】數值 兄弟友誼: 6, 體力: 4, 主角心情(隱): 3 ｜ 好感 阿軍: 8, Marcus: 6, Gordon: 4

- Gordon (smug)：「頭先斟茶嗰陣我覺得有幾個姊妹偷望我肌肉。」
- Marcus (cool)：「嗰個叫戒備眼神，你查下字典啦。」
- 阿軍 (happy)：「（笑到咳）十年冇見，你哋兩個真係一句都冇變過。」

→ 跳去：`a4_s07_heartbeat_check`

---

### [a4_s04_logistics_table] 後勤苦力組・邊食邊對 Run-down
背景：lunch_room ｜ 出場：森(left/neutral)、Onnie(right/neutral)
【本場效果】數值 婚禮順利: 5, 姊妹印象(隱): 6, 體力: -2 ｜ 好感 森: 10, Onnie: 8

- Onnie (neutral)：「西九文化區今日三號風球級大風，我驚新娘個頭紗吹甩。」
- 森 (neutral)：「我袋咗多兩包夾仔同風褸。邊個兄弟一陣幫手拉反光板？」
- 男主角：「我頂！一陣西九交畀我。」（跟住呢兩個最可靠嘅人對完流程，下午肯定會順好多。）

→ 跳去：`a4_s07_heartbeat_check`

---

### [a4_s04_sister_pick] 揀一位姊妹傾計
背景：lunch_room ｜ 出場：（無）

- 旁白：三位姊妹啱啱過嚟新郎房攞外賣飯盒，你最想同邊個傾兩句？

**[選項]**
1. 同安靜睇手機嘅高冷美人 Diana 傾兩句
   - 跳去：`a4_s04_sister_diana`
2. 同搵唔到筷子嘅 Alexis 傾兩句
   - 跳去：`a4_s04_sister_alexis`
3. 同突然安靜落嚟嘅 Momo 傾兩句
   - 跳去：`a4_s04_sister_momo`

---

### [a4_s04_sister_diana] Diana・冷淡之中嘅感謝
背景：lunch_room ｜ 出場：Diana(center/cool)
【本場效果】數值 姊妹印象(隱): 6, 婚禮順利: 2, 心動值: 10 ｜ 好感 Diana: 10

- Diana (cool)：「下午西九咁大風，你記得唔好畀 Gordon 行近我。多謝。」
- 男主角：（……好清晰直接，同佢相處反而冇乜壓力。）

→ 跳去：`a4_s07_heartbeat_check`

---

### [a4_s04_sister_alexis] Alexis・遞多對筷子
背景：lunch_room ｜ 出場：Alexis(center/happy)
【本場效果】數值 姊妹印象(隱): 6, 心動值: 10, 主角心情(隱): 2 ｜ 好感 Alexis: 10

- Alexis (happy)：「呀！原來筷子收喺袋底，好彩你幫我搵到！今日唔知點解成日論論盡盡咁⋯⋯」
- 男主角：（睇得出佢真係好想幫新娘搞好呢場婚禮。）

→ 跳去：`a4_s07_heartbeat_check`

---

### [a4_s04_sister_momo] Momo・突然沉默嘅一瞬
背景：lunch_room ｜ 出場：Momo(left/sad)、Diana(right/cool)
【本場效果】旗標 momoChat: true

- 旁白：你轉過頭，發現頭先講嘢最嘈最可愛嘅 Momo 竟然靜靜低頭篤住個飯盒，眼神有啲空洞。
- Diana (cool)：「（冷淡望你一眼）你唔使咁緊張，佢每次幫完人撐完場都會突然冇電。」
- 男主角：（原來咁多人喺身邊，反而冇人留意佢攰咗。）

**[選項]**
1. 低聲遞張紙巾畀 Momo：「食完飯唔急，你可以靜靜抖一陣。」
   - 效果：數值 心動值: 16, 姊妹印象(隱): 8, 主角心情(隱): 3 ｜ 好感 Momo: 14, Diana: 4 ｜ 旗標 momoQuietNoticed: true
   - 跳去：`a4_s04_sister_momo_reply`
2. 禮貌同梳化嗰邊嘅姊妹寒暄，唔好打擾佢
   - 效果：數值 姊妹印象(隱): 4 ｜ 好感 Momo: 4
   - 跳去：`a4_s07_heartbeat_check`

---

### [a4_s04_sister_momo_reply] Momo・輕聲道謝
背景：lunch_room ｜ 出場：Momo(center/flustered)

- Momo (flustered)：「（接過紙巾，微微一愣）……多謝你呀。平時大家都覺得我唔識攰，你係今日第一個咁講。」
- 男主角：（佢個笑容今次冇頭先咁誇張，反而好溫柔。）

→ 跳去：`a4_s07_heartbeat_check`

---

### [a4_s07_heartbeat_check] 食完飯・收拾餐盒
背景：lunch_room ｜ 出場：（無）

- 旁白：大家食完外賣準備收拾，距離落樓上旅遊巴仲有十分鐘。

→ 條件跳轉：`if (state.stats.heartbeat >= 10 && state.hidden.bridesmaidImpression >= 50 && !state.flags.scumbagFlag) { const m = state.affinity.momo || 0; const d = state.affinity.diana || 0; const a = state.affinity.alexis || 0; if (d > m && d > a) return 'a4_s07_heartbeat_unlock_diana'; if (a > m && a > d) return 'a4_s07_heartbeat_unlock_alexis'; return 'a4_s07_heartbeat_unlock'; } return 'a4_s08_midday_groom_check';`

---

### [a4_s07_heartbeat_unlock] 特別瞬間・解鎖「心動值」（Momo）
背景：corridor ｜ 出場：Momo(center/flustered)
【本場效果】數值 心動值: 12, 主角心情(隱): 3 ｜ 好感 Momo: 8 ｜ 旗標 momoQuietNoticed: true, heartTarget: 'momo' ｜ 解鎖特殊數值：心動值

- 旁白：你拎住幾袋飯盒垃圾走出房門，Momo 啱啱喺門外停低，靜靜望住你，遞咗粒薄荷糖過嚟。
- Momo (flustered)：「今日朝早多謝你……你唔止肯幫大家頂嘢，仲會留意到我突然唔想講嘢。果然係最強兄弟！」
- 男主角：（佢今次講嘢細聲咗好多，個笑又特別真實——我突然覺得個心跳快咗好多。）

→ 跳去：`a4_s08_midday_groom_check`

---

### [a4_s07_heartbeat_unlock_diana] 錯覺心動・解鎖「心動值」（Diana）
背景：corridor ｜ 出場：Diana(center/cool)
【本場效果】數值 心動值: 12, 主角心情(隱): 2 ｜ 好感 Diana: 4 ｜ 旗標 heartTarget: 'diana' ｜ 解鎖特殊數值：心動值

- 旁白：你喺門外撞見 Diana 企喺牆邊撥開長髮，佢望咗你一眼，禮貌咁講咗句「今日辛苦晒」。
- 男主角：（個心突然撲通撲通咁跳……可能高冷美人都對我有少少好感？）

→ 跳去：`a4_s08_midday_groom_check`

---

### [a4_s07_heartbeat_unlock_alexis] 錯覺心動・解鎖「心動值」（Alexis）
背景：corridor ｜ 出場：Alexis(center/flustered)
【本場效果】數值 心動值: 12, 主角心情(隱): 2 ｜ 好感 Alexis: 4 ｜ 旗標 heartTarget: 'alexis' ｜ 解鎖特殊數值：心動值

- 旁白：你出房門幫手抌垃圾，Alexis 遞咗包紙巾畀你，笑到有少少怕醜咁講「今日好多謝你呀」。
- 男主角：（我突然覺得自己好似行緊桃花運……唔通佢都對我有少少好感？）

→ 跳去：`a4_s08_midday_groom_check`

---

### [a4_s08_midday_groom_check] 午間匯報・新郎睇法
背景：lunch_room ｜ 出場：（無）

- 旁白：臨行前，新郎拎住杯凍奶茶走過嚟拍你膊頭——

→ 條件跳轉：`(state.hidden.groomDissatisfaction < 25 ? 'a4_s08_groom_nice' : 'a4_s08_groom_tense')`

---

### [a4_s08_groom_nice] 新郎安心大讚
背景：lunch_room ｜ 出場：新郎(center/happy)
【本場效果】數值 主角心情(隱): 2, 兄弟友誼: 4

- 新郎 (happy)：「{player}，朝早多謝晒！頭先新娘仲同我講話你班兄弟夠義氣。下午西九外拍靠你繼續幫手睇住場！」

→ 跳去：`a4_s09_pre_van_chat`

---

### [a4_s08_groom_tense] 新郎語氣依然繃緊
背景：lunch_room ｜ 出場：新郎(center/angry)
【本場效果】數值 主角心情(隱): -6

- 新郎 (angry)：「記住陣間西九外拍準時上車，唔好再搞咁多無謂嘢。」
- 男主角：（睇嚟新郎仲記得朝早啲失誤，下半場一定要做返好！）

→ 跳去：`a4_s09_pre_van_chat`

---

### [a4_s09_pre_van_chat] 上旅遊巴前五分鐘
背景：hotel_lobby ｜ 出場：森(center/neutral)

- 森 (neutral)：「旅遊巴喺門口啦！頭紗、後備鞋、反光板、水，全部齊晒，出發去西九！」

→ 跳去：`a4_s10_act4_end`

---

### [a4_s10_act4_end] 第四幕完・直衝西九文化區
背景：west_kowloon ｜ 出場：（無）

- 旁白：【第四幕《午膳》完成！即將進入第五幕《外拍・西九文化區》】

→ 跳去：`a5_s01_wk_arrive`

---

================================================================
## 第五幕・外拍（共 18 場・act5.js）
================================================================

### [a5_s01_wk_arrive] 西九文化區・海濱草地
背景：west_kowloon ｜ 出場：新娘(left/happy)、新郎(right/happy)

- 旁白：【第五幕・外拍・西九文化區】維港海景超靚，但海風亦大到幾乎可以將人吹起。
- 新娘 (happy)：「嘩，啲風吹到我啲頭髮變咗獅子頭咁呀！」
- 新郎 (happy)：「唔緊要，攝影師話咁樣先有電影感！」

→ 跳去：`a5_s02_wind_crisis`

---

### [a5_s02_wind_crisis] 大風突襲・頭紗飛走危機！
背景：west_kowloon ｜ 出場：Onnie(left/flustered)、Alexis(right/flustered)

- 旁白：一陣超強陣風吹過，新娘條長頭紗同攝影師塊反光板同時飛起，差啲撲向海邊欄杆！
- Onnie (flustered)：「哎呀快啲幫手擋住啲風呀！啲頭髮全部遮晒新娘塊面啦！」

**[選項]**
1. 即刻企去上風位用西裝褸幫姊妹團同新娘擋風
   - 效果：數值 姊妹印象(隱): 12, 婚禮順利: -4, 兄弟友誼: -6, 體力: -14, 主角心情(隱): 2 ｜ 好感 Onnie: 8, Diana: 6, 新娘: 6
   - 跳去：`a5_s02b_wind_coat_backfire`
2. 衝去救攝影師塊反光板，順便幫森壓住道具箱
   - 效果：數值 婚禮順利: 5, 兄弟友誼: 3, 體力: -14 ｜ 好感 森: 10
   - 跳去：`a5_s03_group_hub`
3. 舉手機影低大家頭髮亂飛嘅黑圖笑到肚痛
   - 效果：數值 姊妹印象(隱): -10, 婚禮順利: -10, 主角心情(隱): 5, 新郎不滿(隱): 8 ｜ 好感 Jenny: -6, Onnie: -8
   - 跳去：`a5_s03_group_hub`

---

### [a5_s02b_wind_coat_backfire] 唔齊裝・吹到凍晒
背景：west_kowloon ｜ 出場：Gordon(center/smug)

- Gordon (smug)：「嘩，除晒褸影合照得你一個唔齊裝，凍唔凍呀？」
- 男主角：（……好心擋風反而搞到自己唔齊裝兼吹到凍晒。）

→ 跳去：`a5_s03_group_hub`

---

### [a5_s03_group_hub] 外拍空檔・揀邊組跟住
背景：west_kowloon ｜ 出場：（無）

- 旁白：攝影師幫新人影緊單人照，其他兄弟姊妹有十分鐘自由活動時間。你想行去邊一邊？

**[選項]**
1. 去睇下被風吹到披肩亂飛嘅高冷美人 Diana
   - 跳去：`a5_s04_diana_route`
2. 行去海邊欄杆搵獨自沉默嘅 Momo
   - 跳去：`a5_s04_momo_route`
3. 同兄弟團（阿軍／Marcus）研究搞鬼大合照 Pose
   - 跳去：`a5_s04_bro_shoot`

---

### [a5_s04_diana_route] 西九海邊・Diana
背景：west_kowloon ｜ 出場：Diana(center/cool)

- Diana (cool)：「呢度海風凍過酒店好多。我條披肩就嚟飛落海。」

**[選項]**
1. 正正經經幫佢執返個髮夾同披肩：「企入面啲無咁當風。」
   - 效果：數值 姊妹印象(隱): 8, 婚禮順利: 2, 心動值: 15 ｜ 好感 Diana: 10
   - 跳去：`a5_s05_gordon_pickup`
2. 乘機靠近講：「風咁大，不如我企近啲擋風？」
   - 效果：數值 姊妹印象(隱): -20, 婚禮順利: -6, 主角心情(隱): -6 ｜ 好感 Diana: -20 ｜ 旗標 scumbagStrike: true
   - 跳去：`a5_s04_diana_reject`

---

### [a5_s04_diana_reject] 當眾食檸檬・臭朵傳遍姊妹團
背景：west_kowloon ｜ 出場：Diana(left/angry)、Onnie(right/angry)

- Diana (angry)：「你行開啲。同埋唔好以為今日你做兄弟就可以亂講嘢。」
- Onnie (angry)：「（同新娘講）有個兄弟真係好痴線！」
- 男主角：（成個姊妹團都望住我……今次真係徹底臭朵。）

→ 跳去：`a5_s05_gordon_pickup`

---

### [a5_s04_momo_route] 西九海邊・卸下笑臉嘅 Momo
背景：west_kowloon ｜ 出場：Momo(center/sad)
【本場效果】旗標 momoChat: true

- 旁白：同頭先喺鏡頭前又笑又跳嘅佢完全兩個人。Momo 雙手扶住海邊欄杆，安靜望住遠處嘅船，睇落有少少單薄。
- Momo (sad)：「Sorry...係咪有事搵我？」

**[選項]**
1. 語帶輕鬆咁講：「無呀，都係吹下海風充下電。」
   - 跳去：`a5_s04_momo_recharge`
2. 笑笑口鼓勵佢：「但係有你氣氛真係好好呀！」
   - 效果：數值 姊妹印象(隱): 4, 主角心情(隱): 3 ｜ 好感 Momo: 6
   - 跳去：`a5_s05_gordon_pickup`
3. 問佢有無事
   - 跳去：`a5_s04_momo_fine`

---

### [a5_s04_momo_recharge] 海邊充電・安慰 Momo
背景：west_kowloon ｜ 出場：Momo(center/sad)

- Momo (sad)：「係啊，有時好似我咁太嘈都要充下電。」

**[選項]**
1. 「攰就唔好逼自己笑，我陪你吹多兩分鐘風。」
   - 效果：解鎖特殊數值：心動值 ｜ 數值 心動值: 25, 姊妹印象(隱): 8, 主角心情(隱): 5 ｜ 好感 Momo: 20 ｜ 旗標 momoQuietNoticed: true, heartTarget: 'momo'
   - 跳去：`a5_s04_momo_heart`
2. 「其實你唔講嘢嗰陣都幾可愛。」
   - 效果：解鎖特殊數值：心動值 ｜ 數值 心動值: 20, 姊妹印象(隱): 6, 主角心情(隱): 4 ｜ 好感 Momo: 14 ｜ 旗標 momoQuietNoticed: true, heartTarget: 'momo'
   - 跳去：`a5_s04_momo_heart`
3. 「咁你慢慢充，我行開啲唔阻你！」
   - 效果：數值 姊妹印象(隱): 4 ｜ 好感 Momo: 4
   - 跳去：`a5_s05_gordon_pickup`

---

### [a5_s04_momo_fine] Momo 扮笑帶過
背景：west_kowloon ｜ 出場：Momo(center/happy)

- Momo (happy)：「無事呀！我邊會有事，哈哈！快啲返去準備影相啦！」
- 旁白：佢即刻切換返招牌燦爛笑容，轉身行返去大隊。

→ 跳去：`a5_s05_gordon_pickup`

---

### [a5_s04_momo_heart] 海風之中・心跳加速
背景：west_kowloon ｜ 出場：Momo(center/flustered)

- 旁白：Momo 明顯呆咗兩秒，跟住輕輕將個頭垂低咗少少。
- Momo (flustered)：「……成日講多過做嘅我，今日好似第一次有人真係睇穿我唔想講嘢嘅時候。」
- 男主角：（海風吹過，我突然發現自己個心跳好似快咗半拍。）

→ 跳去：`a5_s05_gordon_pickup`

---

### [a5_s04_bro_shoot] 兄弟搞鬼大合照
背景：west_kowloon ｜ 出場：阿軍(left/happy)、Marcus(right/smug)
【本場效果】數值 兄弟友誼: 6, 體力: -4, 主角心情(隱): 4 ｜ 好感 阿軍: 8, Marcus: 8

- Marcus (smug)：「嚟，扮晒型男行路！阿軍你收起書生樣，要似拍緊《無間道》！」
- 阿軍 (happy)：「（狂笑）我喺加拿大三年都冇試過咁中二病！」
- 旁白：五個男人喺西九大風下跳起連影十幾張相，笑到成個人都鬆晒。

→ 跳去：`a5_s05_gordon_pickup`

---

### [a5_s05_gordon_pickup] Gordon 偷撩女仔・女友突然來電
背景：west_kowloon ｜ 出場：Gordon(left/flustered)、Marcus(right/cool)

- 旁白：臨收隊前，你見到 Gordon 啱啱想行埋去問姊妹團影雙人相，褲袋電話突然響起——來電顯示係佢拍拖多年嘅女朋友 Abbie！
- Gordon (flustered)：「（即刻變乖仔聲）BB～無呀我幫緊兄弟拎嘢咋～無女仔喺隔離呀！」
- Marcus (cool)：「（嘆氣）有色心無色膽嘅極致。」

→ 跳去：`a5_s06_jenny_heels`

---

### [a5_s06_jenny_heels] Jenny 高踭鞋陷草地
背景：west_kowloon ｜ 出場：Jenny(left/angry)、Onnie(right/neutral)

- Jenny (angry)：「X！西九塊草地咁軟，我對高踭鞋插咗入泥度啦！邊個天才話嚟呢度外拍㗎？」
- Onnie (neutral)：「（忍住翻白眼）……我哋事前有講過著平底鞋換㗎。」

**[選項]**
1. 拎森預備好嘅膠袋同紙巾幫手清理鞋踭
   - 效果：數值 姊妹印象(隱): 8, 婚禮順利: 3, 體力: -4 ｜ 好感 Jenny: 10, 森: 4
   - 跳去：`a5_s07_sunset_check`
2. 當睇唔到，快啲返上旅遊巴嘆冷氣
   - 效果：數值 體力: 4, 姊妹印象(隱): -4
   - 跳去：`a5_s07_sunset_check`
3. 記起 Jenny 好串，即刻影低笑佢先！
   - 效果：數值 姊妹印象(隱): -12, 主角心情(隱): 3 ｜ 好感 Jenny: -15
   - 跳去：`a5_s06b_jenny_caught`

---

### [a5_s06b_jenny_caught] 影低黑圖被當場斷正
背景：west_kowloon ｜ 出場：Jenny(center/angry)

- Jenny (angry)：「喂！你做咩舉機影我？快啲 Delete 佢呀！」
- 男主角：（……即刻收機急急腳行返去旅遊巴。）

→ 跳去：`a5_s07_sunset_check`

---

### [a5_s07_sunset_check] 黃昏維港・心情檢定
背景：west_kowloon ｜ 出場：（無）

- 旁白：太陽慢慢沉落維港，金色光線灑落所有人身上。上車返酒店證婚前，你企喺海邊最後回頭望咗一眼。

→ 條件跳轉：`(state.hidden.mood >= 55 ? 'a5_s07_mood_high' : 'a5_s07_mood_low')`

---

### [a5_s07_mood_high] 微風同笑聲剛剛好
背景：west_kowloon ｜ 出場：（無）
【本場效果】數值 體力: 4

- 男主角：（雖然跑咗大半日好攰，但望住身邊呢班老友，突然覺得做兄弟其實都幾幸福。）

→ 跳去：`a5_s08_act5_end`

---

### [a5_s07_mood_low] 有點疲倦同悶悶不樂
背景：west_kowloon ｜ 出場：（無）

- 男主角：（今日好似撞咗唔少板……差啲忘記咗呢個係我十幾年老友嘅大日子）
- 男主角：（深呼吸一下：仲有證婚同晚宴，唔可以再失誤！）

→ 跳去：`a5_s08_act5_end`

---

### [a5_s08_act5_end] 第五幕完・趕返酒店證婚！
背景：ceremony_hall ｜ 出場：（無）

- 旁白：旅遊巴準時返到酒店，換衫補妝後，今日最莊嚴嘅一刻即將開始——
- 旁白：【第五幕《外拍・西九文化區》完成！即將進入第六幕《婚禮》】

→ 跳去：`a6_s01_ceremony_prep`

---

================================================================
## 第六幕・婚禮（共 30 場・act6.js）
================================================================

### [a6_s01_ceremony_prep] 證婚禮堂・開場前廿分鐘
背景：ceremony_hall ｜ 出場：新郎(left/flustered)、森(right/neutral)

- 旁白：【第六幕・婚禮】賓客陸續入座，燈光柔和得似電影場景。但後台嘅緊張氣氛卻升到最高點。
- 新郎 (flustered)：「我隻手出晒冷汗……一陣講誓詞會唔會口窒窒㗎？」
- 森 (neutral)：「我哋準備好就得，仲有時間先幫手迎賓同點齊物資。」

→ 跳去：`a6_s01b_guest_reception`

---

### [a6_s01b_guest_reception] 接待處・幫邊位姊妹迎賓？
背景：reception_desk ｜ 出場：（無）

- 旁白：簽到處人來人往，三位姊妹各守一個崗位。你想行埋去幫邊個頂住陣腳？

**[選項]**
1. 幫 Diana 派場刊同指引 VIP 座位
   - 跳去：`a6_s01c_rec_diana`
2. 幫 Alexis 執齊賓客簽名筆同回禮券
   - 跳去：`a6_s01c_rec_alexis`
3. 幫 Momo 招呼年輕朋友影即影即有
   - 跳去：`a6_s01c_rec_momo`

---

### [a6_s01c_rec_diana] VIP 接待・Diana 嘅配合
背景：reception_desk ｜ 出場：Diana(center/cool)
【本場效果】數值 婚禮順利: 3, 姊妹印象(隱): 6, 心動值: 6 ｜ 好感 Diana: 10

- Diana (cool)：「前面兩排係雙方親戚。有啲阿叔係咁想問我攞電話，你企喺隔離會清靜好多。」
- 男主角：（……企喺高冷美人隔離幫佢擋阿叔，算係今日最奇幻嘅任務。）

→ 跳去：`a6_s02_pre_ceremony_crisis`

---

### [a6_s01c_rec_alexis] 簽到枱・Alexis 搵返支金筆
背景：reception_desk ｜ 出場：Alexis(center/happy)
【本場效果】數值 婚禮順利: 3, 姊妹印象(隱): 6, 心動值: 6, 主角心情(隱): 2 ｜ 好感 Alexis: 10

- Alexis (happy)：「啊！原來支簽名金筆碌咗入台布底！多謝你又幫我救一次場，我今日真係論盡到唔好意思。」

→ 跳去：`a6_s02_pre_ceremony_crisis`

---

### [a6_s01c_rec_momo] 影相角・Momo 嘅笑容
背景：reception_desk ｜ 出場：Momo(center/happy)
【本場效果】數值 婚禮順利: 2, 姊妹印象(隱): 6, 心動值: 10, 主角心情(隱): 2 ｜ 好感 Momo: 10 ｜ 旗標 momoChat: true

- Momo (happy)：「好啦到你企過去影一張！唔準扮 Cool，笑多啲！」
- 男主角：（睇住佢遞出張即影即有，氣氛突然特別輕鬆。）

→ 跳去：`a6_s02_pre_ceremony_crisis`

---

### [a6_s02_pre_ceremony_crisis] 證婚前突發連環危機！
背景：ceremony_hall ｜ 出場：Onnie(left/flustered)、森(right/flustered)

- Onnie (flustered)：「死火！進場首 BGM 個 USB 讀唔到！同埋我頭先搵唔到放對結婚戒指嗰個絨盒！」
- 男主角：（只剩五分鐘！我一次過只可以頂一個位，揀邊樣先？）

**[選項]**
1. 衝去控制室用自己電話駁藍牙救 BGM！
   - 效果：數值 婚禮順利: 6, 體力: -14, 兄弟友誼: 3, 新郎不滿(隱): 6 ｜ 好感 森: 8, Onnie: 6
   - 跳去：`a6_s03_fix_bgm`
2. 幫手喺後台同新娘房之間狂搵結婚戒指盒！
   - 效果：數值 婚禮順利: -5, 姊妹印象(隱): 8, 體力: -14, 新郎不滿(隱): -10 ｜ 好感 新郎: 8, Alexis: 6
   - 跳去：`a6_s03_find_ring`
3. 留低陪住新郎做深呼吸，交畀森同 Marcus 救場
   - 效果：數值 兄弟友誼: 8, 婚禮順利: -6, 新郎不滿(隱): -10, 主角心情(隱): 2 ｜ 好感 新郎: 10, Marcus: 6
   - 跳去：`a6_s03_calm_groom`

---

### [a6_s03_fix_bgm] 音響神救場・成功駁線
背景：ceremony_hall ｜ 出場：森(center/happy)

- 旁白：你喺三十秒內用手機連上禮堂音響，剛好播到進場嗰段前奏，但戒指盒遲咗兩分鐘先搵返，搞到新郎出晒冷汗！
- 森 (happy)：「正呀！我終於搵返個戒指盒啦，喺西裝袋內格。」

→ 跳去：`a6_s03b_gordon_mic_check`

---

### [a6_s03_find_ring] 搵返戒指盒・驚險過關
背景：ceremony_hall ｜ 出場：Alexis(center/flustered)

- 旁白：你喺化妝枱個紙袋底摸到個絨盒——原來係笨拙嘅 Alexis 驚唔見所以收得太入！
- 旁白：（但與此同時音響播咗三秒手機廣告，好彩 Marcus 即刻衝過去 cut 走。）
- Alexis (flustered)：「（嚇到眼眶紅晒）對唔住呀，好彩你搵到……」

→ 跳去：`a6_s03b_gordon_mic_check`

---

### [a6_s03_calm_groom] 定住新郎・老友之間嘅信任
背景：ceremony_hall ｜ 出場：新郎(center/happy)

- 新郎 (happy)：「呼……好彩你喺度。頭先聽你講返我哋去旅行啲蝦碌嘢，嗰次好似仲緊張啲，而家個心突然定晒。」
- 旁白：（但門外森同 Onnie 自己兩邊撲火搵戒指兼救音響，差啲趕唔切開場，成個後台亂咗一陣。）

→ 跳去：`a6_s03b_gordon_mic_check`

---

### [a6_s03b_gordon_mic_check] Gordon 試咪差啲講錯嘢
背景：ceremony_hall ｜ 出場：Gordon(left/smug)、Marcus(right/cool)

- Gordon (smug)：「喂喂喂——試咪試咪！靚女姊妹團喺後面聽得清唔清楚？」
- Marcus (cool)：「（一巴拍低枝咪）你條命係咪唔想要？Abbie 喺第三行望實你！」

**[選項]**
1. 即刻補鑊：「我哋嘅靚女新娘都好快出嚟喇，各位賓客請準備關手機靜音，儀式好快開始！」
   - 效果：數值 婚禮順利: 3, 姊妹印象(隱): 4, 兄弟友誼: 3
   - 跳去：`a6_s03c_lawyer_briefing`
2. 忍笑望住 Gordon 即刻縮成一團
   - 效果：數值 主角心情(隱): 2, 婚禮順利: -3
   - 跳去：`a6_s03c_lawyer_briefing`
3. 走去後面同姊妹講 Gordon 壞話
   - 效果：數值 姊妹印象(隱): 5, 婚禮順利: -8, 主角心情(隱): 2 ｜ 好感 Gordon: -6, Momo: 4, Onnie: 4
   - 跳去：`a6_s03b_gossip_reply`

---

### [a6_s03b_gossip_reply] 姊妹團深有同感
背景：ceremony_hall ｜ 出場：Onnie(left/cool)、Momo(right/happy)

- Momo (happy)：「終於有兄弟講真話！佢由朝早到依家真係超級尷尬！」
- Onnie (cool)：「好彩你同佢唔係同一類人。」

→ 跳去：`a6_s03c_lawyer_briefing`

---

### [a6_s03c_lawyer_briefing] 律師最後提點
背景：ceremony_hall ｜ 出場：新郎(left/neutral)、森(right/neutral)

- 旁白：證婚律師最後對一次流程：「新郎企右邊、新娘企左邊、講誓詞唔使急，最緊要睇實支筆同戒指。」
- 森 (neutral)：「放心，所有簽署用品我都放好晒喺台上。」

→ 跳去：`a6_s04_groom_trust`

---

### [a6_s04_groom_trust] 進場前最後安排
背景：ceremony_hall ｜ 出場：（無）

- 旁白：律師準備叫新郎上台。新郎最後望咗你一眼——

→ 條件跳轉：`(state.hidden.groomDissatisfaction < 30 ? 'a6_s04_trust_high' : 'a6_s04_trust_low')`

---

### [a6_s04_trust_high] 新郎安心把流程交畀你
背景：ceremony_hall ｜ 出場：新郎(center/happy)
【本場效果】數值 兄弟友誼: 3, 婚禮順利: 3

- 新郎 (happy)：「{player}，一陣遞戒指同開門嘅暗號，我同森睇實你手勢！」

→ 跳去：`a6_s04b_flower_petals`

---

### [a6_s04_trust_low] 新郎唔敢將關鍵位交畀你
背景：ceremony_hall ｜ 出場：新郎(center/angry)
【本場效果】數值 主角心情(隱): -12, 婚禮順利: -6

- 新郎 (angry)：「（簡短）陣間你企返喺後排睇住啲門就得。」
- 男主角：（個心有啲沉……今日真係積落咗唔少不滿。）

→ 跳去：`a6_s04b_flower_petals`

---

### [a6_s04b_flower_petals] 走廊派花瓣筒・細路仔大亂
背景：ceremony_hall ｜ 出場：Jenny(center/angry)

- 旁白：臨進場前，有兩個細路仔搶花瓣筒玩到灑晒滿地。
- Jenny (angry)：「啲細路好煩呀，撒晒啲花瓣陣間仲影唔影相？」

**[選項]**
1. 笑住哄返兩個細路仔，講明「新娘出門先可以撒」
   - 效果：數值 婚禮順利: 3, 姊妹印象(隱): 6, 體力: -4 ｜ 好感 Jenny: 4, Onnie: 4
   - 跳去：`a6_s05_march_in`
2. 交畀家長處理，自己返去睇住大門
   - 效果：數值 婚禮順利: 2
   - 跳去：`a6_s05_march_in`
3. 安慰 Jenny：「小朋友係咁喇...」
   - 效果：數值 姊妹印象(隱): -4 ｜ 好感 Jenny: -6
   - 跳去：`a6_s04c_jenny_weak`

---

### [a6_s04c_jenny_weak] Jenny 覺得你好弱
背景：ceremony_hall ｜ 出場：Jenny(center/angry)

- Jenny (angry)：「咩叫係咁喇，呢啲小朋友唔話唔得。」
- 男主角：（……完全反效果。）

→ 跳去：`a6_s05_march_in`

---

### [a6_s05_march_in] 大門打開・婚禮進行曲
背景：ceremony_hall ｜ 出場：新郎(left/happy)、新娘(right/happy)
【本場效果】數值 主角心情(隱): 3

- 旁白：禮堂兩扇大門徐徐打開。新娘挽住爸爸嘅手行過花拱門，全場響起溫柔嘅掌聲。
- 旁白：台邊嘅阿軍靜靜拎起紙巾抹眼角，連平時最嘴賤嘅 Jenny 都望住台上冇出聲。

→ 跳去：`a6_s05b_dad_handover`

---

### [a6_s05b_dad_handover] 父親交棒・全場靜咗一秒
背景：ceremony_hall ｜ 出場：新郎(left/flustered)、新娘(right/happy)
【本場效果】數值 主角心情(隱): 3

- 旁白：新娘爸爸停低腳步，輕輕將個女隻手交到新郎手中，拍咗佢膊頭兩下：「以後交畀你照顧。」
- 男主角：（……唔知點解，平時成日講爛笑話嘅我，呢一刻鼻頭有少少酸。）

→ 跳去：`a6_s06_vow_moment`

---

### [a6_s06_vow_moment] 交換戒指・我願意
背景：ceremony_hall ｜ 出場：新郎(left/happy)、新娘(center/happy)、阿軍(right/sad)

- 新郎 (happy)：「由大學認識到而家七年，我應承你，以後無論順境定逆境，我都一定喺你身邊。」
- 新娘 (happy)：「我願意！」
- 阿軍 (sad)：「（細聲）大個仔啦……我哋中學踢波嗰個傻仔真係結婚啦。」

**[選項]**
1. 帶頭大力拍掌歡呼，推高全場氣氛
   - 效果：數值 婚禮順利: 3, 兄弟友誼: 3, 主角心情(隱): 3, 體力: -3 ｜ 好感 阿軍: 6, 新郎: 4
   - 跳去：`a6_s06b_kiss_cheers`
2. 幫阿軍遞張紙巾，一齊安靜望住呢一刻
   - 效果：數值 兄弟友誼: 4, 主角心情(隱): 4 ｜ 好感 阿軍: 10
   - 跳去：`a6_s06b_kiss_cheers`

---

### [a6_s06b_kiss_cheers] 禮成・歡呼與花瓣雨
背景：ceremony_hall ｜ 出場：新郎(left/happy)、新娘(right/happy)

- 旁白：律師笑住宣布：「新郎可以吻新娘啦！」全場即刻爆發出掌聲同口哨聲！

**[選項]**
1. 舉機連拍幫新人紀錄呢一秒
   - 效果：數值 婚禮順利: 2, 兄弟友誼: 4, 主角心情(隱): 2
   - 跳去：`a6_s06c_signing_cert`
2. 帶頭撒晒成筒花瓣做電影感慢動作
   - 效果：數值 婚禮順利: 3, 姊妹印象(隱): 4, 主角心情(隱): 3
   - 跳去：`a6_s06c_signing_cert`
3. 舉高雙手帶頭起鬨歡呼：「錫耐啲呀！」
   - 效果：數值 婚禮順利: 3, 兄弟友誼: 3, 主角心情(隱): 3, 體力: -5 ｜ 好感 新郎: 4
   - 跳去：`a6_s06c_signing_cert`

---

### [a6_s06c_signing_cert] 簽署結婚證書
背景：ceremony_hall ｜ 出場：Marcus(center/cool)

- 旁白：新人同證婚人逐一簽名，鏡頭「咔嚓、咔嚓」閃個不停。
- Marcus (cool)：「由呢支筆落紙開始，每個星期四晚踢波嘅申請表格正式轉為兩級審批。」

→ 跳去：`a6_s07_bridesmaid_check`

---

### [a6_s07_bridesmaid_check] 證婚後・姊妹團嘅態度
背景：ceremony_hall ｜ 出場：（無）

- 旁白：簽完結婚證書，大家排隊上台影證婚合照。

→ 條件跳轉：`(state.hidden.bridesmaidImpression >= 60 ? 'a6_s07_sisters_warm' : 'a6_s07_sisters_cold')`

---

### [a6_s07_sisters_warm] 姊妹團大讚「最可靠兄弟」
背景：ceremony_hall ｜ 出場：Onnie(left/happy)、Momo(right/happy)
【本場效果】數值 婚禮順利: 2, 主角心情(隱): 2

- Onnie (happy)：「兄弟，你今日真係救咗我哋好多次，晚宴一齊輕鬆下啦！」
- Momo (happy)：「你今晚敬酒唔好偷雞呀！」

→ 跳去：`a6_s07b_bouquet_toss`

---

### [a6_s07_sisters_cold] 合照企最邊位
背景：ceremony_hall ｜ 出場：Jenny(center/angry)
【本場效果】數值 主角心情(隱): -6

- Jenny (angry)：「企開啲啦，咪擋住姊妹團影相。」
- 男主角：（被安排企咗去相框最角落……今晚晚宴可能要小心啲。）

→ 跳去：`a6_s07b_bouquet_toss`

---

### [a6_s07b_bouquet_toss] 拋花球大混戰
背景：ceremony_hall ｜ 出場：Momo(left/happy)、Alexis(center/flustered)、Diana(right/cool)
【本場效果】數值 主角心情(隱): 2

- 旁白：「三、二、一——」新娘轉身拋出花球！Diana 優雅企定唔郁，Momo 跳到最高，Alexis 仲驚慌到縮開一步——
- Momo (happy)：「（差半吋）呀！竟然彈落地上碌咗去 Gordon 腳邊！」
- 男主角：（全場又爆笑成一片。）

→ 跳去：`a6_s08_photo_marathon`

---

### [a6_s08_photo_marathon] 影相馬拉松
背景：ceremony_hall ｜ 出場：Marcus(center/cool)
【本場效果】數值 體力: -6

- Marcus (cool)：「恭喜大家熬過朝早同證婚。最後一關——晚宴擺酒同敬酒戰場，準備好個肝未？」

→ 條件跳轉：`if (state.stats.stamina <= 25) return 'a6_s08b_fatigue_fumble'; return (state.affinity.sam || 0) >= 65 ? 'a6_s08c_sam_chat' : 'a6_s09_act6_end';`

---

### [a6_s08b_fatigue_fumble] 體力見底・合照差啲失足
背景：ceremony_hall ｜ 出場：Marcus(center/cool)
【本場效果】數值 婚禮順利: -6, 主角心情(隱): -6

- 旁白：你跑足一日雙腳開始發軟，上台企位嗰陣差啲絆倒，仲連續眨眼搞到攝影師要補影多兩張！
- Marcus (cool)：「（低聲扶住你）兄弟你塊面青晒喎，晚宴記得搵位抖下。」

→ 條件跳轉：`((state.affinity.sam || 0) >= 65 ? 'a6_s08c_sam_chat' : 'a6_s09_act6_end')`

---

### [a6_s08c_sam_chat] 後台五分鐘・森嘅放心
背景：corridor ｜ 出場：森(center/happy)
【本場效果】數值 婚禮順利: 3, 兄弟友誼: 3, 主角心情(隱): 3

- 森 (happy)：「平時做伴郎總係得我一個人驚甩轆。今日有你一齊頂，我覺得輕鬆咗一半。」
- 男主角：（原來平時唔多出聲嘅森，心入面一直都記住大家嘅幫忙。）

→ 跳去：`a6_s09_act6_end`

---

### [a6_s09_act6_end] 第六幕完・晚宴開席！
背景：banquet_hall ｜ 出場：（無）

- 旁白：【第六幕《婚禮》完成！即將進入第七幕《晚宴》】

→ 跳去：`a7_s01_banquet_prep`

---

================================================================
## 第七幕・晚宴（共 67 場・act7.js）
================================================================

### [a7_s01_banquet_prep] 宴會廳・華燈初上
背景：banquet_hall ｜ 出場：Marcus(left/cool)、阿軍(right/happy)

- 旁白：【第七幕・晚宴】二十圍賓客坐滿成個宴會廳，水晶燈閃到好似電影頒獎禮咁。
- 阿軍 (happy)：「呢啲先係香港擺酒嘅靈魂！不過聽講酒樓啲侍應斟酒手腳好重……」
- Marcus (cool)：「擺酒先係戲肉，兄弟定契弟就睇呢幕。」

→ 跳去：`a7_s02_reception_hub`

---

### [a7_s02_reception_hub] 開席前迎賓・你想守邊個崗位？
背景：reception_desk ｜ 出場：（無）

- 旁白：距離開席仲有半個鐘，三個迎賓區都開始人頭湧湧。你決定行過去幫邊一邊？

**[選項]**
1. 人情簽到枱（幫 Alexis 同 Onnie 收人情寫禮金簿）
   - 跳去：`a7_s02b_rec_desk`
2. 掉彩虹耍樂區（陪阿軍同 Gordon 睇住個攤位）
   - 跳去：`a7_s02b_rainbow`
3. Backdrop 影相區（幫 Diana 同 Momo 排隊帶位影相）
   - 跳去：`a7_s02b_photo_wall`

---

### [a7_s02b_rec_desk] 人情簽到枱・零錯漏
背景：reception_desk ｜ 出場：Alexis(left/happy)、Onnie(right/happy)
【本場效果】數值 婚禮順利: 4, 姊妹印象(隱): 6, 心動值: 4 ｜ 好感 Alexis: 8, Onnie: 6

- Alexis (happy)：「嘩！好彩你幫我核對啲親戚個名，如果唔係我又會寫錯行。」
- Onnie (happy)：「啲利是數目對得齊齊整整，今次真係唔該晒。」

→ 跳去：`a7_s03_seating_chaos`

---

### [a7_s02b_rainbow] 掉彩虹耍樂區・突發爭議
背景：rainbow_booth ｜ 出場：阿軍(left/happy)、Gordon(right/smug)
【本場效果】數值 兄弟友誼: 3, 主角心情(隱): 2 ｜ 好感 阿軍: 6, Gordon: 4

- 旁白：攤位前突然有位疑似遠房親戚瘋狂舉手：「我中咗大獎呀！壓界都計㗎嘛！快啲畀禮物我！」
- 阿軍 (happy)：「（細聲）真係明顯出晒界喎……點處理好？」

**[選項]**
1. 笑住送份細獎哄佢開心：「好意頭啦，大家玩得開心！」
   - 效果：數值 婚禮順利: 3, 體力: -2
2. 禮貌堅持規則：「壓界唔計㗎，不如畀多一個代幣你再掉！」
   - 效果：數值 婚禮順利: 2, 兄弟友誼: 2

---

### [a7_s02c_rainbow_diana] 忙裡偷閒・Diana 嚟掉彩虹！
背景：rainbow_booth ｜ 出場：Diana(center/happy)

- 旁白：人群散咗一陣，Diana 忙裡偷閒走埋嚟掉彩虹，結果差半吋就壓中大獎線！
- Diana (happy)：「差少少就中……睇你企喺隔離咁耐，算唔算過關呀？」

**[選項]**
1. 悄悄鬆手放水：「睇唔到壓界，算你中獎！」
   - 效果：數值 姊妹印象(隱): 6, 心動值: 8, 主角心情(隱): 3 ｜ 好感 Diana: 8
   - 跳去：`a7_s02d_rainbow_diana_pass`
2. 笑住公正嚴明：「規矩就係規矩，不過我請你再掉一次！」
   - 效果：數值 婚禮順利: 3, 姊妹印象(隱): 4, 主角心情(隱): 2 ｜ 好感 Diana: 4
   - 跳去：`a7_s02d_rainbow_diana_retry`

---

### [a7_s02d_rainbow_diana_pass] Diana 微笑拎走獎品
背景：rainbow_booth ｜ 出場：Diana(center/happy)

- Diana (happy)：「（接過隻細公仔，難得輕笑一聲）算你識做，唔該。」

→ 跳去：`a7_s03_seating_chaos`

---

### [a7_s02d_rainbow_diana_retry] Diana 再試一次
背景：rainbow_booth ｜ 出場：Diana(center/cool)

- Diana (cool)：「咁公正？好，我今次一定掉得中。」

→ 跳去：`a7_s03_seating_chaos`

---

### [a7_s02c_rainbow_alexis] 忙裡偷閒・Alexis 嚟掉彩虹！
背景：rainbow_booth ｜ 出場：Alexis(center/happy)

- 旁白：人群散咗一陣，Alexis 忙裡偷閒走埋嚟掉彩虹，結果差半吋就壓中大獎線！
- Alexis (happy)：「嘩！差半吋呀……可唔可以當我幸運啲，鬆一鬆手呀？」

**[選項]**
1. 悄悄鬆手放水：「睇唔到壓界，算你中獎！」
   - 效果：數值 姊妹印象(隱): 6, 心動值: 8, 主角心情(隱): 3 ｜ 好感 Alexis: 8
   - 跳去：`a7_s02d_rainbow_alexis_pass`
2. 笑住公正嚴明：「規矩就係規矩，不過我請你再掉一次！」
   - 效果：數值 婚禮順利: 3, 姊妹印象(隱): 4, 主角心情(隱): 2 ｜ 好感 Alexis: 4
   - 跳去：`a7_s02d_rainbow_alexis_retry`

---

### [a7_s02d_rainbow_alexis_pass] Alexis 開心到彈起
背景：rainbow_booth ｜ 出場：Alexis(center/happy)

- Alexis (happy)：「耶！多謝你呀！我成日玩攤位遊戲都唔中，今日終於贏到一次！」

→ 跳去：`a7_s03_seating_chaos`

---

### [a7_s02d_rainbow_alexis_retry] Alexis 認真再挑戰
背景：rainbow_booth ｜ 出場：Alexis(center/happy)

- Alexis (happy)：「好呀！咁我集中精神再掉多一次，唔好笑我論盡呀！」

→ 跳去：`a7_s03_seating_chaos`

---

### [a7_s02c_rainbow_momo] 忙裡偷閒・Momo 嚟掉彩虹！
背景：rainbow_booth ｜ 出場：Momo(center/happy)
【本場效果】旗標 momoChat: true

- 旁白：人群散咗一陣，Momo 忙裡偷閒走埋嚟掉彩虹，結果差半吋就壓中大獎線！
- Momo (happy)：「喂！睇唔睇到我差少少呀？可唔可以鬆一鬆手呀？」

**[選項]**
1. 悄悄鬆手放水：「睇唔到壓界，算你中獎！」
   - 效果：數值 姊妹印象(隱): 6, 心動值: 8, 主角心情(隱): 3 ｜ 好感 Momo: 8
   - 跳去：`a7_s02d_rainbow_momo_pass`
2. 笑住公正嚴明：「規矩就係規矩，不過我請你再掉一次！」
   - 效果：數值 婚禮順利: 3, 姊妹印象(隱): 4, 主角心情(隱): 2 ｜ 好感 Momo: 4
   - 跳去：`a7_s02d_rainbow_momo_retry`

---

### [a7_s02d_rainbow_momo_pass] Momo 笑住拎公仔
背景：rainbow_booth ｜ 出場：Momo(center/happy)

- Momo (happy)：「嘻嘻！多謝老闆！呢隻公仔我今晚帶返屋企做戰利品！」

→ 跳去：`a7_s03_seating_chaos`

---

### [a7_s02d_rainbow_momo_retry] Momo 唔服輸再掉
背景：rainbow_booth ｜ 出場：Momo(center/happy)

- Momo (happy)：「算你公正！企開啲，睇我今次一嘢中正大獎！」

→ 跳去：`a7_s03_seating_chaos`

---

### [a7_s02b_photo_wall] Backdrop 影相區・控制人龍
背景：reception_desk ｜ 出場：Diana(left/cool)、Momo(right/happy)
【本場效果】數值 婚禮順利: 3, 姊妹印象(隱): 8, 心動值: 6 ｜ 好感 Diana: 6, Momo: 6

- Momo (happy)：「下一組準備！企近啲企近啲，笑得甜啲！」
- Diana (cool)：「（輕輕點頭）你控場快咗好多，人龍冇塞住門口。」

→ 跳去：`a7_s03_seating_chaos`

---

### [a7_s03_seating_chaos] 開席前・調位小混亂
背景：banquet_hall ｜ 出場：Onnie(center/flustered)

- Onnie (flustered)：「有兩位唔熟嘅親戚話唔想同隔離枱一齊坐，我哋仲要幫手搬兩張凳！」

**[選項]**
1. 幫手調位兼笑住安撫賓客
   - 效果：數值 婚禮順利: 4, 姊妹印象(隱): 6, 體力: -6 ｜ 好感 Onnie: 6
   - 跳去：`a7_s03b_gordon_abbie_table`
2. 留返啲體力等陣敬酒戰場
   - 效果：數值 婚禮順利: -6, 體力: 4
   - 跳去：`a7_s03b_gordon_abbie_table`

---

### [a7_s03b_gordon_abbie_table] 朋友枱・Abbie 到場
背景：banquet_hall ｜ 出場：Gordon(left/flustered)、Marcus(right/cool)

- 旁白：Gordon 拍拖多年嘅女朋友 Abbie 已經坐咗喺兄弟枱，微笑望住全場。
- Gordon (flustered)：「（細聲）死啦，Abbie 啱啱問我點解朝早啲相我企咁近姊妹團……」
- Marcus (cool)：「你自己種嘅因，記得今晚乖乖地夾餸。」

→ 跳去：`a7_s04_march_in_prep`

---

### [a7_s04_march_in_prep] 開場前五分鐘・燈光與進場門
背景：banquet_hall ｜ 出場：森(center/neutral)

- 森 (neutral)：「司儀準備熄燈播片啦。有邊個企喺大門邊幫手睇暗號推門？」

**[選項]**
1. 「我企門口幫你睇燈光暗號！」
   - 效果：數值 婚禮順利: 5, 兄弟友誼: 3, 體力: -4 ｜ 好感 森: 8
   - 跳去：`a7_s04b_first_march_in`
2. 留喺台邊睇片回氣
   - 效果：數值 體力: 4, 婚禮順利: -3
   - 跳去：`a7_s04b_first_march_in`

---

### [a7_s04b_first_march_in] 第一次進場・成長片段與歡呼
背景：banquet_hall ｜ 出場：新郎(left/happy)、新娘(right/happy)
【本場效果】數值 主角心情(隱): 3

- 旁白：燈光一暗，大銀幕播起新人由大學相識到求婚嘅短片，中間仲穿插咗班兄弟中學踢波嘅黑歷史相！
- 旁白：全場笑聲同掌聲唔停，新人手拖手行上台正式開席。

→ 跳去：`a7_s05_suckling_pig`

---

### [a7_s05_suckling_pig] 第一道菜・鴻運乳豬全體
背景：banquet_hall ｜ 出場：Marcus(center/cool)

- Marcus (cool)：「乳豬到啦！聽我講，唔墊底陣間飲 XO 你直接瞓低。」

**[選項]**
1. 趁熱狂食兩件墊底回體力
   - 效果：數值 體力: 12, 主角心情(隱): 2
   - 跳去：`a7_s05b_sister_table_hub`
2. 先去主家席睇下有無事要幫手
   - 效果：數值 婚禮順利: 4, 新郎不滿(隱): -6, 體力: 2
   - 跳去：`a7_s05b_sister_table_hub`

---

### [a7_s05b_sister_table_hub] 晚宴中場・去邊枱寒暄？
背景：banquet_hall ｜ 出場：（無）

- 旁白：第二道菜上緊，有五分鐘可以行去隔離枱打招呼。你想去搵邊個？

**[選項]**
1. 去睇下安靜食嘢嘅 Diana
   - 跳去：`a7_s05c_chat_diana`
2. 去關心忙到未食過嘢嘅 Alexis
   - 跳去：`a7_s05c_chat_alexis`
3. 去搵啱啱換場透氣嘅 Momo
   - 跳去：`a7_s05c_chat_momo`
4. 留低喺兄弟枱繼續吹水
   - 跳去：`a7_s05c_chat_bros`

---

### [a7_s05c_chat_diana] 姊妹枱・同 Diana 寒暄
背景：banquet_hall ｜ 出場：Diana(center/cool)

- Diana (cool)：「晚宴冷氣好凍。我件披肩放喺隔離張凳，唔該你順手遞畀我。」

**[選項]**
1. 禮貌遞畀佢：「小心冷親，有咩隨時叫我。」
   - 效果：數值 姊妹印象(隱): 6, 心動值: 8 ｜ 好感 Diana: 8
   - 跳去：`a7_s06_speech_crisis`
2. 趁機曖昧：「不如直接披我件西裝褸？」
   - 效果：數值 姊妹印象(隱): -18, 主角心情(隱): -6 ｜ 好感 Diana: -18 ｜ 旗標 scumbagStrike: true
   - 跳去：`a7_s05d_diana_cold`

---

### [a7_s05d_diana_cold] 踩中地雷・Diana 冷漠拒絕
背景：banquet_hall ｜ 出場：Diana(center/angry)

- Diana (angry)：「唔使，我唔習慣著唔熟嘅人嘅衫。」
- 男主角：（……又踩中地雷。）

→ 跳去：`a7_s06_speech_crisis`

---

### [a7_s05c_chat_alexis] 姊妹枱・幫 Alexis 夾餸
背景：banquet_hall ｜ 出場：Alexis(center/happy)
【本場效果】數值 姊妹印象(隱): 6, 心動值: 8, 主角心情(隱): 2 ｜ 好感 Alexis: 10

- Alexis (happy)：「好彩有你提醒我食嘢，由朝早忙到依家差啲唔記得自己個肚。」
- 男主角：（睇住佢食得咁開心，都覺得幾治癒。）

→ 跳去：`a7_s06_speech_crisis`

---

### [a7_s05c_chat_momo] 宴會廳角落・Momo 嘅真笑
背景：banquet_hall ｜ 出場：Momo(center/flustered)
【本場效果】數值 姊妹印象(隱): 6, 心動值: 12, 主角心情(隱): 3 ｜ 好感 Momo: 12 ｜ 旗標 momoQuietNoticed: true, momoChat: true

- Momo (flustered)：「唔知點解，一同你傾計啲 energy level 一定跌落嚟，但又覺得好舒服。」
- 男主角：（呢一刻，好似連四周啲音樂聲都細聲咗。）

→ 跳去：`a7_s06_speech_crisis`

---

### [a7_s05c_chat_bros] 兄弟枱・重提中學球賽
背景：banquet_hall ｜ 出場：阿軍(left/happy)、Marcus(right/cool)
【本場效果】數值 兄弟友誼: 4, 主角心情(隱): 3 ｜ 好感 阿軍: 6, Marcus: 6

- 阿軍 (happy)：「記唔記得學界八強，新郎最後一分鐘射失十二碼喊到收唔到聲？」
- Marcus (cool)：「嗰張相我仲留喺雲端，陣間飲醉可能考慮播埋。」

→ 跳去：`a7_s06_speech_crisis`

---

### [a7_s06_speech_crisis] 突發！司儀突然嗌兄弟代表致辭
背景：banquet_stage ｜ 出場：新郎(center/flustered)

- 旁白：台上司儀突然望住兄弟枱：「不如請一位兄弟代表上台講兩句賀詞！」
- 新郎 (flustered)：「（眼神求救）靠你哋啦，唔好講黑歷史呀！」

**[選項]**
1. 自己頂硬上台真誠致辭
2. 推金句王 Marcus 上台
   - 跳去：`a7_s06b_speech_marcus`
3. 推 Gordon 上台自爆
   - 跳去：`a7_s06b_speech_gordon`

---

### [a7_s06b_speech_you_fail] 狀態差仲頂硬上・致辭炒車！
背景：banquet_stage ｜ 出場：新郎(center/flustered)
【本場效果】數值 婚禮順利: -8, 新郎不滿(隱): 6, 體力: -6

- 旁白：你企上台已經攰到眼花兼腦袋轉唔郁，講嘢口窒窒仲唔小心超時，搞到台下有啲冷場……
- 新郎 (flustered)：「（低聲打圓場）多謝兄弟……佢今日跑咗成日，講嘢開始亂啦。」

→ 跳去：`a7_s07_second_march_in`

---

### [a7_s06b_speech_you] 你上台致辭・全場鼓掌
背景：banquet_stage ｜ 出場：新郎(center/happy)
【本場效果】數值 婚禮順利: 3, 兄弟友誼: 4, 姊妹印象(隱): 6, 新郎不滿(隱): -8, 體力: -4 ｜ 好感 新郎: 8, 新娘: 6

- 男主角：「識咗新郎十幾年，今日第一次見佢緊張到唔記得台詞。祝佢同新娘永遠幸福！」
- 旁白：言簡意賅又溫暖，全場報以熱烈掌聲！

→ 跳去：`a7_s07_second_march_in`

---

### [a7_s06b_speech_marcus] Marcus 棟篤笑級致辭
背景：banquet_stage ｜ 出場：Marcus(center/smug)
【本場效果】數值 婚禮順利: 4, 兄弟友誼: 3, 主角心情(隱): 3 ｜ 好感 Marcus: 10

- Marcus (smug)：「恭喜新郎正式成為全職丈夫，以後踢波一定早 7 個工作天入紙申請，希望阿嫂高抬貴手，最好仲批埋『加時』畀我哋飲多兩杯！」
- 旁白：全場爆笑，氣氛瞬間炒到最高點。

→ 跳去：`a7_s07_second_march_in`

---

### [a7_s06b_speech_gordon] Gordon 致辭變個人騷
背景：banquet_stage ｜ 出場：Gordon(center/smug)
【本場效果】數值 婚禮順利: -10, 姊妹印象(隱): -6, 主角心情(隱): 2

- Gordon (smug)：「我覺得男人最重要係有胸肌同……（被司儀即刻收回枝咪）」
- 旁白：全場靜咗一秒先有人禮貌拍手。

→ 跳去：`a7_s07_second_march_in`

---

### [a7_s07_second_march_in] 第二次進場・切蛋糕儀式
背景：banquet_stage ｜ 出場：新郎(left/happy)、新娘(right/happy)

- 旁白：換上晚裝嘅新娘挽住新郎進行切蛋糕儀式，下一個環節就係傳說中最恐怖嘅——逐枱敬酒戰場！

→ 條件跳轉：`(state.stats.stamina <= 30 ? 'a7_s07b_stamina_sos' : 'a7_s08_toast_wine')`

---

### [a7_s07b_stamina_sos] 體力告急・後台求生抉擇！
背景：banquet_hall ｜ 出場：森(center/neutral)

- 旁白：準備開始逐枱敬酒，但你雙腳已經企到打震、眼前開始發黑……
- 森 (neutral)：「喂，你臉色好差喎，要唔要匿埋後台坐陣？」

**[選項]**
1. 硬頂落去唔抖，直接去敬酒戰場
   - 效果：數值 婚禮順利: 2
   - 跳去：`a7_s08_toast_wine`
2. 匿埋後台小休 5 分鐘
   - 效果：數值 體力: 10, 婚禮順利: -3 ｜ 好感 Onnie: -6
   - 跳去：`a7_s07c_rest_miss`
3. 匿埋後台小休 10 分鐘
   - 效果：數值 體力: 15, 婚禮順利: -6 ｜ 好感 Onnie: -6
   - 跳去：`a7_s07c_rest_miss`

---

### [a7_s07c_rest_miss] 錯過幫手拎換衫袋
背景：banquet_hall ｜ 出場：Onnie(center/angry)

- Onnie (angry)：「你去咗邊呀？頭先新娘換衫個袋冇人拎，我同 Alexis 搵到成身汗！」
- 男主角：（……抖返少少氣，但錯過咗幫手嘅時機。）

→ 跳去：`a7_s08_toast_wine`

---

### [a7_s08_toast_wine] 敬酒前・真酒定仿酒？
背景：banquet_hall ｜ 出場：Marcus(left/cool)、Jenny(right/smug)

- Marcus (cool)：「兄弟，準備落去逐枱敬酒啦。後台預備咗真紅酒，亦都有一壺烏龍茶做仿酒。你揀邊杯？」

**[選項]**
1. 夠義氣，一定用真酒！
   - 效果：解鎖特殊數值：醉意值 ｜ 數值 兄弟友誼: 4, 醉意值: 35, 主角心情(隱): 2 ｜ 旗標 usedRealWine: true
   - 跳去：`a7_s08b_real_wine`
2. 身子要緊，一定係仿酒
   - 效果：數值 婚禮順利: 2, 姊妹印象(隱): -5 ｜ 旗標 usedFakeWine: true
   - 跳去：`a7_s08b_fake_wine_jenny`

---

### [a7_s08b_real_wine] 真酒落肚・酒意開始上腦
背景：banquet_hall ｜ 出場：阿軍(center/happy)

- 旁白：連敬咗五六枱，紅酒嘅後勁開始慢慢湧上嚟，塊面開始有少少熱。
- 阿軍 (happy)：「兄弟夠豪爽！不過留少少力，主家席仲有大魔王。」

→ 跳去：`a7_s09_table_toast_wave`

---

### [a7_s08b_fake_wine_jenny] Jenny 嗅到陣烏龍茶味！
背景：banquet_hall ｜ 出場：Jenny(center/smug)

- Jenny (smug)：「喂！點解你隻酒杯成浸茶味嘅？做兄弟做到你咁鬼祟？」

**[選項]**
1. 死撐：「呢隻係新出嘅無酒精特釀紅酒！」
   - 跳去：`a7_s08c_fake_bluff`
2. 老實承認：「我怕飲醉幫唔到新人執嘢呀！」
   - 跳去：`a7_s08c_fake_admit`
3. 轉返真酒：「好啦好啦唔偷雞，即刻換返杯真紅酒！」
   - 效果：解鎖特殊數值：醉意值 ｜ 數值 兄弟友誼: 4, 姊妹印象(隱): 4, 醉意值: 35, 主角心情(隱): 2 ｜ 旗標 usedRealWine: true, usedFakeWine: false
   - 跳去：`a7_s08c_switch_real_wine`

---

### [a7_s08c_switch_real_wine] 即時轉返真酒
背景：banquet_hall ｜ 出場：Jenny(center/smug)

- Jenny (smug)：「咁先似樣嘛！算你識做，記住咪再偷雞！」

→ 跳去：`a7_s09_table_toast_wave`

---

### [a7_s08c_fake_bluff] 死撐被笑到面紅
背景：banquet_hall ｜ 出場：Jenny(center/smug)
【本場效果】數值 姊妹印象(隱): -6, 兄弟友誼: -6

- Jenny (smug)：「你當我傻㗎？算，陣間波友枱同外父請嗰杯你走唔甩。」

→ 跳去：`a7_s09_fake_busted`

---

### [a7_s08c_fake_admit] 意外獲得諒解
背景：banquet_hall ｜ 出場：Onnie(center/happy)
【本場效果】數值 婚禮順利: 3, 姊妹印象(隱): 4 ｜ 好感 Onnie: 4

- Onnie (happy)：「咁又係，總要有個人保持清醒收尾。」

→ 跳去：`a7_s09_fake_busted`

---

### [a7_s09_fake_busted] 波友枱聞穿仿酒・起鬨罰飲！
背景：banquet_hall ｜ 出場：新郎(left/flustered)、阿軍(right/happy)

- 旁白：去到中學波友枱，舊隊友一聞就聞到你隻杯係烏龍茶，即刻全枱起鬨倒滿兩杯特調混合杯逼你飲！

**[選項]**
1. 硬食罰飲賠罪：「好啦好啦我自罰！」
   - 效果：解鎖特殊數值：醉意值 ｜ 數值 兄弟友誼: 4, 醉意值: 35, 體力: -6
   - 跳去：`a7_s09b_fake_drink_reply`
2. 死都唔飲，笑住推開
   - 效果：數值 兄弟友誼: -12, 新郎不滿(隱): 8
   - 跳去：`a7_s09b_fake_refuse_reply`

---

### [a7_s09b_fake_drink_reply] 全枱拍手・面紅上腦
背景：banquet_hall ｜ 出場：阿軍(center/happy)

- 阿軍 (happy)：「（大笑）夠爽快！成枱波友幫你拍晒手，不過你塊面即刻紅晒喎！」

→ 跳去：`a7_s10_father_xo`

---

### [a7_s09b_fake_refuse_reply] 被舊波友起鬨噓爆
背景：banquet_hall ｜ 出場：新郎(center/flustered)

- 旁白：成枱舊波友一齊噓咗一聲「唔夠義氣呀！」，新郎喺隔離唯有尷尬笑住打圓場。

→ 跳去：`a7_s10_father_xo`

---

### [a7_s09_table_toast_wave] 波友枱伏擊・特調混合杯
背景：banquet_hall ｜ 出場：新郎(left/flustered)、阿軍(right/happy)

- 旁白：行到中學波友枱，班舊隊友起鬨倒咗一杯可樂加啤酒加紅酒畀新郎。

**[選項]**
1. 幫新郎頂一半：「踢波輸波一齊罰，飲杯！」
   - 效果：解鎖特殊數值：醉意值 ｜ 數值 兄弟友誼: 6, 醉意值: 20, 體力: -6, 新郎不滿(隱): -8
   - 跳去：`a7_s10_father_xo`
2. 用說話幫新郎化解：「今晚仲要入洞房，唔好玩咁盡！」
   - 效果：數值 婚禮順利: 3, 兄弟友誼: 4
   - 跳去：`a7_s10_father_xo`
3. 沉默
   - 效果：數值 兄弟友誼: -6, 新郎不滿(隱): 4
   - 跳去：`a7_s10_father_xo`

---

### [a7_s10_father_xo] 突發事件・外父請飲 XO！
背景：banquet_stage ｜ 出場：新郎(center/flustered)

- 旁白：敬到主家席，新娘爸爸突然笑呵呵咁拎出一枝真・陳年 XO，親自斟滿你隻杯！呢杯冇得用烏龍茶換！
- 旁白：「後生仔今日跑上跑落好落力呀！呢杯冇得走，陪外父飲杯！」

**[選項]**
1. 硬食乾杯：「多謝世伯！祝新人百年好合！」
   - 效果：解鎖特殊數值：醉意值 ｜ 數值 婚禮順利: 5, 新郎不滿(隱): -10, 醉意值: 55, 體力: -10, 主角心情(隱): 3
   - 跳去：`a7_s10b_xo_hero`
2. 即刻拉 Gordon 出嚟擋槍：「世伯，Gordon 酒量全場最勁！」
   - 效果：解鎖特殊數值：醉意值 ｜ 數值 兄弟友誼: -6, 婚禮順利: 2, 醉意值: 15 ｜ 好感 Gordon: -6
   - 跳去：`a7_s10b_xo_gordon`
3. 禮貌推塘只抿一細啖：「多謝世伯，小小地可以喇，我陣間仲要幫手執嘢！」
   - 效果：解鎖特殊數值：醉意值 ｜ 數值 婚禮順利: -10, 新郎不滿(隱): 8, 醉意值: 15
   - 跳去：`a7_s10b_xo_polite`

---

### [a7_s10b_xo_hero] XO 一飲而盡・全枱拍爛手掌
背景：banquet_stage ｜ 出場：Marcus(center/cool)

- 旁白：你一口乾晒成杯陳年 XO，條喉嚨即刻好似著咗火咁，外父笑到拍晒你膊頭大讚「夠爽快！」。
- Marcus (cool)：「能夠喺外父手上活落嚟，呢張婚禮 CV 好睇晒。」

→ 跳去：`a7_s11_jenny_drunk`

---

### [a7_s10b_xo_gordon] Gordon 慘變擋酒專員
背景：banquet_stage ｜ 出場：Gordon(center/drunk)

- Gordon (drunk)：「……世伯好飲！等等，點解有兩張主家席嘅？？」
- 旁白：（好彩有佢頂咗大半杯，你自己只係沾咗少少酒意。）

→ 跳去：`a7_s11_jenny_drunk`

---

### [a7_s10b_xo_polite] 外父二次追擊！
背景：banquet_stage ｜ 出場：新郎(center/flustered)

- 旁白：你以為抿一細啖就過到關，點知外父笑住又幫你斟滿晒：「後生仔唔畀面世伯呀？飲完呢杯先準走！」
- 男主角：（婚禮順利度已經扣咗一截……今次點揀好？）

**[選項]**
1. 外父睇怕都好難推，唯有硬食乾杯
   - 效果：解鎖特殊數值：醉意值 ｜ 數值 婚禮順利: 8, 新郎不滿(隱): -8, 醉意值: 55, 體力: -12, 主角心情(隱): 2
   - 跳去：`a7_s10b_xo_hero`
2. 都知新郎好忙，但佢最易幫口解圍
   - 效果：數值 婚禮順利: -8, 新郎不滿(隱): 12
   - 跳去：`a7_s10c_xo_groom_save`
3. 阿軍同森都好唔飲得，但都幫手頂到一半掛
   - 效果：解鎖特殊數值：醉意值 ｜ 數值 醉意值: 25, 兄弟友誼: -10 ｜ 好感 阿軍: -6, 森: -6
   - 跳去：`a7_s10c_xo_bros_split`
4. Gordon 好易發酒瘟但都叫飲開酒，搵佢幫手一定頂晒嘅
   - 效果：數值 婚禮順利: -10 ｜ 好感 Gordon: -6
   - 跳去：`a7_s10c_xo_gordon_chaos`

---

### [a7_s10c_xo_groom_save] 新郎硬頭皮幫你解圍
背景：banquet_stage ｜ 出場：新郎(center/angry)

- 新郎 (angry)：「（轉頭低聲）外父已經夠醉，我仲要照顧晒全場……下次唔好拉我落水啦。」

→ 跳去：`a7_s11_jenny_drunk`

---

### [a7_s10c_xo_bros_split] 阿軍同森勉強幫手分半
背景：banquet_stage ｜ 出場：阿軍(left/sad)、森(right/flustered)

- 阿軍 (sad)：「（飲到皺晒眉）……幫你頂一啖算夠義氣啦，我哋真係唔飲得㗎。」

→ 跳去：`a7_s11_jenny_drunk`

---

### [a7_s10c_xo_gordon_chaos] Gordon 飲醉即時發酒瘟！
背景：banquet_stage ｜ 出場：Gordon(center/drunk)

- Gordon (drunk)：「世伯！你個女嫁錯人喇——不如考慮下——（即刻被 Marcus 撳住把口拖走）」
- 旁白：主家席靜足三秒，成場賓客都嚇呆咗！

→ 跳去：`a7_s11_jenny_drunk`

---

### [a7_s11_jenny_drunk] Jenny 飲醉・差啲搶咪爆粗！
背景：banquet_stage ｜ 出場：Jenny(left/drunk)、Onnie(right/flustered)

- 旁白：唔知幾時，飲到塊面紅晒嘅 Jenny 搖搖晃晃行近台邊，一隻手已經伸向支司儀咪！
- Jenny (drunk)：「我話畀你哋聽呀，今日真係要講返我哋中學，好 X 多好爆……」
- Onnie (flustered)：「死火啦快啲攔住佢呀！」

**[選項]**
1. 即刻衝上去遞杯蜜糖水兼幫 Onnie 拉走 Jenny
   - 效果：數值 婚禮順利: 5, 姊妹印象(隱): 10, 體力: -6 ｜ 好感 Onnie: 10, Jenny: 4
   - 跳去：`a7_s11b_jenny_saved`
2. 行埋去開玩笑叫全場拍掌掩蓋佢講粗口
   - 效果：數值 婚禮順利: 2, 兄弟友誼: 4, 主角心情(隱): 2
   - 跳去：`a7_s11b_jenny_clap`
3. Jenny 咁串，一於食花生企喺度睇佢會唔會自己爆大鑊
   - 效果：數值 婚禮順利: -16, 姊妹印象(隱): -8, 新郎不滿(隱): 8
   - 跳去：`a7_s11b_jenny_watch`

---

### [a7_s11b_jenny_saved] 成功拆除咪高峰炸彈
背景：banquet_stage ｜ 出場：Onnie(center/happy)

- Onnie (happy)：「呼……差半秒全場長輩就聽到限制級內容啦！真係多謝你！」

→ 跳去：`a7_s12_gordon_event`

---

### [a7_s11b_jenny_clap] 掌聲蓋過粗口
背景：banquet_stage ｜ 出場：Marcus(center/smug)

- Marcus (smug)：「呢招人工消音法，我可以收你一半顧問費。」

→ 跳去：`a7_s12_gordon_event`

---

### [a7_s11b_jenny_watch] 全場尷尬笑三秒
背景：banquet_stage ｜ 出場：新郎(center/angry)

- 旁白：好彩音響師反應快即刻靜音，但台上台下都明顯愣咗一愣。

→ 跳去：`a7_s12_gordon_event`

---

### [a7_s12_gordon_event] 突發事件・Gordon 嘅眼神唔多對路
背景：banquet_hall ｜ 出場：Gordon(left/smug)、Diana(right/cool)

- 旁白：正當你準備回台邊抖一抖，突然見到 Gordon 趁住 Abbie 同其他中學同學傾計，鬼鬼祟祟係咁撩 Diana⋯⋯

→ 條件跳轉：`if (!state.unlocked.heartbeat) return 'a7_s12b_gordon_intervene'; if (state.flags.heartTarget === 'diana') return 'a7_s12b_gordon_distracted_diana'; if (state.flags.heartTarget === 'alexis') return 'a7_s12b_gordon_distracted_alexis'; return 'a7_s12b_gordon_distracted';`

---

### [a7_s12b_gordon_intervene] 清醒狀態・出手處理 Gordon！
背景：banquet_hall ｜ 出場：Gordon(center/smug)

- 男主角：（因為今日冇陷入咩心動小劇場，我頭腦特別清醒——即刻睇得出 Gordon 準備自爆！）

**[選項]**
1. 即刻拉開 Gordon 救兄弟一命：「Abbie 傾計都係咁望住你呢邊呀！」
   - 效果：數值 兄弟友誼: 4, 姊妹印象(隱): 10, 婚禮順利: 4 ｜ 好感 Gordon: 6, Onnie: 6
   - 跳去：`a7_s12c_gordon_saved`
2. 走去搵 Abbie 叫佢睇實 Gordon
   - 效果：數值 兄弟友誼: -21, 姊妹印象(隱): 6, 婚禮順利: 2 ｜ 好感 Gordon: -15
   - 跳去：`a7_s12c_gordon_abbie`
3. 企喺遠處暗中食花生，睇佢幾時食檸檬
   - 效果：數值 姊妹印象(隱): -10, 婚禮順利: -13, 主角心情(隱): 3
   - 跳去：`a7_s12c_gordon_fail`

---

### [a7_s12c_gordon_saved] 成功救返 Gordon 一命
背景：banquet_hall ｜ 出場：Gordon(center/flustered)

- Gordon (flustered)：「（嚇到標冷汗）多謝兄弟……我即刻行返埋 Abbie 嗰邊先！」

→ 跳去：`a7_s13_ahgwan_toast_gate`

---

### [a7_s12c_gordon_abbie] Abbie 即刻捉人返位
背景：banquet_hall ｜ 出場：Gordon(center/angry)

- 旁白：Abbie 笑住行過嚟挽實 Gordon 隻手拖返去主枱，Gordon 臨走前勁唔忿氣咁瞪咗你一眼。

→ 跳去：`a7_s13_ahgwan_toast_gate`

---

### [a7_s12c_gordon_fail] Gordon 食咗大檸檬
背景：banquet_hall ｜ 出場：Diana(center/angry)

- 旁白：Diana 終於忍唔住冷冷叫 Gordon 行開，順便掃咗一眼成班兄弟，連你都一齊畀佢扣咗印象分。

→ 跳去：`a7_s13_ahgwan_toast_gate`

---

### [a7_s12b_gordon_distracted] 心動分心・錯過阻止 Gordon
背景：banquet_hall ｜ 出場：Momo(center/flustered)
【本場效果】數值 心動值: 20, 主角心情(隱): 3 ｜ 好感 Momo: 12

- 旁白：你本來想行過去阻止 Gordon，但啱啱見到 Momo 轉過頭望住你笑咗一笑，兩秒鐘你就完全忘記咗自己要行去邊⋯⋯
- Momo (flustered)：「做咩呆晒望住我呀？你今日飲咗酒，塊面紅晒喎。」
- 旁白：（遠處傳來 Gordon 被 Diana 冷淡趕走嘅聲音，不過你已經完全冇心機理佢。）

→ 跳去：`a7_s13_ahgwan_toast_gate`

---

### [a7_s12b_gordon_distracted_diana] 心動分心・錯過阻止 Gordon
背景：banquet_hall ｜ 出場：Diana(center/cool)
【本場效果】數值 心動值: 15, 主角心情(隱): 2 ｜ 好感 Diana: 6

- 旁白：你本來想行過去阻止 Gordon，但 Diana 撥開長髮剛剛好望過嚟一眼，你即刻呆咗兩秒，完全唔記得自己要行去邊⋯⋯
- Diana (cool)：「唔好行咁近，你哋兄弟團今日好似飲唔少。」
- 旁白：（轉個頭你先醒起 Gordon，但佢已經畀人冷淡咁打發走咗。）

→ 跳去：`a7_s13_ahgwan_toast_gate`

---

### [a7_s12b_gordon_distracted_alexis] 心動分心・錯過阻止 Gordon
背景：banquet_hall ｜ 出場：Alexis(center/happy)
【本場效果】數值 心動值: 15, 主角心情(隱): 2 ｜ 好感 Alexis: 6

- 旁白：你本來想行過去阻止 Gordon，但 Alexis 啱啱行過遞咗張紙巾畀你，笑住問你夠唔夠飽，你一分心就錯過咗時機⋯⋯
- Alexis (happy)：「你今日跑咗成日，記得飲多啲水呀！」
- 旁白：（遠處傳來 Gordon 被 Diana 冷淡趕走嘅聲音，你先恍然大悟。）

→ 跳去：`a7_s13_ahgwan_toast_gate`

---

### [a7_s13_ahgwan_toast_gate] 晚宴最後一輪
背景：banquet_hall ｜ 出場：（無）

- 旁白：最後一道甜品紅豆沙上完，大家開始起身準備送客。

→ 條件跳轉：`((state.affinity.ahgwan || 0) >= 65 ? 'a7_s13b_ahgwan_last_drink' : 'a7_s14_send_off')`

---

### [a7_s13b_ahgwan_last_drink] 隱藏場・阿軍嘅最後一杯
背景：banquet_hall ｜ 出場：阿軍(center/happy)
【本場效果】數值 兄弟友誼: 4, 主角心情(隱): 3

- 阿軍 (happy)：「{player}，過幾日飛返加拿大之前，好慶幸今日一直同你拍住上。乾一杯？」
- 男主角：（有啲唔捨得，但笑住同佢碰咗個杯。）

→ 跳去：`a7_s14_send_off`

---

### [a7_s14_send_off] 送客大合照
背景：reception_desk ｜ 出場：新郎(left/happy)、新娘(right/happy)
【本場效果】數值 婚禮順利: 2, 體力: -4

- 旁白：門口企滿準備離開嘅賓客，你幫手引導影相同謝客，最後一張大合照終於「咔嚓」定格。

→ 跳去：`a7_s15_corridor_breather`

---

### [a7_s15_corridor_breather] 晚宴尾聲・走廊最後透氣
背景：corridor ｜ 出場：森(center/neutral)

- 森 (neutral)：「就嚟完場啦。大家都辛苦晒，最後執拾完就可以返屋企。」

→ 跳去：`a7_s16_early_check`

---

### [a7_s16_early_check] 身體極限檢定
背景：banquet_hall ｜ 出場：（無）

- 旁白：賓客散得七七八八，你感覺到成個人已經去到今日嘅極限邊緣⋯⋯

**→ 提早結局檢定**（若 `體力 <= 0` 或 `醉意值 >= 85` 會即時結算提早結局）

→ 跳去：`a8_s01_cleanup_start`

---

================================================================
## 第八幕・執拾（共 14 場・act8.js）
================================================================

### [a8_s01_cleanup_start] 散席後・燈光慢慢轉暗
背景：rooftop_cleanup ｜ 出場：森(left/neutral)、阿軍(right/happy)

- 旁白：【第八幕・執拾】最後一批賓客揮手離去，成個宴會廳突然靜落嚟。地上係零散嘅綵帶同未拆嘅回禮盒。
- 森 (neutral)：「仲有最後幾箱物資同新人嘅西裝袋要搬去車度。」
- 阿軍 (happy)：「真係攰到行唔郁，但好唔捨得今日就咁完。」

→ 跳去：`a8_s02_missing_earrings`

---

### [a8_s02_missing_earrings] 最後小插曲・唔見咗新娘耳環
背景：rooftop_cleanup ｜ 出場：Alexis(left/flustered)、Onnie(right/neutral)

- Alexis (flustered)：「大鑊……新娘換衫除低嗰對珍珠耳環好似唔見咗一隻！」
- Onnie (neutral)：「大家冷靜啲，一齊望一望台邊同化妝間。」

**[選項]**
1. 開住電話電筒爬低逐張枱底搵
   - 效果：數值 婚禮順利: 4, 姊妹印象(隱): 8, 體力: -6 ｜ 好感 Alexis: 8, Onnie: 6
   - 跳去：`a8_s03_final_hub`
2. 叫森一齊核對所有化妝袋拉鍊格
   - 效果：數值 婚禮順利: 5, 兄弟友誼: 4 ｜ 好感 森: 8
   - 跳去：`a8_s03_final_hub`
3. 可能同姊妹會有下場，保留體力，坐下好過
   - 效果：數值 體力: 6, 婚禮順利: -10, 姊妹印象(隱): -4
   - 跳去：`a8_s03_final_hub`

---

### [a8_s03_final_hub] 最後十分鐘・你想陪邊個傾計？
背景：rooftop_cleanup ｜ 出場：（無）

- 旁白：耳環搵返啦！剩低最後十分鐘，大家各自收拾緊嘢。你想行去邊個隔離做今日最後一段對話？

**[選項]**
1. 陪伴郎森留低搬埋最後一箱雜物
   - 跳去：`a8_s04_sam_talk`
2. 去酒店門口送就嚟返加拿大嘅阿軍
   - 跳去：`a8_s04_ahgwan_talk`
3. 走去走廊邊陪靜靜摺回禮袋嘅 Momo
   - 跳去：`a8_s04_momo_talk`
4. 留低同成班兄弟圍埋吹水（Marcus／Gordon／新郎）
   - 跳去：`a8_s04_bros_circle`
5. 鼓起勇氣行去問 Diana 交換聯絡方式
   - 跳去：`a8_s04_false_hope_diana`
6. 鼓起勇氣行去問 Alexis 交換聯絡方式
   - 跳去：`a8_s04_false_hope_alexis`

---

### [a8_s04_false_hope_diana] 表白翻車・姊妹團即時拉黑！
背景：corridor ｜ 出場：Diana(left/angry)、Onnie(center/angry)、Jenny(right/angry)
【本場效果】數值 姊妹印象(隱): -25, 主角心情(隱): -15 ｜ 旗標 scumbagFlag: true

- 旁白：你以為今日一路累積嘅「心動值」代表有機會，點知一開口問 Diana 拎聯絡方式——
- Diana (angry)：「唔使啦，今日係我朋友婚禮，唔係相親局。」
- Onnie (angry)：「兄弟，你頭先幫手原來係有企圖㗎？」
- Jenny (angry)：「嘩，臭朵到爆！成個姊妹團以後都唔好再同佢講嘢！」

→ 跳去：`a8_s05_couple_farewell`

---

### [a8_s04_false_hope_alexis] 表白翻車・姊妹團即時拉黑！
背景：corridor ｜ 出場：Alexis(left/flustered)、Onnie(center/angry)、Jenny(right/angry)
【本場效果】數值 姊妹印象(隱): -25, 主角心情(隱): -15 ｜ 旗標 scumbagFlag: true

- 旁白：你以為今日一路累積嘅「心動值」代表有機會，點知一開口問 Alexis 拎聯絡方式——
- Alexis (flustered)：「呃……我同你其實唔熟喎，對唔住呀⋯⋯」
- Onnie (angry)：「兄弟，你頭先幫手原來係有企圖㗎？」
- Jenny (angry)：「嘩，臭朵到爆！成個姊妹團以後都唔好再同佢講嘢！」

→ 跳去：`a8_s05_couple_farewell`

---

### [a8_s04_sam_talk] 同森嘅無聲默契
背景：rooftop_cleanup ｜ 出場：森(center/happy)
【本場效果】數值 婚禮順利: 3, 兄弟友誼: 3, 主角心情(隱): 3 ｜ 好感 森: 18

- 旁白：你哋兩個將最後一個紙箱推上車，成場再冇人催、冇人嗌。
- 森 (happy)：「其實成日最辛苦嘅係你幫我頂住咁多突發事。……多謝你，兄弟。」

→ 跳去：`a8_s05_couple_farewell`

---

### [a8_s04_ahgwan_talk] 送別阿軍・異鄉約定
背景：hotel_lobby ｜ 出場：阿軍(center/happy)
【本場效果】數值 兄弟友誼: 4, 主角心情(隱): 4 ｜ 好感 阿軍: 18

- 阿軍 (happy)：「聽晚班機就飛返多倫多啦。今日有你喺度，覺得自己好似從來冇走過。」
- 阿軍 (happy)：「下次到你結婚，記住一定要預埋我！」

→ 跳去：`a8_s05_couple_farewell`

---

### [a8_s04_momo_talk] 散席後・同 Momo 嘅安靜時刻
背景：corridor ｜ 出場：Momo(center/flustered)
【本場效果】數值 心動值: 18, 主角心情(隱): 4 ｜ 好感 Momo: 18

- 旁白：成條走廊只剩返昏黃嘅燈。Momo 唔再需要撐起全場氣氛，靜靜靠住牆邊。
- Momo (flustered)：「今日好似比我預想中開心好多……（對你抿嘴一笑）你呢？」
- 男主角：「老實講，今日最開心嘅時間，應該就係同你一齊唔使扮嘢嘅呢幾分鐘。」
- Momo (flustered)：「（輕輕笑咗一下，塊面微微紅起）……你講嘢真係越來越犯規。」

→ 跳去：`a8_s05_couple_farewell`

---

### [a8_s04_bros_circle] 五個男人嘅最後吹水
背景：rooftop_cleanup ｜ 出場：Marcus(left/cool)、Gordon(right/smug)
【本場效果】數值 兄弟友誼: 4, 主角心情(隱): 3 ｜ 好感 Marcus: 8, Gordon: 6

- Gordon (smug)：「老實講，今日我表現最少有九十分啦。」
- Marcus (cool)：「如果你將嗰句『無女仔喺隔離呀』計入表演分，係有一百分嘅。」
- 旁白：成班人又笑成一團，好似朝早 7:30 仲未開始一樣。

→ 跳去：`a8_s05_couple_farewell`

---

### [a8_s05_couple_farewell] 新人最後道別
背景：hotel_lobby ｜ 出場：（無）

- 旁白：送埋所有物資上車，新郎同新娘拖住手行到你面前，講咗今日最後一句說話——

→ 條件跳轉：`((state.hidden.groomDissatisfaction >= 55 || state.stats.smoothness <= 35) ? 'a8_s06_farewell_tense' : 'a8_s06_farewell_warm')`

---

### [a8_s06_farewell_warm] 最真誠嘅「多謝兄弟」
背景：hotel_lobby ｜ 出場：新郎(left/happy)、新娘(right/happy)

- 新郎 (happy)：「{player}，今日真係辛苦晒你！改日等我哋蜜月返嚟，請你食餐好嘅！」
- 新娘 (happy)：「多謝你今日幫咗我哋咁多忙呀！」

→ 跳去：`a8_s07_midnight_walk`

---

### [a8_s06_farewell_tense] 有點尷尬嘅散場
背景：hotel_lobby ｜ 出場：新郎(center/neutral)

- 新郎 (neutral)：「……辛苦晒，今日發生好多嘢，我同老婆上去休息先啦。」
- 男主角：（……夜風吹埋嚟，突然覺得今日嘅尾聲有少少複雜。）

→ 跳去：`a8_s07_midnight_walk`

---

### [a8_s07_midnight_walk] 凌晨酒店門外
背景：rooftop_cleanup ｜ 出場：（無）

- 旁白：你鬆開條戴咗成日嘅煲呔，望住維港對面仲未熄晒嘅燈光。
- 旁白：由前一晚較鬧鐘開始，每一個決定、笑聲、失誤同心動，都終於匯聚成屬於你嘅結局。

→ 跳去：`a8_s08_ending_trigger`

---

### [a8_s08_ending_trigger] 今日嘅婚禮，正式落幕
背景：rooftop_cleanup ｜ 出場：（無）

- 旁白：【正在結算你的專屬結局……】

**→ 觸發最終 9 大結局結算**

---

================================================================
## 9 大結局總覽（按優先順序判定・endings.js）
================================================================

### 1. 體力透支・梳化英雄 [stamina_zero] — 鬧劇・提早結局 （可於第 7 幕提早觸發）
- **判定條件**：`(state) => state.stats.stamina <= 14`
- **結局內容**：你今日跑上跑落、搬嘢兼擋酒，體力終於正式歸零。當全場最熱鬧嘅時候，你已經癱咗喺酒店休息室張梳化度打鼻鼾，仲畀兄弟團影低做成 WhatsApp Sticker。
- **後記**：第二朝你醒返，發現自己身上冚住森借出嚟嘅西裝褸，電話群組多咗 99+ 條你瞓到擘大口嘅相。雖然錯過咗尾聲，但大家都承認：你今日係真係搏盡咗。

### 2. 醉爆宴會廳 [drunk_chaos] — 鬧劇・提早結局 （可於第 7 幕提早觸發）
- **判定條件**：`(state) => Boolean(state.unlocked.drunk && state.stats.drunk >= 95)`
- **結局內容**：真酒加外父 XO 嘅威力終於一次過爆發！你喺台邊攬住枝咪話要替新郎唱《單身情歌》，仲差啲將 Gordon 當成新娘咁拖落台，全場笑到反肚。
- **後記**：新娘喺台上笑到標眼淚，Jenny 竟然話你飲醉反而幾好笑。唯一嘅代價係，你跟住落嚟一年都會被兄弟團叫做「XO 戰神」。

### 3. 姊妹團公敵・臭朵兄弟 [bridesmaid_enemy] — 暗黑・臭朵結局 
- **判定條件**：`(state) => Boolean( state.hidden.bridesmaidImpression <= 25 || state.flags.scumbagFlag || (state.flags.scumbagStrikes || 0) >= 2 || (state.unlocked.heartbeat && state.stats.heartbeat >= 65 && (state.flags.heartTarget === 'diana' || state.flags.heartTarget === 'alexis')) )`
- **結局內容**：今日你同姊妹團之間嘅關係徹底爆煲——無論係踩爆人哋底線、嘴賤，定係對 Diana／Alexis 產生「心動值」諗住乘機追求，結果 Onnie 同 Jenny 聯手將你列入「永久黑名單」。
- **後記**：散席大合照嗰刻，姊妹團集體唔肯企你隔離。阿軍默默拍一拍你膊頭話：「兄弟，下次飲喜酒……你都係低調啲好。」

### 4. 新郎反面邊緣 [groom_fallout] — 暗黑・友情危機 
- **判定條件**：`(state) => state.hidden.groomDissatisfaction >= 45`
- **結局內容**：從朝早甩轆到夜晚失態，新郎積埋嘅不滿終於喺散席嗰刻爆咗出嚟。佢無大聲鬧你，只係冷冷講咗句：「今日辛苦晒，我返去休息先。」
- **後記**：返到屋企望住個兄弟群組，靜咗足足三日無人出聲。明明係十幾年中學死黨，但有啲說話同裂痕，唔知要幾耐先修補得返。

### 5. Troll爆婚禮 [troll_wedding] — 婚禮鬧劇結局 
- **判定條件**：`(state) => state.stats.smoothness <= 38`
- **結局內容**：呢場婚禮註定載入朋友圈史冊——唔係因為幾浪漫，而係因為由頭甩到尾：流程大亂、道具失蹤、全場爆笑兼崩潰，成為一場徹底 Troll 爆嘅奇幻婚禮。
- **後記**：神奇嘅係，半年後大家再約出嚟睇波，竟然無人後悔。新郎苦笑話：「起碼我哋個婚禮，成世人冇人會唔記得。」

### 6. 卸下笑臉後的妳 [momo_romance] — 唯一戀愛結局・Momo 線 
- **判定條件**：`(state) => Boolean( state.unlocked.heartbeat && state.flags.heartTarget === 'momo' && state.stats.heartbeat >= 98 && (state.affinity.momo || 0) >= 98 && state.flags.momoQuietNoticed && state.hidden.mood >= 88 && state.stats.smoothness >= 60 && !state.flags.scumbagFlag && (state.flags.scumbagStrikes || 0) < 2 )`
- **結局內容**：全場人都以為 Momo 係最無憂無慮嘅氣氛擔當，只有你喺佢安靜嗰刻，留低陪佢透咗口氣。散席後嘅走廊，佢終於唔再用誇張笑容掩飾自己。
- **後記**：佢遞返一條紙巾畀你，細聲問：「下星期唔使再幫頂酒嘅話……不如出嚟飲杯真嘢？」你笑住點頭——原來今日最意外嘅收穫，係識到佢。

### 7. 傳說級兄弟團 [legendary_bros] — 婚禮＋兄弟頂配結局 
- **判定條件**：`(state) => Boolean( state.stats.brotherhood >= 84 && state.stats.smoothness >= 86 && state.hidden.groomDissatisfaction < 15 )`
- **結局內容**：由朝早接新娘到深夜執拾，你同兄弟團配合得天衣無縫。新郎唔使操半點心，姊妹團大讚「史上最可靠兄弟團」，連長輩都問邊個係總指揮。
- **後記**：凌晨兩點，五個大男人仲著住鬆咗嘅煲呔坐喺茶記食宵夜。新郎舉起杯凍檸茶：「多謝你哋，有你哋做我兄弟，我真係好幸福。」

### 8. 完滿婚禮 [perfect_wedding] — 婚禮高分結局 
- **判定條件**：`(state) => state.stats.smoothness >= 65`
- **結局內容**：流程順暢、燈光音樂啱晒節奏、雙方長輩笑到見牙唔見眼。雖然你跑咗成日腳都軟，但望見新人喺台上交換戒指嗰刻，一切都值回票價。
- **後記**：執完最後一箱回禮，新娘同新郎仲特登留返兩盒特別版餅乾畀你。呢一日嘅婚禮，真係完滿得似電影咁。

### 9. 中游的婚禮 [mid_wedding] — 婚禮普通結局 
- **判定條件**：`() => true`
- **結局內容**：有少少甩轆、有少少尷尬、亦有幾下大家忍唔住爆笑嘅瞬間。唔算完美到可以寫成教材，亦絕對唔係災難——就係一場最貼地、最港式嘅「中游婚禮」。
- **後記**：搭尾班車返屋企途中，你碌住手機群組入面啲相，突然覺得：其實朋友之間嘅大日子，只要大家都平安開心返到屋企，就已經好夠。

