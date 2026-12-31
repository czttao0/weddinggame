# 《兄弟團大作戰》完整分支樹狀圖（GAME_FLOW_TREE）

> 由 `act1.js`～`act8.js` 及 `endings.js` 自動生成，涵蓋全部 **193 場**、**所有選項與行動摘要**、**全部數值（表面／特殊／隱藏／好感／旗標）** 及 **9 大結局優先序決策樹**。

## 1. 全劇八幕 → 九大結局總覽樹

```mermaid
flowchart TD
    A1["第 1 幕・兄弟團集合 (23 場)｜鬧鐘4分支・712房號・麥當勞・漏煲呔・姊妹初遇"]
    A2["第 2 幕・接新娘 (23 場)｜Brother Talk・企位・跳舞・攞水・問答・開門利是"]
    A3["第 3 幕・長輩斟茶 (21 場)｜紅傘・Alexis茶盤・舅父貼紙・偷聽・姊妹Hub・阿軍門檻"]
    A4["第 4 幕・午膳 (25 場)｜新郎房・落樓搬飯盒・雪菜肉絲米・問名・解鎖心動值"]
    A5["第 5 幕・外拍西九 (16 場)｜大風擋風・Diana陷阱・Momo充電・Jenny高踭鞋"]
    A6["第 6 幕・婚禮證婚 (29 場)｜迎賓Hub・BGM/戒指・Gordon試咪・宣誓・花球・森門檻"]
    A7["第 7 幕・晚宴 (43 場)｜掉彩虹・乳豬・致辭・真酒/仿酒・XO・Jenny醉酒・Gordon干預"]
    A8["第 8 幕・執拾 (13 場)｜耳環・森/阿軍/Momo/兄弟/表白陷阱・新人道別"]
    E_EARLY["提早結局檢定 (體力＜=0 或 醉意＞=85)"]
    E_FINAL["9 大結局優先序結算"]
    A1 --> A2 --> A3 --> A4 --> A5 --> A6 --> A7
    A7 --> E_EARLY
    E_EARLY -->|"未觸發"| A8 --> E_FINAL
    E_EARLY -->|"觸發"| END1["1. 體力透支・梳化英雄"]
    E_EARLY -->|"觸發"| END2["2. 醉爆宴會廳"]
    E_FINAL --> END3["3. 姊妹團公敵・臭朵兄弟"]
    E_FINAL --> END4["4. 新郎反面邊緣"]
    E_FINAL --> END5["5. Troll爆婚禮"]
    E_FINAL --> END6["6. 卸下笑臉後的妳 (Momo 唯一戀愛線)"]
    E_FINAL --> END7["7. 傳說級兄弟團"]
    E_FINAL --> END8["8. 完滿婚禮"]
    E_FINAL --> END9["9. 中游的婚禮"]
```

---

## 2.1 第一幕・兄弟團集合（共 29 場・act1.js）

```mermaid
flowchart TD
    a1_s01_night_msg["a1_s01_night_msg｜前一晚・鬧鐘抉擇"]
    a1_s02_lobby_check["a1_s02_lobby_check｜酒店 Lobby・拍卡上房"]
    a1_s02_lobby_right["a1_s02_lobby_right｜順利拍卡上樓"]
    a1_s02_lobby_wrong["a1_s02_lobby_wrong｜記錯房號・尷尬呆等"]
    a1_s03_early["a1_s03_early｜早到・遇見森與阿軍"]
    a1_s04_ontime["a1_s04_ontime｜準時・同 Marcus 搭𨋢｜「順利+2 兄弟+4 / 好感:Marcus+8」"]
    a1_s04b_mcdonalds["a1_s04b_mcdonalds｜麥當勞早餐・幫唔幫手拎去姊妹房？"]
    a1_s04c_mcd_sisters["a1_s04c_mcd_sisters｜送早餐去姊妹房"]
    a1_s04c_mcd_eat["a1_s04c_mcd_eat｜食飽先開工"]
    a1_s05_bus_skip["a1_s05_bus_skip｜巴士飛站・遲到到達｜「順利-16 新郎不滿(隱)+12 心情(隱)-12 兄弟-6」"]
    a1_s06_forgot_bowtie["a1_s06_forgot_bowtie｜遲到兼漏帶煲呔！｜「順利-16 新郎不滿(隱)+10」"]
    a1_s06_bowtie_resolve["a1_s06_bowtie_resolve｜後備煲呔救命"]
    a1_s07_room712_intro["a1_s07_room712_intro｜712 號房・五個男人嘅清晨"]
    a1_s08_gordon_vs_sam["a1_s08_gordon_vs_sam｜Gordon 推卸搬物資"]
    a1_s08b_carry_sam["a1_s08b_carry_sam｜拍住上搬紙箱"]
    a1_s08b_carry_gordon["a1_s08b_carry_gordon｜Gordon 即刻上鉤"]
    a1_s08b_carry_skip["a1_s08b_carry_skip｜氣氛有少少尷尬"]
    a1_s09_corridor_choice["a1_s09_corridor_choice｜走廊・初遇姊妹團"]
    a1_s10_meet_diana["a1_s10_meet_diana｜走廊初遇・Diana"]
    a1_s10_diana_cold["a1_s10_diana_cold｜食咗一記高冷白眼"]
    a1_s11_meet_alexis_onnie["a1_s11_meet_alexis_onnie｜走廊初遇・Alexis、Onnie 與 Jenny"]
    a1_s12_meet_momo["a1_s12_meet_momo｜走廊初遇・Momo 嘅反差｜「旗:momoChattrue sisterHelptrue」"]
    a1_s12b_momo_reply["a1_s12b_momo_reply｜Momo 燦爛一笑"]
    a1_s13_groom_check["a1_s13_groom_check｜出發前・新郎私下對話"]
    a1_s13_groom_warm["a1_s13_groom_warm｜波友之間嘅真心話｜「兄弟+3 心情(隱)+3 新郎不滿(隱)-5 / 好感:新郎+8」"]
    a1_s13_groom_cold["a1_s13_groom_cold｜新郎臉色唔太好｜「心情(隱)-9」"]
    a1_s14_ahgwan_tip["a1_s14_ahgwan_tip｜阿軍嘅細心觀察｜「好感:阿軍+4」"]
    a1_s15_gear_check["a1_s15_gear_check｜出發前最後點齊裝備"]
    a1_s16_act1_end["a1_s16_act1_end｜第一幕完・殺去新娘房！"]
    a1_s01_night_msg -->|"1. 5:45 鬧鐘（預計 6:30 出發・早到穩陣） (起始體力=75 / 心情(隱)+2 / 旗:arrival'early' alarm'5:4…"| a1_s02_lobby_check
    a1_s01_night_msg -->|"2. 6:00 鬧鐘（預計 6:45 出發・時間啱啱好） (起始體力=80 / 心情(隱)+3 / 旗:arrival'ontime' alarm'6…"| a1_s02_lobby_check
    a1_s01_night_msg -->|"3. 6:15 鬧鐘（預計 7:00 出發・博一博唔塞車） (起始體力=85 / 旗:arrival'bus_skip' alarm'6:15')"| a1_s02_lobby_check
    a1_s01_night_msg -->|"4. 6:30 鬧鐘（預計 7:00 趕出門・瞓盡佢！） (起始體力=100 / 旗:arrival'forgot_bowtie' alarm'6:3…"| a1_s02_lobby_check
    a1_s02_lobby_check -->|"1. 「唔該，712 號房！」 (心情(隱)+2 / 旗:lobbyCorrecttrue)"| a1_s02_lobby_right
    a1_s02_lobby_check -->|"2. 「應該係……721 號房？」 (姊妹印象(隱)-5 體力-5 心情(隱)-8 / 旗:lobbyCorrectfalse)"| a1_s02_lobby_wrong
    a1_s02_lobby_check -->|"3. 「係咪 718 號房呀？」 (姊妹印象(隱)-5 體力-5 心情(隱)-8 / 旗:lobbyCorrectfalse)"| a1_s02_lobby_wrong
    a1_s02_lobby_check -->|"4. 「812 號房，多謝！」 (姊妹印象(隱)-5 體力-5 心情(隱)-8 / 旗:lobbyCorrectfalse)"| a1_s02_lobby_wrong
    a1_s02_lobby_right -->|"條件:const arr = state.flags.arrival; if (arr === 'early') retu…"| a1_s03_early
    a1_s02_lobby_right -->|"條件:const arr = state.flags.arrival; if (arr === 'early') retu…"| a1_s04_ontime
    a1_s02_lobby_right -->|"條件:const arr = state.flags.arrival; if (arr === 'early') retu…"| a1_s05_bus_skip
    a1_s02_lobby_right -->|"條件:const arr = state.flags.arrival; if (arr === 'early') retu…"| a1_s06_forgot_bowtie
    a1_s02_lobby_wrong -->|"條件:const arr = state.flags.arrival; if (arr === 'early') retu…"| a1_s03_early
    a1_s02_lobby_wrong -->|"條件:const arr = state.flags.arrival; if (arr === 'early') retu…"| a1_s04_ontime
    a1_s02_lobby_wrong -->|"條件:const arr = state.flags.arrival; if (arr === 'early') retu…"| a1_s05_bus_skip
    a1_s02_lobby_wrong -->|"條件:const arr = state.flags.arrival; if (arr === 'early') retu…"| a1_s06_forgot_bowtie
    a1_s03_early -->|"1. 幫森一齊點齊物資清單 (順利+3 兄弟+4 體力-5 新郎不滿(隱)-5 / 好感:森+10)"| a1_s04b_mcdonalds
    a1_s03_early -->|"2. 同阿軍傾計敘舊，問佢返香港習唔習慣 (兄弟+4 心情(隱)+3 新郎不滿(隱)-3 / 好感:阿軍+10 / 旗:chattedAhgwanEa…"| a1_s04b_mcdonalds
    a1_s04_ontime --> a1_s04b_mcdonalds
    a1_s04b_mcdonalds -->|"1. 自動請纓幫森拎早餐落去畀姊妹 (姊妹印象(隱)+8 體力-4 順利+2 / 好感:森+6 Onnie+5 Momo+5 / 旗:sisterHe…"| a1_s04c_mcd_sisters
    a1_s04b_mcdonalds -->|"2. 自己先食個豬柳蛋漢堡回氣 (體力+8 心情(隱)+2)"| a1_s04c_mcd_eat
    a1_s04c_mcd_sisters --> a1_s07_room712_intro
    a1_s04c_mcd_eat --> a1_s07_room712_intro
    a1_s05_bus_skip --> a1_s07_room712_intro
    a1_s06_forgot_bowtie -->|"1. 搭的士即刻返屋企拎煲呔 (兄弟-14 姊妹印象(隱)-10 體力-5 心情(隱)-6 / 旗:tookTaxiHometrue)"| a1_s06_bowtie_resolve
    a1_s06_forgot_bowtie -->|"2. 先唔戴煲呔完成朝早行程，午膳再決定 (新郎不滿(隱)+20 心情(隱)-8 姊妹印象(隱)-20 / 旗:bowtieChoice'wait_l…"| a1_s06_bowtie_resolve
    a1_s06_forgot_bowtie -->|"3. 提議「不如所有兄弟一齊唔戴煲呔」 (新郎不滿(隱)+25 兄弟-21 / 旗:bowtieChoice'nobody_wears')"| a1_s06_bowtie_resolve
    a1_s06_bowtie_resolve --> a1_s07_room712_intro
    a1_s07_room712_intro --> a1_s08_gordon_vs_sam
    a1_s08_gordon_vs_sam -->|"1. 即刻行埋去：「森，我同你一齊搬！」 (體力-14 兄弟+6 順利+3 心情(隱)+2 / 好感:森+12 Gordon-3 / 旗:helped…"| a1_s08b_carry_sam
    a1_s08_gordon_vs_sam -->|"2. 用 Marcus 式話術氹 Gordon：「啲姊妹最鍾意大隻搬重嘢嘅男人喎。」 (順利+3 兄弟+3 心情(隱)+2 / 好感:Marcus-5…"| a1_s08b_carry_gordon
    a1_s08_gordon_vs_sam -->|"3. 扮睇手機置身事外，慳返啲體力 (兄弟-11 順利-8 新郎不滿(隱)+6 / 好感:森-10 阿軍-5)"| a1_s08b_carry_skip
    a1_s08b_carry_sam --> a1_s09_corridor_choice
    a1_s08b_carry_gordon --> a1_s09_corridor_choice
    a1_s08b_carry_skip --> a1_s09_corridor_choice
    a1_s09_corridor_choice -->|"1. 行去左邊：高冷美人 Diana 獨自喺𨋢口睇住一堆重袋"| a1_s10_meet_diana
    a1_s09_corridor_choice -->|"2. 行去中間：Alexis 好似跌晒一地花瓣"| a1_s11_meet_alexis_onnie
    a1_s09_corridor_choice -->|"3. 行去右邊：氣氛擔當 Momo 自己一個企喺窗邊發呆"| a1_s12_meet_momo
    a1_s10_meet_diana -->|"1. 正正經經幫手拎：「冇問題，我即刻幫你送過去。」 (姊妹印象(隱)+10 順利+3 體力-5 心動+5 / 好感:Diana+8 / 旗:sist…"| a1_s13_groom_check
    a1_s10_meet_diana -->|"2. 忍唔住撩佢兩句：「我係兄弟團之{player}，而家即刻幫靚靚姊妹送花先！」 (姊妹印象(隱)-15 心情(隱)+5 / 好感:Diana-12…"| a1_s10_diana_cold
    a1_s10_diana_cold --> a1_s13_groom_check
    a1_s11_meet_alexis_onnie -->|"1. 踎低默默幫 Alexis 執返花瓣，唔好理兩個鬧交 (姊妹印象(隱)+10 順利+3 體力-5 心情(隱)+2 心動+5 / 好感:Alexis…"| a1_s13_groom_check
    a1_s11_meet_alexis_onnie -->|"2. 講句爛笑話打圓場：「當提早綵排撒花囉！」 (姊妹印象(隱)-5 心情(隱)+2 / 好感:Jenny+4 Onnie-5)"| a1_s13_groom_check
    a1_s12_meet_momo -->|"1. 輕聲回覆：「OK！等我幫你啦！」 (姊妹印象(隱)+5 心情(隱)+3 心動+3 / 好感:Momo+5 / 旗:momoQuietNotice…"| a1_s12b_momo_reply
    a1_s12_meet_momo -->|"2. 配合佢講笑：「收到！Momo 小姐講乜都照做！」 (姊妹印象(隱)+6 心動+10 / 好感:Momo+10)"| a1_s12b_momo_reply
    a1_s12_meet_momo -->|"3. 開心地回覆：「好在有氣氛擔當，陣間靠你喇！」 (姊妹印象(隱)+5 心情(隱)+2 心動+5 / 好感:Momo+5 / 旗:momoQuiet…"| a1_s12b_momo_reply
    a1_s12b_momo_reply --> a1_s13_groom_check
    a1_s13_groom_check -->|"條件:(state.hidden.groomDissatisfaction ＞= 20 ? 'a1_s13_groom_c…"| a1_s13_groom_cold
    a1_s13_groom_check -->|"條件:(state.hidden.groomDissatisfaction ＞= 20 ? 'a1_s13_groom_c…"| a1_s13_groom_warm
    a1_s13_groom_warm --> a1_s14_ahgwan_tip
    a1_s13_groom_cold --> a1_s14_ahgwan_tip
    a1_s14_ahgwan_tip --> a1_s15_gear_check
    a1_s15_gear_check --> a1_s16_act1_end
    a1_s16_act1_end --> a2_s01_brother_talk
```

---

## 2.2 第二幕・接新娘（共 26 場・act2.js）

```mermaid
flowchart TD
    a2_s01_brother_talk["a2_s01_brother_talk｜新娘房門前・Brother Talk"]
    a2_s01b_brother_talk_reply["a2_s01b_brother_talk_reply｜新娘房門前・重聚笑聲"]
    a2_s02_door_standoff["a2_s02_door_standoff｜門口對峙・Momo 同 Jenny"]
    a2_s02b_stand_position["a2_s02b_stand_position｜玩遊戲前・你想企邊個位？"]
    a2_s03_game1_dance["a2_s03_game1_dance｜Game 1・女團舞挑戰"]
    a2_s04_dance_hard["a2_s04_dance_hard｜爆汗神演出・姊妹團狂叫｜「兄弟+6」"]
    a2_s04_dance_steal_spotlight["a2_s04_dance_steal_spotlight｜C 位太搶鏡・Gordon 當場寸爆！｜「兄弟-10 新郎不滿(隱)+10 / 好感:Gordon-6 新郎-6」"]
    a2_s04_dance_mid["a2_s04_dance_mid｜穩陣過關・氣氛平穩"]
    a2_s04_dance_lazy["a2_s04_dance_lazy｜hea 跳被斷正"]
    a2_s04b_thirsty_choice["a2_s04b_thirsty_choice｜跳完舞好口渴・問邊個攞水？"]
    a2_s04c_water_sister_cool["a2_s04c_water_sister_cool｜姊妹冷淡回應｜「體力+2 姊妹印象(隱)-4 心情(隱)-4」"]
    a2_s04c_water_diana["a2_s04c_water_diana｜Diana 遞出細支礦泉水｜「體力+5 姊妹印象(隱)+6 心動+6 心情(隱)+3 / 好感:Diana+8」"]
    a2_s04c_water_alexis["a2_s04c_water_alexis｜Alexis 論盡遞水｜「體力+5 姊妹印象(隱)+6 心動+6 心情(隱)+2 / 好感:Alexis+8」"]
    a2_s04c_water_momo["a2_s04c_water_momo｜Momo 嘅冰凍飲品｜「體力+5 姊妹印象(隱)+6 心動+6 心情(隱)+2 / 好感:Momo+8 / 旗:momoChattrue」"]
    a2_s04c_water_sam["a2_s04c_water_sam｜森嘅萬能背囊｜「體力+6 順利+2 兄弟+4 / 好感:森+6」"]
    a2_s05_gordon_showoff["a2_s05_gordon_showoff｜Gordon 搶鏡差啲撞跌道具"]
    a2_s06_game2_quiz["a2_s06_game2_quiz｜Game 2・新郎問答考驗"]
    a2_s07_quiz_silent["a2_s07_quiz_silent｜沉默十秒・時間到！"]
    a2_s07_quiz_beg["a2_s07_quiz_beg｜Alexis 偷畀提示！"]
    a2_s07_quiz_bluff["a2_s07_quiz_bluff｜「風筒」震撼全場"]
    a2_s08_onnie_jenny_clash["a2_s08_onnie_jenny_clash｜Onnie 同 Jenny 嘅暗湧"]
    a2_s08b_groom_money["a2_s08b_groom_money｜新郎細聲黑面"]
    a2_s08b_bargain_cold["a2_s08b_bargain_cold｜姊妹嫌孤寒"]
    a2_s09_red_packet["a2_s09_red_packet｜開門利是・好意頭成交"]
    a2_s10_door_open["a2_s10_door_open｜開門！新娘登場｜「心情(隱)+2 順利+2」"]
    a2_s11_act2_end["a2_s11_act2_end｜第二幕完・轉場斟茶"]
    a2_s01_brother_talk -->|"1. 「咪係阿軍去加拿大之前囉！」"| a2_s01b_brother_talk_reply
    a2_s01_brother_talk -->|"2. 「係咪機場個次，送阿軍機個次囉！」"| a2_s01b_brother_talk_reply
    a2_s01_brother_talk -->|"3. （沉默）"| a2_s01b_brother_talk_reply
    a2_s01b_brother_talk_reply --> a2_s02_door_standoff
    a2_s02_door_standoff --> a2_s02b_stand_position
    a2_s02b_stand_position -->|"1. 企最前排 C 位（近姊妹團，鏡頭最清晰） (姊妹印象(隱)+6 順利+2 體力-4 / 好感:Momo+4 Diana+3 / 旗:gamePo…"| a2_s03_game1_dance
    a2_s02b_stand_position -->|"2. 企新郎隔離（穩陣照應，方便隨時救場） (順利+3 兄弟+3 新郎不滿(隱)-4 / 好感:新郎+5 / 旗:gamePosition'middl…"| a2_s03_game1_dance
    a2_s02b_stand_position -->|"3. 縮去後排企森同阿軍隔離（低調省體力） (體力-2 兄弟+4 姊妹印象(隱)-4 / 好感:森+5 阿軍+4 / 旗:gamePosition'b…"| a2_s03_game1_dance
    a2_s03_game1_dance -->|"1. 豁出去跳到爆汗！連表情管理都做足 (姊妹印象(隱)+12 順利+4 體力-18 心情(隱)+3 / 好感:Onnie+6 Momo+8 新郎+4… (條件)"| a2_s04_dance_steal_spotlight
    a2_s03_game1_dance -->|"1. 豁出去跳到爆汗！連表情管理都做足 (姊妹印象(隱)+12 順利+4 體力-18 心情(隱)+3 / 好感:Onnie+6 Momo+8 新郎+4… (條件)"| a2_s04_dance_hard
    a2_s03_game1_dance -->|"2. 正常配合跳齊基本動作（穩陣交差） (兄弟+3 姊妹印象(隱)+5 順利+3 體力-6 / 好感:Onnie+3 / 旗:danceEffort'…"| a2_s04_dance_mid
    a2_s03_game1_dance -->|"3. 企喺後排 hea 跳兼扮扭傷腳偷懶 (兄弟-11 姊妹印象(隱)-12 順利-10 新郎不滿(隱)+12 心情(隱)-6 / 好感:Jenny-…"| a2_s04_dance_lazy
    a2_s04_dance_hard --> a2_s04b_thirsty_choice
    a2_s04_dance_steal_spotlight --> a2_s04b_thirsty_choice
    a2_s04_dance_mid --> a2_s04b_thirsty_choice
    a2_s04_dance_lazy --> a2_s04b_thirsty_choice
    a2_s04b_thirsty_choice -->|"1. 問企喺門邊嘅高冷美人 Diana 借水 (條件)"| a2_s04c_water_sister_cool
    a2_s04b_thirsty_choice -->|"1. 問企喺門邊嘅高冷美人 Diana 借水 (條件)"| a2_s04c_water_diana
    a2_s04b_thirsty_choice -->|"2. 問捧住紙箱嘅 Alexis 攞水 (條件)"| a2_s04c_water_sister_cool
    a2_s04b_thirsty_choice -->|"2. 問捧住紙箱嘅 Alexis 攞水 (條件)"| a2_s04c_water_alexis
    a2_s04b_thirsty_choice -->|"3. 問揸住兩支飲品嘅 Momo 攞水 (條件)"| a2_s04c_water_sister_cool
    a2_s04b_thirsty_choice -->|"3. 問揸住兩支飲品嘅 Momo 攞水 (條件)"| a2_s04c_water_momo
    a2_s04b_thirsty_choice -->|"4. 返去搵伴郎森攞兄弟團後備水"| a2_s04c_water_sam
    a2_s04c_water_sister_cool --> a2_s05_gordon_showoff
    a2_s04c_water_diana --> a2_s05_gordon_showoff
    a2_s04c_water_alexis --> a2_s05_gordon_showoff
    a2_s04c_water_momo --> a2_s05_gordon_showoff
    a2_s04c_water_sam --> a2_s05_gordon_showoff
    a2_s05_gordon_showoff -->|"1. 即刻拉 Gordon 返嚟：「好啦好啦留返啲力氣陣間搬嘢！」 (姊妹印象(隱)+6 順利+2 兄弟+3 / 好感:Diana+5 Gordon+…"| a2_s06_game2_quiz
    a2_s05_gordon_showoff -->|"2. 跟住起鬨吹口哨：「兄弟團好嘢！」 (姊妹印象(隱)-10 順利-6 新郎不滿(隱)+6 / 好感:Diana-8 Gordon+6)"| a2_s06_game2_quiz
    a2_s05_gordon_showoff -->|"3. 跟住姊妹團畀反應：「Wowww」 (姊妹印象(隱)-5 / 好感:Diana-8 Gordon+6)"| a2_s06_game2_quiz
    a2_s05_gordon_showoff -->|"4. 沉默 (心情(隱)-3)"| a2_s06_game2_quiz
    a2_s06_game2_quiz -->|"1. 保持沉默，由新郎自己諗 (順利-10 新郎不滿(隱)+6)"| a2_s07_quiz_silent
    a2_s06_game2_quiz -->|"2. 厚住面皮幫新郎向姊妹團求提示 (姊妹印象(隱)+10 順利+3 兄弟+3 新郎不滿(隱)-5 / 好感:新郎+6 Alexis+5)"| a2_s07_quiz_beg
    a2_s06_game2_quiz -->|"3. 求其大聲講個答案救場：「係風筒呀！」 (順利+2 兄弟+3 姊妹印象(隱)+6 心情(隱)+2)"| a2_s07_quiz_bluff
    a2_s07_quiz_silent --> a2_s08_onnie_jenny_clash
    a2_s07_quiz_beg --> a2_s08_onnie_jenny_clash
    a2_s07_quiz_bluff --> a2_s08_onnie_jenny_clash
    a2_s08_onnie_jenny_clash -->|"1. 順住 Onnie 講：「開門梗係要誠意，兄弟我哋加碼到 $3,888 好唔好？」 (順利+4 姊妹印象(隱)+8 新郎不滿(隱)+10 兄弟-6…"| a2_s08b_groom_money
    a2_s08_onnie_jenny_clash -->|"2. 企硬幫新郎講價：「$1,888 已經好意頭啦，大家唔好傷和氣！」 (兄弟+6 新郎不滿(隱)-6 姊妹印象(隱)-10 順利-4 / 好感:新郎…"| a2_s08b_bargain_cold
    a2_s08_onnie_jenny_clash -->|"3. 沉默是金 (順利-8 兄弟+3 / 好感:Marcus+10)"| a2_s09_red_packet
    a2_s08_onnie_jenny_clash -->|"4. 大叫：「開門、開門、開門！」 (兄弟+3 順利+2 姊妹印象(隱)-4)"| a2_s09_red_packet
    a2_s08b_groom_money --> a2_s09_red_packet
    a2_s08b_bargain_cold --> a2_s09_red_packet
    a2_s09_red_packet --> a2_s10_door_open
    a2_s10_door_open --> a2_s11_act2_end
    a2_s11_act2_end --> a3_s01_tea_arrive
```

---

## 2.3 第三幕・長輩斟茶（共 31 場・act3.js）

```mermaid
flowchart TD
    a3_s01_tea_arrive["a3_s01_tea_arrive｜酒店套房・斟茶準備"]
    a3_s02_red_umbrella["a3_s02_red_umbrella｜突發・唔見咗紅傘同熱水！"]
    a3_s03_alexis_tray_crisis["a3_s03_alexis_tray_crisis｜Alexis 笨拙茶盤危機！"]
    a3_s04_help_alexis["a3_s04_help_alexis｜穩住全場・Alexis 鬆一口氣"]
    a3_s04_help_sam["a3_s04_help_sam｜Onnie 穩住茶盤"]
    a3_s04_flirt_alexis["a3_s04_flirt_alexis｜全場結冰・臭朵警告！"]
    a3_s04b_gold_label["a3_s04b_gold_label｜地下執到「新娘舅父」貼紙"]
    a3_s04c_label_alexis["a3_s04c_label_alexis｜Alexis 即刻貼返好"]
    a3_s04c_label_diana["a3_s04c_label_diana｜Diana 妥善收好"]
    a3_s04c_label_momo["a3_s04c_label_momo｜Momo 讚你眼利"]
    a3_s04c_label_jenny["a3_s04c_label_jenny｜Jenny 接過貼紙"]
    a3_s05_elder_questions["a3_s05_elder_questions｜長輩連環靈魂拷問"]
    a3_s05b_elder_rush_backfire["a3_s05b_elder_rush_backfire｜催長輩反效果"]
    a3_s05b_elder_chok_cold["a3_s05b_elder_chok_cold｜姊妹集體零反應"]
    a3_s06_pantry_clash["a3_s06_pantry_clash｜茶水間門外・意外聽到"]
    a3_s06b_pantry_jenny["a3_s06b_pantry_jenny｜被打斷嘅火藥味"]
    a3_s06b_pantry_delay["a3_s06b_pantry_delay｜拖慢大合照流程"]
    a3_s06b_girls_school_secret["a3_s06b_girls_school_secret｜女校舊怨・暗湧嘅真相"]
    a3_s06c_tea_sister_hub["a3_s06c_tea_sister_hub｜斟茶空檔・幫邊位姊妹手？"]
    a3_s06d_help_diana["a3_s06d_help_diana｜守住金飾盒・Diana 嘅微笑｜「順利+3 姊妹印象(隱)+6 心動+6 / 好感:Diana+10 / 旗:sisterHelptrue」"]
    a3_s06d_help_alexis["a3_s06d_help_alexis｜整齊利是封・Alexis 大感激｜「順利+3 姊妹印象(隱)+6 心動+6 心情(隱)+3 / 好感:Alexis+10 / 旗:sister…"]
    a3_s06d_help_momo["a3_s06d_help_momo｜花絮鏡頭・Momo 偷影返你｜「順利+2 姊妹印象(隱)+6 心動+6 心情(隱)+2 / 好感:Momo+10 / 旗:momoChattrue…"]
    a3_s07_ahgwan_gate["a3_s07_ahgwan_gate｜短暫喘氣"]
    a3_s07_ahgwan_nostalgia["a3_s07_ahgwan_nostalgia｜窗邊・阿軍嘅真心話"]
    a3_s08_gordon_balcony["a3_s08_gordon_balcony｜露台・Gordon 偷懶自拍"]
    a3_s08b_gordon_wk_right["a3_s08b_gordon_wk_right｜答啱西九文化區"]
    a3_s08b_gordon_wk_wrong["a3_s08b_gordon_wk_wrong｜記錯外拍地點"]
    a3_s09_impression_check["a3_s09_impression_check｜斟茶完畢・姊妹團風向"]
    a3_s09_warm["a3_s09_warm｜姊妹團主動遞水｜「體力+5 心情(隱)+2 / 好感:Momo+5 Onnie+4」"]
    a3_s09_cold["a3_s09_cold｜冷淡對待｜「心情(隱)-6」"]
    a3_s10_act3_end["a3_s10_act3_end｜第三幕完・終於有得食午飯！"]
    a3_s01_tea_arrive --> a3_s02_red_umbrella
    a3_s02_red_umbrella -->|"1. 即刻自己衝落樓下搵紅傘 (體力-15 順利+5 兄弟+4 / 好感:森+8 新郎+4)"| a3_s03_alexis_tray_crisis
    a3_s02_red_umbrella -->|"2. 留低幫手斟熱水，叫 Gordon 落去跑腿：「你跑得最快嘛！」 (順利+3 兄弟-7 / 好感:Gordon-10)"| a3_s03_alexis_tray_crisis
    a3_s02_red_umbrella -->|"3. 責怪阿森：「你唔係負責睇住啲物資咩？快啲去搵返把紅傘啦，我哋都唔知放喺邊。」 (順利-8 姊妹印象(隱)-10 兄弟-7 / 好感:森-10)"| a3_s03_alexis_tray_crisis
    a3_s03_alexis_tray_crisis -->|"1. 即刻幫 Alexis 接實茶盤，細聲講：「唔使驚。」 (姊妹印象(隱)+10 順利+5 體力-5 心情(隱)+2 心動+6 / 好感:Alexi…"| a3_s04_help_alexis
    a3_s03_alexis_tray_crisis -->|"2. 企喺隔離，交畀 Onnie 處理 (順利+5 / 好感:Onnie+8)"| a3_s04_help_sam
    a3_s03_alexis_tray_crisis -->|"3. 接住茶盤乘機講：「手震唔緊要，拖住我就定啦。」 (姊妹印象(隱)-20 新郎不滿(隱)+10 順利+5 體力-5 心情(隱)+2 / 好感:Al…"| a3_s04_flirt_alexis
    a3_s04_help_alexis --> a3_s04b_gold_label
    a3_s04_help_sam --> a3_s04b_gold_label
    a3_s04_flirt_alexis --> a3_s04b_gold_label
    a3_s04b_gold_label -->|"1. 交畀 Alexis (順利+3 姊妹印象(隱)+4 / 好感:Alexis+8)"| a3_s04c_label_alexis
    a3_s04b_gold_label -->|"2. 交畀 Diana (順利+3 姊妹印象(隱)+4 / 好感:Diana+8)"| a3_s04c_label_diana
    a3_s04b_gold_label -->|"3. 交畀 Momo (順利+2 姊妹印象(隱)+4 心動+4 / 好感:Momo+8 / 旗:momoChattrue sisterHelptrue)"| a3_s04c_label_momo
    a3_s04b_gold_label -->|"4. 交畀 Jenny (順利+2 姊妹印象(隱)+2 / 好感:Jenny+8)"| a3_s04c_label_jenny
    a3_s04c_label_alexis --> a3_s05_elder_questions
    a3_s04c_label_diana --> a3_s05_elder_questions
    a3_s04c_label_momo --> a3_s05_elder_questions
    a3_s04c_label_jenny --> a3_s05_elder_questions
    a3_s05_elder_questions -->|"1. 笑笑口敷衍過關：「姨婆我努力緊啦，你今日條絲巾好靚呀！」 (順利+3 心情(隱)+2)"| a3_s06_pantry_clash
    a3_s05_elder_questions -->|"2. 轉移火力指向隔離：「Gordon 準備求婚啦，問佢啦！」 (心情(隱)+3 兄弟-7 / 好感:Gordon-4)"| a3_s06_pantry_clash
    a3_s05_elder_questions -->|"3. 笑笑口敷衍過關：「哈哈…」 (順利+3 心情(隱)-3)"| a3_s06_pantry_clash
    a3_s05_elder_questions -->|"4. 乘機 chok 下姊妹感情狀態：「有無姊妹都係未拍拖呀，可以一齊過嚟答！」 (姊妹印象(隱)-20 心情(隱)+2)"| a3_s05b_elder_chok_cold
    a3_s05_elder_questions -->|"5. 主動幫手維持秩序，催促三姨婆同親戚快啲排隊影相 (順利-8 新郎不滿(隱)+10 / 好感:新郎-6)"| a3_s05b_elder_rush_backfire
    a3_s05b_elder_rush_backfire --> a3_s06_pantry_clash
    a3_s05b_elder_chok_cold --> a3_s06_pantry_clash
    a3_s06_pantry_clash -->|"1. 輕輕敲門扮唔知：「兩位姊妹，新郎催影大合照啦！」 (順利+4 姊妹印象(隱)-4 / 好感:Onnie+6 Jenny-10)"| a3_s06b_pantry_jenny
    a3_s06_pantry_clash -->|"2. 即刻退後兩步當無聽到 (順利-6 心情(隱)+2)"| a3_s06b_pantry_delay
    a3_s06_pantry_clash -->|"3. 繼續偷聽，了解更多詳情 (心情(隱)+2 / 旗:knowsGirlsSchoolSecrettrue)"| a3_s06b_girls_school_secret
    a3_s06b_pantry_jenny --> a3_s06c_tea_sister_hub
    a3_s06b_pantry_delay --> a3_s06c_tea_sister_hub
    a3_s06b_girls_school_secret --> a3_s06c_tea_sister_hub
    a3_s06c_tea_sister_hub -->|"1. 「條件」 幫高冷美人 Diana 睇住放滿龍鳳鈪嘅金飾盒"| a3_s06d_help_diana
    a3_s06c_tea_sister_hub -->|"2. 「條件」 幫 Alexis 按順序執齊長輩派嘅利是封"| a3_s06d_help_alexis
    a3_s06c_tea_sister_hub -->|"3. 「條件」 幫 Momo 舉手機影幾張自然花絮相"| a3_s06d_help_momo
    a3_s06c_tea_sister_hub -->|"4. 留低幫森執拾空茶杯 (順利+3 兄弟+4 / 好感:森+6)"| a3_s07_ahgwan_gate
    a3_s06d_help_diana --> a3_s07_ahgwan_gate
    a3_s06d_help_alexis --> a3_s07_ahgwan_gate
    a3_s06d_help_momo --> a3_s07_ahgwan_gate
    a3_s07_ahgwan_gate -->|"條件:((state.affinity.ahgwan // 0) ＞= 60 ? 'a3_s07_ahgwan_nosta…"| a3_s07_ahgwan_nostalgia
    a3_s07_ahgwan_gate -->|"條件:((state.affinity.ahgwan // 0) ＞= 60 ? 'a3_s07_ahgwan_nosta…"| a3_s08_gordon_balcony
    a3_s07_ahgwan_nostalgia -->|"1. 「你下次返香港，隨時約班兄弟出嚟踢波！」 (兄弟+4 心情(隱)+2 / 好感:阿軍+10)"| a3_s08_gordon_balcony
    a3_s07_ahgwan_nostalgia -->|"2. 「係呀，雖然有時嘈到頭痛，但好過無人理。」 (兄弟+4 心情(隱)+2 / 好感:阿軍+5)"| a3_s08_gordon_balcony
    a3_s07_ahgwan_nostalgia -->|"3. 「係呀，加拿大又貴又要畀 Tips，都係香港好。」 (兄弟-7 心情(隱)+2 / 好感:阿軍-10)"| a3_s08_gordon_balcony
    a3_s08_gordon_balcony -->|"1. 西九 (兄弟+3 姊妹印象(隱)+6 順利+2 / 好感:Gordon+4 Onnie+4)"| a3_s08b_gordon_wk_right
    a3_s08_gordon_balcony -->|"2. 香港公園 (順利-6)"| a3_s08b_gordon_wk_wrong
    a3_s08_gordon_balcony -->|"3. 藝術館門外 (順利-6)"| a3_s08b_gordon_wk_wrong
    a3_s08b_gordon_wk_right --> a3_s09_impression_check
    a3_s08b_gordon_wk_wrong --> a3_s09_impression_check
    a3_s09_impression_check -->|"條件:(state.hidden.bridesmaidImpression ＞= 55 ? 'a3_s09_warm' :…"| a3_s09_warm
    a3_s09_impression_check -->|"條件:(state.hidden.bridesmaidImpression ＞= 55 ? 'a3_s09_warm' :…"| a3_s09_cold
    a3_s09_warm --> a3_s10_act3_end
    a3_s09_cold --> a3_s10_act3_end
    a3_s10_act3_end --> a4_s01_lunch_arrive
```

---

## 2.4 第四幕・午膳（共 24 場・act4.js）

```mermaid
flowchart TD
    a4_s01_lunch_arrive["a4_s01_lunch_arrive｜新郎房・外賣飯盒時間"]
    a4_s01b_downstairs_help["a4_s01b_downstairs_help｜落唔落樓下幫手拎飯盒同物資？"]
    a4_s01c_help_marcus["a4_s01c_help_marcus｜Marcus 記低呢筆數"]
    a4_s01c_help_yes["a4_s01c_help_yes｜樓下大堂・順利推齊飯盒"]
    a4_s01c_help_no["a4_s01c_help_no｜留喺新郎房攤一陣"]
    a4_s02_lunch_menu["a4_s02_lunch_menu｜新郎房・揀邊個飯盒？"]
    a4_s03_seat_hub["a4_s03_seat_hub｜新郎房・坐邊一邊食飯？"]
    a4_s04_marcus_tease["a4_s04_marcus_tease｜兄弟暗寸・重色輕友｜「兄弟-8 新郎不滿(隱)+6」"]
    a4_s04_bro_table["a4_s04_bro_table｜兄弟吹水圈・踢波同八卦｜「兄弟+6 體力+4 心情(隱)+3 / 好感:阿軍+8 Marcus+6 Gordon+4」"]
    a4_s04_logistics_table["a4_s04_logistics_table｜後勤苦力組・邊食邊對 Run-down｜「順利+5 姊妹印象(隱)+6 體力-2 / 好感:森+10 Onnie+8」"]
    a4_s04_sister_pick["a4_s04_sister_pick｜揀一位姊妹傾計"]
    a4_s04_sister_diana["a4_s04_sister_diana｜Diana・冷淡之中嘅感謝｜「姊妹印象(隱)+6 順利+2 心動+10 / 好感:Diana+10」"]
    a4_s04_sister_alexis["a4_s04_sister_alexis｜Alexis・遞多對筷子｜「姊妹印象(隱)+6 心動+10 心情(隱)+2 / 好感:Alexis+10」"]
    a4_s04_sister_momo["a4_s04_sister_momo｜Momo・突然沉默嘅一瞬｜「旗:momoChattrue」"]
    a4_s04_sister_momo_reply["a4_s04_sister_momo_reply｜Momo・輕聲道謝"]
    a4_s07_heartbeat_check["a4_s07_heartbeat_check｜食完飯・收拾餐盒"]
    a4_s07_heartbeat_unlock["a4_s07_heartbeat_unlock｜特別瞬間・解鎖「心動值」（Momo）｜「解鎖:心動 / 心動+12 心情(隱)+3 / 好感:Momo+8 / 旗:momoQuiet…"]
    a4_s07_heartbeat_unlock_diana["a4_s07_heartbeat_unlock_diana｜錯覺心動・解鎖「心動值」（Diana）｜「解鎖:心動 / 心動+12 心情(隱)+2 / 好感:Diana+4 / 旗:h…"]
    a4_s07_heartbeat_unlock_alexis["a4_s07_heartbeat_unlock_alexis｜錯覺心動・解鎖「心動值」（Alexis）｜「解鎖:心動 / 心動+12 心情(隱)+2 / 好感:Alexis+4 / …"]
    a4_s08_midday_groom_check["a4_s08_midday_groom_check｜午間匯報・新郎睇法"]
    a4_s08_groom_nice["a4_s08_groom_nice｜新郎安心大讚｜「心情(隱)+2 兄弟+4」"]
    a4_s08_groom_tense["a4_s08_groom_tense｜新郎語氣依然繃緊｜「心情(隱)-6」"]
    a4_s09_pre_van_chat["a4_s09_pre_van_chat｜上旅遊巴前五分鐘"]
    a4_s10_act4_end["a4_s10_act4_end｜第四幕完・直衝西九文化區"]
    a4_s01_lunch_arrive --> a4_s01b_downstairs_help
    a4_s01b_downstairs_help -->|"1. 「走！我陪你落樓下幫手搬上嚟！」 (體力-12 順利+4 兄弟+3 姊妹印象(隱)+6 心情(隱)+3 / 好感:森+8 Onnie+4 / 旗…"| a4_s01c_help_yes
    a4_s01b_downstairs_help -->|"2. 「唔好意思，我喺房睇住啲嘢順便抖兩分鐘先……」 (體力+6 順利-6 新郎不滿(隱)+4 / 好感:森-4 / 旗:helpedLunchPic…"| a4_s01c_help_no
    a4_s01b_downstairs_help -->|"3. 推 Marcus 出去：「本身安排你嘅崗位就係體力勞動啦」 (兄弟-6 心情(隱)+2 / 好感:Marcus-8 / 旗:helpedLunc…"| a4_s01c_help_marcus
    a4_s01c_help_marcus --> a4_s02_lunch_menu
    a4_s01c_help_yes --> a4_s02_lunch_menu
    a4_s01c_help_no --> a4_s02_lunch_menu
    a4_s02_lunch_menu -->|"1. 雪菜肉絲米外賣飯盒 (體力+6 心情(隱)+3 / 旗:ateSnowVegNoodletrue)"| a4_s03_seat_hub
    a4_s02_lunch_menu -->|"2. 叉燒煎蛋飯盒＋凍檸茶 (體力+8 心情(隱)+3)"| a4_s03_seat_hub
    a4_s02_lunch_menu -->|"3. 海南雞飯外賣飯盒 (體力+8 心情(隱)+3)"| a4_s03_seat_hub
    a4_s02_lunch_menu -->|"4. 三文治 (體力+5)"| a4_s03_seat_hub
    a4_s03_seat_hub -->|"1. 同兄弟團圍埋喺窗邊吹水（阿軍／Gordon／Marcus）"| a4_s04_bro_table
    a4_s03_seat_hub -->|"2. 企喺茶几邊同森／Onnie 邊食邊對下午西九 Run-down"| a4_s04_logistics_table
    a4_s03_seat_hub -->|"3. 行去隔離張梳化，同嚟攞飯盒嘅姊妹傾計 (條件)"| a4_s04_marcus_tease
    a4_s03_seat_hub -->|"3. 行去隔離張梳化，同嚟攞飯盒嘅姊妹傾計 (條件)"| a4_s04_sister_pick
    a4_s04_marcus_tease --> a4_s04_sister_pick
    a4_s04_bro_table --> a4_s07_heartbeat_check
    a4_s04_logistics_table --> a4_s07_heartbeat_check
    a4_s04_sister_pick -->|"1. 同安靜睇手機嘅高冷美人 Diana 傾兩句"| a4_s04_sister_diana
    a4_s04_sister_pick -->|"2. 同搵唔到筷子嘅 Alexis 傾兩句"| a4_s04_sister_alexis
    a4_s04_sister_pick -->|"3. 同突然安靜落嚟嘅 Momo 傾兩句"| a4_s04_sister_momo
    a4_s04_sister_diana --> a4_s07_heartbeat_check
    a4_s04_sister_alexis --> a4_s07_heartbeat_check
    a4_s04_sister_momo -->|"1. 低聲遞張紙巾畀 Momo：「食完飯唔急，你可以靜靜抖一陣。」 (心動+16 姊妹印象(隱)+8 心情(隱)+3 / 好感:Momo+14 Dia…"| a4_s04_sister_momo_reply
    a4_s04_sister_momo -->|"2. 禮貌同梳化嗰邊嘅姊妹寒暄，唔好打擾佢 (姊妹印象(隱)+4 / 好感:Momo+4)"| a4_s07_heartbeat_check
    a4_s04_sister_momo_reply --> a4_s07_heartbeat_check
    a4_s07_heartbeat_check -->|"條件:if (state.stats.heartbeat ＞= 10 && state.hidden.bridesmaid…"| a4_s07_heartbeat_unlock_diana
    a4_s07_heartbeat_check -->|"條件:if (state.stats.heartbeat ＞= 10 && state.hidden.bridesmaid…"| a4_s07_heartbeat_unlock_alexis
    a4_s07_heartbeat_check -->|"條件:if (state.stats.heartbeat ＞= 10 && state.hidden.bridesmaid…"| a4_s07_heartbeat_unlock
    a4_s07_heartbeat_check -->|"條件:if (state.stats.heartbeat ＞= 10 && state.hidden.bridesmaid…"| a4_s08_midday_groom_check
    a4_s07_heartbeat_unlock --> a4_s08_midday_groom_check
    a4_s07_heartbeat_unlock_diana --> a4_s08_midday_groom_check
    a4_s07_heartbeat_unlock_alexis --> a4_s08_midday_groom_check
    a4_s08_midday_groom_check -->|"條件:(state.hidden.groomDissatisfaction ＜ 25 ? 'a4_s08_groom_ni…"| a4_s08_groom_nice
    a4_s08_midday_groom_check -->|"條件:(state.hidden.groomDissatisfaction ＜ 25 ? 'a4_s08_groom_ni…"| a4_s08_groom_tense
    a4_s08_groom_nice --> a4_s09_pre_van_chat
    a4_s08_groom_tense --> a4_s09_pre_van_chat
    a4_s09_pre_van_chat --> a4_s10_act4_end
    a4_s10_act4_end --> a5_s01_wk_arrive
```

---

## 2.5 第五幕・外拍（共 18 場・act5.js）

```mermaid
flowchart TD
    a5_s01_wk_arrive["a5_s01_wk_arrive｜西九文化區・海濱草地"]
    a5_s02_wind_crisis["a5_s02_wind_crisis｜大風突襲・頭紗飛走危機！"]
    a5_s02b_wind_coat_backfire["a5_s02b_wind_coat_backfire｜唔齊裝・吹到凍晒"]
    a5_s03_group_hub["a5_s03_group_hub｜外拍空檔・揀邊組跟住"]
    a5_s04_diana_route["a5_s04_diana_route｜西九海邊・Diana"]
    a5_s04_diana_reject["a5_s04_diana_reject｜當眾食檸檬・臭朵傳遍姊妹團"]
    a5_s04_momo_route["a5_s04_momo_route｜西九海邊・卸下笑臉嘅 Momo｜「旗:momoChattrue」"]
    a5_s04_momo_recharge["a5_s04_momo_recharge｜海邊充電・安慰 Momo"]
    a5_s04_momo_fine["a5_s04_momo_fine｜Momo 扮笑帶過"]
    a5_s04_momo_heart["a5_s04_momo_heart｜海風之中・心跳加速"]
    a5_s04_bro_shoot["a5_s04_bro_shoot｜兄弟搞鬼大合照｜「兄弟+6 體力-4 心情(隱)+4 / 好感:阿軍+8 Marcus+8」"]
    a5_s05_gordon_pickup["a5_s05_gordon_pickup｜Gordon 偷撩女仔・女友突然來電"]
    a5_s06_jenny_heels["a5_s06_jenny_heels｜Jenny 高踭鞋陷草地"]
    a5_s06b_jenny_caught["a5_s06b_jenny_caught｜影低黑圖被當場斷正"]
    a5_s07_sunset_check["a5_s07_sunset_check｜黃昏維港・心情檢定"]
    a5_s07_mood_high["a5_s07_mood_high｜微風同笑聲剛剛好｜「體力+4」"]
    a5_s07_mood_low["a5_s07_mood_low｜有點疲倦同悶悶不樂"]
    a5_s08_act5_end["a5_s08_act5_end｜第五幕完・趕返酒店證婚！"]
    a5_s01_wk_arrive --> a5_s02_wind_crisis
    a5_s02_wind_crisis -->|"1. 即刻企去上風位用西裝褸幫姊妹團同新娘擋風 (姊妹印象(隱)+12 順利-4 兄弟-6 體力-14 心情(隱)+2 / 好感:Onnie+8 Di…"| a5_s02b_wind_coat_backfire
    a5_s02_wind_crisis -->|"2. 衝去救攝影師塊反光板，順便幫森壓住道具箱 (順利+5 兄弟+3 體力-14 / 好感:森+10)"| a5_s03_group_hub
    a5_s02_wind_crisis -->|"3. 舉手機影低大家頭髮亂飛嘅黑圖笑到肚痛 (姊妹印象(隱)-10 順利-10 心情(隱)+5 新郎不滿(隱)+8 / 好感:Jenny-6 Onni…"| a5_s03_group_hub
    a5_s02b_wind_coat_backfire --> a5_s03_group_hub
    a5_s03_group_hub -->|"1. 去睇下被風吹到披肩亂飛嘅高冷美人 Diana"| a5_s04_diana_route
    a5_s03_group_hub -->|"2. 行去海邊欄杆搵獨自沉默嘅 Momo"| a5_s04_momo_route
    a5_s03_group_hub -->|"3. 同兄弟團（阿軍／Marcus）研究搞鬼大合照 Pose"| a5_s04_bro_shoot
    a5_s04_diana_route -->|"1. 正正經經幫佢執返個髮夾同披肩：「企入面啲無咁當風。」 (姊妹印象(隱)+8 順利+2 心動+15 / 好感:Diana+10)"| a5_s05_gordon_pickup
    a5_s04_diana_route -->|"2. 乘機靠近講：「風咁大，不如我企近啲擋風？」 (姊妹印象(隱)-20 順利-6 心情(隱)-6 / 好感:Diana-20 / 旗:scumbag…"| a5_s04_diana_reject
    a5_s04_diana_reject --> a5_s05_gordon_pickup
    a5_s04_momo_route -->|"1. 語帶輕鬆咁講：「無呀，都係吹下海風充下電。」"| a5_s04_momo_recharge
    a5_s04_momo_route -->|"2. 笑笑口鼓勵佢：「但係有你氣氛真係好好呀！」 (姊妹印象(隱)+4 心情(隱)+3 / 好感:Momo+6)"| a5_s05_gordon_pickup
    a5_s04_momo_route -->|"3. 問佢有無事"| a5_s04_momo_fine
    a5_s04_momo_recharge -->|"1. 「攰就唔好逼自己笑，我陪你吹多兩分鐘風。」 (解鎖:心動 / 心動+25 姊妹印象(隱)+8 心情(隱)+5 / 好感:Momo+20 / 旗:…"| a5_s04_momo_heart
    a5_s04_momo_recharge -->|"2. 「其實你唔講嘢嗰陣都幾可愛。」 (解鎖:心動 / 心動+20 姊妹印象(隱)+6 心情(隱)+4 / 好感:Momo+14 / 旗:momoQu…"| a5_s04_momo_heart
    a5_s04_momo_recharge -->|"3. 「咁你慢慢充，我行開啲唔阻你！」 (姊妹印象(隱)+4 / 好感:Momo+4)"| a5_s05_gordon_pickup
    a5_s04_momo_fine --> a5_s05_gordon_pickup
    a5_s04_momo_heart --> a5_s05_gordon_pickup
    a5_s04_bro_shoot --> a5_s05_gordon_pickup
    a5_s05_gordon_pickup --> a5_s06_jenny_heels
    a5_s06_jenny_heels -->|"1. 拎森預備好嘅膠袋同紙巾幫手清理鞋踭 (姊妹印象(隱)+8 順利+3 體力-4 / 好感:Jenny+10 森+4)"| a5_s07_sunset_check
    a5_s06_jenny_heels -->|"2. 當睇唔到，快啲返上旅遊巴嘆冷氣 (體力+4 姊妹印象(隱)-4)"| a5_s07_sunset_check
    a5_s06_jenny_heels -->|"3. 記起 Jenny 好串，即刻影低笑佢先！ (姊妹印象(隱)-12 心情(隱)+3 / 好感:Jenny-15)"| a5_s06b_jenny_caught
    a5_s06b_jenny_caught --> a5_s07_sunset_check
    a5_s07_sunset_check -->|"條件:(state.hidden.mood ＞= 55 ? 'a5_s07_mood_high' : 'a5_s07_mo…"| a5_s07_mood_high
    a5_s07_sunset_check -->|"條件:(state.hidden.mood ＞= 55 ? 'a5_s07_mood_high' : 'a5_s07_mo…"| a5_s07_mood_low
    a5_s07_mood_high --> a5_s08_act5_end
    a5_s07_mood_low --> a5_s08_act5_end
    a5_s08_act5_end --> a6_s01_ceremony_prep
```

---

## 2.6 第六幕・婚禮（共 30 場・act6.js）

```mermaid
flowchart TD
    a6_s01_ceremony_prep["a6_s01_ceremony_prep｜證婚禮堂・開場前廿分鐘"]
    a6_s01b_guest_reception["a6_s01b_guest_reception｜接待處・幫邊位姊妹迎賓？"]
    a6_s01c_rec_diana["a6_s01c_rec_diana｜VIP 接待・Diana 嘅配合｜「順利+3 姊妹印象(隱)+6 心動+6 / 好感:Diana+10」"]
    a6_s01c_rec_alexis["a6_s01c_rec_alexis｜簽到枱・Alexis 搵返支金筆｜「順利+3 姊妹印象(隱)+6 心動+6 心情(隱)+2 / 好感:Alexis+10」"]
    a6_s01c_rec_momo["a6_s01c_rec_momo｜影相角・Momo 嘅笑容｜「順利+2 姊妹印象(隱)+6 心動+10 心情(隱)+2 / 好感:Momo+10 / 旗:momoChattrue」"]
    a6_s02_pre_ceremony_crisis["a6_s02_pre_ceremony_crisis｜證婚前突發連環危機！"]
    a6_s03_fix_bgm["a6_s03_fix_bgm｜音響神救場・成功駁線"]
    a6_s03_find_ring["a6_s03_find_ring｜搵返戒指盒・驚險過關"]
    a6_s03_calm_groom["a6_s03_calm_groom｜定住新郎・老友之間嘅信任"]
    a6_s03b_gordon_mic_check["a6_s03b_gordon_mic_check｜Gordon 試咪差啲講錯嘢"]
    a6_s03b_gossip_reply["a6_s03b_gossip_reply｜姊妹團深有同感"]
    a6_s03c_lawyer_briefing["a6_s03c_lawyer_briefing｜律師最後提點"]
    a6_s04_groom_trust["a6_s04_groom_trust｜進場前最後安排"]
    a6_s04_trust_high["a6_s04_trust_high｜新郎安心把流程交畀你｜「兄弟+3 順利+3」"]
    a6_s04_trust_low["a6_s04_trust_low｜新郎唔敢將關鍵位交畀你｜「心情(隱)-12 順利-6」"]
    a6_s04b_flower_petals["a6_s04b_flower_petals｜走廊派花瓣筒・細路仔大亂"]
    a6_s04c_jenny_weak["a6_s04c_jenny_weak｜Jenny 覺得你好弱"]
    a6_s05_march_in["a6_s05_march_in｜大門打開・婚禮進行曲｜「心情(隱)+3」"]
    a6_s05b_dad_handover["a6_s05b_dad_handover｜父親交棒・全場靜咗一秒｜「心情(隱)+3」"]
    a6_s06_vow_moment["a6_s06_vow_moment｜交換戒指・我願意"]
    a6_s06b_kiss_cheers["a6_s06b_kiss_cheers｜禮成・歡呼與花瓣雨"]
    a6_s06c_signing_cert["a6_s06c_signing_cert｜簽署結婚證書"]
    a6_s07_bridesmaid_check["a6_s07_bridesmaid_check｜證婚後・姊妹團嘅態度"]
    a6_s07_sisters_warm["a6_s07_sisters_warm｜姊妹團大讚「最可靠兄弟」｜「順利+2 心情(隱)+2」"]
    a6_s07_sisters_cold["a6_s07_sisters_cold｜合照企最邊位｜「心情(隱)-6」"]
    a6_s07b_bouquet_toss["a6_s07b_bouquet_toss｜拋花球大混戰｜「心情(隱)+2」"]
    a6_s08_photo_marathon["a6_s08_photo_marathon｜影相馬拉松｜「體力-6」"]
    a6_s08b_fatigue_fumble["a6_s08b_fatigue_fumble｜體力見底・合照差啲失足｜「順利-6 心情(隱)-6」"]
    a6_s08c_sam_chat["a6_s08c_sam_chat｜後台五分鐘・森嘅放心｜「順利+3 兄弟+3 心情(隱)+3」"]
    a6_s09_act6_end["a6_s09_act6_end｜第六幕完・晚宴開席！"]
    a6_s01_ceremony_prep --> a6_s01b_guest_reception
    a6_s01b_guest_reception -->|"1. 幫 Diana 派場刊同指引 VIP 座位"| a6_s01c_rec_diana
    a6_s01b_guest_reception -->|"2. 幫 Alexis 執齊賓客簽名筆同回禮券"| a6_s01c_rec_alexis
    a6_s01b_guest_reception -->|"3. 幫 Momo 招呼年輕朋友影即影即有"| a6_s01c_rec_momo
    a6_s01c_rec_diana --> a6_s02_pre_ceremony_crisis
    a6_s01c_rec_alexis --> a6_s02_pre_ceremony_crisis
    a6_s01c_rec_momo --> a6_s02_pre_ceremony_crisis
    a6_s02_pre_ceremony_crisis -->|"1. 衝去控制室用自己電話駁藍牙救 BGM！ (順利+6 體力-14 兄弟+3 新郎不滿(隱)+6 / 好感:森+8 Onnie+6)"| a6_s03_fix_bgm
    a6_s02_pre_ceremony_crisis -->|"2. 幫手喺後台同新娘房之間狂搵結婚戒指盒！ (順利-5 姊妹印象(隱)+8 體力-14 新郎不滿(隱)-10 / 好感:新郎+8 Alexis+6)"| a6_s03_find_ring
    a6_s02_pre_ceremony_crisis -->|"3. 留低陪住新郎做深呼吸，交畀森同 Marcus 救場 (兄弟+8 順利-6 新郎不滿(隱)-10 心情(隱)+2 / 好感:新郎+10 Marcu…"| a6_s03_calm_groom
    a6_s03_fix_bgm --> a6_s03b_gordon_mic_check
    a6_s03_find_ring --> a6_s03b_gordon_mic_check
    a6_s03_calm_groom --> a6_s03b_gordon_mic_check
    a6_s03b_gordon_mic_check -->|"1. 即刻補鑊：「我哋嘅靚女新娘都好快出嚟喇，各位賓客請準備關手機靜音，儀式好快開始！」 (順利+3 姊妹印象(隱)+4 兄弟+3)"| a6_s03c_lawyer_briefing
    a6_s03b_gordon_mic_check -->|"2. 忍笑望住 Gordon 即刻縮成一團 (心情(隱)+2 順利-3)"| a6_s03c_lawyer_briefing
    a6_s03b_gordon_mic_check -->|"3. 走去後面同姊妹講 Gordon 壞話 (姊妹印象(隱)+5 順利-8 心情(隱)+2 / 好感:Gordon-6 Momo+4 Onnie+4)"| a6_s03b_gossip_reply
    a6_s03b_gossip_reply --> a6_s03c_lawyer_briefing
    a6_s03c_lawyer_briefing --> a6_s04_groom_trust
    a6_s04_groom_trust -->|"條件:(state.hidden.groomDissatisfaction ＜ 30 ? 'a6_s04_trust_hi…"| a6_s04_trust_high
    a6_s04_groom_trust -->|"條件:(state.hidden.groomDissatisfaction ＜ 30 ? 'a6_s04_trust_hi…"| a6_s04_trust_low
    a6_s04_trust_high --> a6_s04b_flower_petals
    a6_s04_trust_low --> a6_s04b_flower_petals
    a6_s04b_flower_petals -->|"1. 笑住哄返兩個細路仔，講明「新娘出門先可以撒」 (順利+3 姊妹印象(隱)+6 體力-4 / 好感:Jenny+4 Onnie+4)"| a6_s05_march_in
    a6_s04b_flower_petals -->|"2. 交畀家長處理，自己返去睇住大門 (順利+2)"| a6_s05_march_in
    a6_s04b_flower_petals -->|"3. 安慰 Jenny：「小朋友係咁喇...」 (姊妹印象(隱)-4 / 好感:Jenny-6)"| a6_s04c_jenny_weak
    a6_s04c_jenny_weak --> a6_s05_march_in
    a6_s05_march_in --> a6_s05b_dad_handover
    a6_s05b_dad_handover --> a6_s06_vow_moment
    a6_s06_vow_moment -->|"1. 帶頭大力拍掌歡呼，推高全場氣氛 (順利+3 兄弟+3 心情(隱)+3 體力-3 / 好感:阿軍+6 新郎+4)"| a6_s06b_kiss_cheers
    a6_s06_vow_moment -->|"2. 幫阿軍遞張紙巾，一齊安靜望住呢一刻 (兄弟+4 心情(隱)+4 / 好感:阿軍+10)"| a6_s06b_kiss_cheers
    a6_s06b_kiss_cheers -->|"1. 舉機連拍幫新人紀錄呢一秒 (順利+2 兄弟+4 心情(隱)+2)"| a6_s06c_signing_cert
    a6_s06b_kiss_cheers -->|"2. 帶頭撒晒成筒花瓣做電影感慢動作 (順利+3 姊妹印象(隱)+4 心情(隱)+3)"| a6_s06c_signing_cert
    a6_s06b_kiss_cheers -->|"3. 舉高雙手帶頭起鬨歡呼：「錫耐啲呀！」 (順利+3 兄弟+3 心情(隱)+3 體力-5 / 好感:新郎+4)"| a6_s06c_signing_cert
    a6_s06c_signing_cert --> a6_s07_bridesmaid_check
    a6_s07_bridesmaid_check -->|"條件:(state.hidden.bridesmaidImpression ＞= 60 ? 'a6_s07_sisters…"| a6_s07_sisters_warm
    a6_s07_bridesmaid_check -->|"條件:(state.hidden.bridesmaidImpression ＞= 60 ? 'a6_s07_sisters…"| a6_s07_sisters_cold
    a6_s07_sisters_warm --> a6_s07b_bouquet_toss
    a6_s07_sisters_cold --> a6_s07b_bouquet_toss
    a6_s07b_bouquet_toss --> a6_s08_photo_marathon
    a6_s08_photo_marathon -->|"條件:if (state.stats.stamina ＜= 25) return 'a6_s08b_fatigue_fum…"| a6_s08b_fatigue_fumble
    a6_s08_photo_marathon -->|"條件:if (state.stats.stamina ＜= 25) return 'a6_s08b_fatigue_fum…"| a6_s08c_sam_chat
    a6_s08_photo_marathon -->|"條件:if (state.stats.stamina ＜= 25) return 'a6_s08b_fatigue_fum…"| a6_s09_act6_end
    a6_s08b_fatigue_fumble -->|"條件:((state.affinity.sam // 0) ＞= 65 ? 'a6_s08c_sam_chat' : 'a…"| a6_s08c_sam_chat
    a6_s08b_fatigue_fumble -->|"條件:((state.affinity.sam // 0) ＞= 65 ? 'a6_s08c_sam_chat' : 'a…"| a6_s09_act6_end
    a6_s08c_sam_chat --> a6_s09_act6_end
    a6_s09_act6_end --> a7_s01_banquet_prep
```

---

## 2.7 第七幕・晚宴（共 67 場・act7.js）

```mermaid
flowchart TD
    a7_s01_banquet_prep["a7_s01_banquet_prep｜宴會廳・華燈初上"]
    a7_s02_reception_hub["a7_s02_reception_hub｜開席前迎賓・你想守邊個崗位？"]
    a7_s02b_rec_desk["a7_s02b_rec_desk｜人情簽到枱・零錯漏｜「順利+4 姊妹印象(隱)+6 心動+4 / 好感:Alexis+8 Onnie+6」"]
    a7_s02b_rainbow["a7_s02b_rainbow｜掉彩虹耍樂區・突發爭議｜「兄弟+3 心情(隱)+2 / 好感:阿軍+6 Gordon+4」"]
    a7_s02c_rainbow_diana["a7_s02c_rainbow_diana｜忙裡偷閒・Diana 嚟掉彩虹！"]
    a7_s02d_rainbow_diana_pass["a7_s02d_rainbow_diana_pass｜Diana 微笑拎走獎品"]
    a7_s02d_rainbow_diana_retry["a7_s02d_rainbow_diana_retry｜Diana 再試一次"]
    a7_s02c_rainbow_alexis["a7_s02c_rainbow_alexis｜忙裡偷閒・Alexis 嚟掉彩虹！"]
    a7_s02d_rainbow_alexis_pass["a7_s02d_rainbow_alexis_pass｜Alexis 開心到彈起"]
    a7_s02d_rainbow_alexis_retry["a7_s02d_rainbow_alexis_retry｜Alexis 認真再挑戰"]
    a7_s02c_rainbow_momo["a7_s02c_rainbow_momo｜忙裡偷閒・Momo 嚟掉彩虹！｜「旗:momoChattrue」"]
    a7_s02d_rainbow_momo_pass["a7_s02d_rainbow_momo_pass｜Momo 笑住拎公仔"]
    a7_s02d_rainbow_momo_retry["a7_s02d_rainbow_momo_retry｜Momo 唔服輸再掉"]
    a7_s02b_photo_wall["a7_s02b_photo_wall｜Backdrop 影相區・控制人龍｜「順利+3 姊妹印象(隱)+8 心動+6 / 好感:Diana+6 Momo+6」"]
    a7_s03_seating_chaos["a7_s03_seating_chaos｜開席前・調位小混亂"]
    a7_s03b_gordon_abbie_table["a7_s03b_gordon_abbie_table｜朋友枱・Abbie 到場"]
    a7_s04_march_in_prep["a7_s04_march_in_prep｜開場前五分鐘・燈光與進場門"]
    a7_s04b_first_march_in["a7_s04b_first_march_in｜第一次進場・成長片段與歡呼｜「心情(隱)+3」"]
    a7_s05_suckling_pig["a7_s05_suckling_pig｜第一道菜・鴻運乳豬全體"]
    a7_s05b_sister_table_hub["a7_s05b_sister_table_hub｜晚宴中場・去邊枱寒暄？"]
    a7_s05c_chat_diana["a7_s05c_chat_diana｜姊妹枱・同 Diana 寒暄"]
    a7_s05d_diana_cold["a7_s05d_diana_cold｜踩中地雷・Diana 冷漠拒絕"]
    a7_s05c_chat_alexis["a7_s05c_chat_alexis｜姊妹枱・幫 Alexis 夾餸｜「姊妹印象(隱)+6 心動+8 心情(隱)+2 / 好感:Alexis+10」"]
    a7_s05c_chat_momo["a7_s05c_chat_momo｜宴會廳角落・Momo 嘅真笑｜「姊妹印象(隱)+6 心動+12 心情(隱)+3 / 好感:Momo+12 / 旗:momoQuietNoticed…"]
    a7_s05c_chat_bros["a7_s05c_chat_bros｜兄弟枱・重提中學球賽｜「兄弟+4 心情(隱)+3 / 好感:阿軍+6 Marcus+6」"]
    a7_s06_speech_crisis["a7_s06_speech_crisis｜突發！司儀突然嗌兄弟代表致辭"]
    a7_s06b_speech_you_fail["a7_s06b_speech_you_fail｜狀態差仲頂硬上・致辭炒車！｜「順利-8 新郎不滿(隱)+6 體力-6」"]
    a7_s06b_speech_you["a7_s06b_speech_you｜你上台致辭・全場鼓掌｜「順利+3 兄弟+4 姊妹印象(隱)+6 新郎不滿(隱)-8 體力-4 / 好感:新郎+8 新娘+6」"]
    a7_s06b_speech_marcus["a7_s06b_speech_marcus｜Marcus 棟篤笑級致辭｜「順利+4 兄弟+3 心情(隱)+3 / 好感:Marcus+10」"]
    a7_s06b_speech_gordon["a7_s06b_speech_gordon｜Gordon 致辭變個人騷｜「順利-10 姊妹印象(隱)-6 心情(隱)+2」"]
    a7_s07_second_march_in["a7_s07_second_march_in｜第二次進場・切蛋糕儀式"]
    a7_s07b_stamina_sos["a7_s07b_stamina_sos｜體力告急・後台求生抉擇！"]
    a7_s07c_rest_miss["a7_s07c_rest_miss｜錯過幫手拎換衫袋"]
    a7_s08_toast_wine["a7_s08_toast_wine｜敬酒前・真酒定仿酒？"]
    a7_s08b_real_wine["a7_s08b_real_wine｜真酒落肚・酒意開始上腦"]
    a7_s08b_fake_wine_jenny["a7_s08b_fake_wine_jenny｜Jenny 嗅到陣烏龍茶味！"]
    a7_s08c_switch_real_wine["a7_s08c_switch_real_wine｜即時轉返真酒"]
    a7_s08c_fake_bluff["a7_s08c_fake_bluff｜死撐被笑到面紅｜「姊妹印象(隱)-6 兄弟-6」"]
    a7_s08c_fake_admit["a7_s08c_fake_admit｜意外獲得諒解｜「順利+3 姊妹印象(隱)+4 / 好感:Onnie+4」"]
    a7_s09_fake_busted["a7_s09_fake_busted｜波友枱聞穿仿酒・起鬨罰飲！"]
    a7_s09b_fake_drink_reply["a7_s09b_fake_drink_reply｜全枱拍手・面紅上腦"]
    a7_s09b_fake_refuse_reply["a7_s09b_fake_refuse_reply｜被舊波友起鬨噓爆"]
    a7_s09_table_toast_wave["a7_s09_table_toast_wave｜波友枱伏擊・特調混合杯"]
    a7_s10_father_xo["a7_s10_father_xo｜突發事件・外父請飲 XO！"]
    a7_s10b_xo_hero["a7_s10b_xo_hero｜XO 一飲而盡・全枱拍爛手掌"]
    a7_s10b_xo_gordon["a7_s10b_xo_gordon｜Gordon 慘變擋酒專員"]
    a7_s10b_xo_polite["a7_s10b_xo_polite｜外父二次追擊！"]
    a7_s10c_xo_groom_save["a7_s10c_xo_groom_save｜新郎硬頭皮幫你解圍"]
    a7_s10c_xo_bros_split["a7_s10c_xo_bros_split｜阿軍同森勉強幫手分半"]
    a7_s10c_xo_gordon_chaos["a7_s10c_xo_gordon_chaos｜Gordon 飲醉即時發酒瘟！"]
    a7_s11_jenny_drunk["a7_s11_jenny_drunk｜Jenny 飲醉・差啲搶咪爆粗！"]
    a7_s11b_jenny_saved["a7_s11b_jenny_saved｜成功拆除咪高峰炸彈"]
    a7_s11b_jenny_clap["a7_s11b_jenny_clap｜掌聲蓋過粗口"]
    a7_s11b_jenny_watch["a7_s11b_jenny_watch｜全場尷尬笑三秒"]
    a7_s12_gordon_event["a7_s12_gordon_event｜突發事件・Gordon 嘅眼神唔多對路"]
    a7_s12b_gordon_intervene["a7_s12b_gordon_intervene｜清醒狀態・出手處理 Gordon！"]
    a7_s12c_gordon_saved["a7_s12c_gordon_saved｜成功救返 Gordon 一命"]
    a7_s12c_gordon_abbie["a7_s12c_gordon_abbie｜Abbie 即刻捉人返位"]
    a7_s12c_gordon_fail["a7_s12c_gordon_fail｜Gordon 食咗大檸檬"]
    a7_s12b_gordon_distracted["a7_s12b_gordon_distracted｜心動分心・錯過阻止 Gordon｜「心動+20 心情(隱)+3 / 好感:Momo+12」"]
    a7_s12b_gordon_distracted_diana["a7_s12b_gordon_distracted_diana｜心動分心・錯過阻止 Gordon｜「心動+15 心情(隱)+2 / 好感:Diana+6」"]
    a7_s12b_gordon_distracted_alexis["a7_s12b_gordon_distracted_alexis｜心動分心・錯過阻止 Gordon｜「心動+15 心情(隱)+2 / 好感:Alexis+6」"]
    a7_s13_ahgwan_toast_gate["a7_s13_ahgwan_toast_gate｜晚宴最後一輪"]
    a7_s13b_ahgwan_last_drink["a7_s13b_ahgwan_last_drink｜隱藏場・阿軍嘅最後一杯｜「兄弟+4 心情(隱)+3」"]
    a7_s14_send_off["a7_s14_send_off｜送客大合照｜「順利+2 體力-4」"]
    a7_s15_corridor_breather["a7_s15_corridor_breather｜晚宴尾聲・走廊最後透氣"]
    a7_s16_early_check["a7_s16_early_check｜身體極限檢定"]
    a7_s01_banquet_prep --> a7_s02_reception_hub
    a7_s02_reception_hub -->|"1. 人情簽到枱（幫 Alexis 同 Onnie 收人情寫禮金簿）"| a7_s02b_rec_desk
    a7_s02_reception_hub -->|"2. 掉彩虹耍樂區（陪阿軍同 Gordon 睇住個攤位）"| a7_s02b_rainbow
    a7_s02_reception_hub -->|"3. Backdrop 影相區（幫 Diana 同 Momo 排隊帶位影相）"| a7_s02b_photo_wall
    a7_s02b_rec_desk --> a7_s03_seating_chaos
    a7_s02b_rainbow -->|"1. 笑住送份細獎哄佢開心：「好意頭啦，大家玩得開心！」 (順利+3 體力-2) (條件)"| a7_s03_seating_chaos
    a7_s02b_rainbow -->|"1. 笑住送份細獎哄佢開心：「好意頭啦，大家玩得開心！」 (順利+3 體力-2) (條件)"| a7_s02c_rainbow_momo
    a7_s02b_rainbow -->|"1. 笑住送份細獎哄佢開心：「好意頭啦，大家玩得開心！」 (順利+3 體力-2) (條件)"| a7_s02c_rainbow_diana
    a7_s02b_rainbow -->|"1. 笑住送份細獎哄佢開心：「好意頭啦，大家玩得開心！」 (順利+3 體力-2) (條件)"| a7_s02c_rainbow_alexis
    a7_s02b_rainbow -->|"2. 禮貌堅持規則：「壓界唔計㗎，不如畀多一個代幣你再掉！」 (順利+2 兄弟+2) (條件)"| a7_s03_seating_chaos
    a7_s02b_rainbow -->|"2. 禮貌堅持規則：「壓界唔計㗎，不如畀多一個代幣你再掉！」 (順利+2 兄弟+2) (條件)"| a7_s02c_rainbow_momo
    a7_s02b_rainbow -->|"2. 禮貌堅持規則：「壓界唔計㗎，不如畀多一個代幣你再掉！」 (順利+2 兄弟+2) (條件)"| a7_s02c_rainbow_diana
    a7_s02b_rainbow -->|"2. 禮貌堅持規則：「壓界唔計㗎，不如畀多一個代幣你再掉！」 (順利+2 兄弟+2) (條件)"| a7_s02c_rainbow_alexis
    a7_s02c_rainbow_diana -->|"1. 悄悄鬆手放水：「睇唔到壓界，算你中獎！」 (姊妹印象(隱)+6 心動+8 心情(隱)+3 / 好感:Diana+8)"| a7_s02d_rainbow_diana_pass
    a7_s02c_rainbow_diana -->|"2. 笑住公正嚴明：「規矩就係規矩，不過我請你再掉一次！」 (順利+3 姊妹印象(隱)+4 心情(隱)+2 / 好感:Diana+4)"| a7_s02d_rainbow_diana_retry
    a7_s02d_rainbow_diana_pass --> a7_s03_seating_chaos
    a7_s02d_rainbow_diana_retry --> a7_s03_seating_chaos
    a7_s02c_rainbow_alexis -->|"1. 悄悄鬆手放水：「睇唔到壓界，算你中獎！」 (姊妹印象(隱)+6 心動+8 心情(隱)+3 / 好感:Alexis+8)"| a7_s02d_rainbow_alexis_pass
    a7_s02c_rainbow_alexis -->|"2. 笑住公正嚴明：「規矩就係規矩，不過我請你再掉一次！」 (順利+3 姊妹印象(隱)+4 心情(隱)+2 / 好感:Alexis+4)"| a7_s02d_rainbow_alexis_retry
    a7_s02d_rainbow_alexis_pass --> a7_s03_seating_chaos
    a7_s02d_rainbow_alexis_retry --> a7_s03_seating_chaos
    a7_s02c_rainbow_momo -->|"1. 悄悄鬆手放水：「睇唔到壓界，算你中獎！」 (姊妹印象(隱)+6 心動+8 心情(隱)+3 / 好感:Momo+8)"| a7_s02d_rainbow_momo_pass
    a7_s02c_rainbow_momo -->|"2. 笑住公正嚴明：「規矩就係規矩，不過我請你再掉一次！」 (順利+3 姊妹印象(隱)+4 心情(隱)+2 / 好感:Momo+4)"| a7_s02d_rainbow_momo_retry
    a7_s02d_rainbow_momo_pass --> a7_s03_seating_chaos
    a7_s02d_rainbow_momo_retry --> a7_s03_seating_chaos
    a7_s02b_photo_wall --> a7_s03_seating_chaos
    a7_s03_seating_chaos -->|"1. 幫手調位兼笑住安撫賓客 (順利+4 姊妹印象(隱)+6 體力-6 / 好感:Onnie+6)"| a7_s03b_gordon_abbie_table
    a7_s03_seating_chaos -->|"2. 留返啲體力等陣敬酒戰場 (順利-6 體力+4)"| a7_s03b_gordon_abbie_table
    a7_s03b_gordon_abbie_table --> a7_s04_march_in_prep
    a7_s04_march_in_prep -->|"1. 「我企門口幫你睇燈光暗號！」 (順利+5 兄弟+3 體力-4 / 好感:森+8)"| a7_s04b_first_march_in
    a7_s04_march_in_prep -->|"2. 留喺台邊睇片回氣 (體力+4 順利-3)"| a7_s04b_first_march_in
    a7_s04b_first_march_in --> a7_s05_suckling_pig
    a7_s05_suckling_pig -->|"1. 趁熱狂食兩件墊底回體力 (體力+12 心情(隱)+2)"| a7_s05b_sister_table_hub
    a7_s05_suckling_pig -->|"2. 先去主家席睇下有無事要幫手 (順利+4 新郎不滿(隱)-6 體力+2)"| a7_s05b_sister_table_hub
    a7_s05b_sister_table_hub -->|"1. 「條件」 去睇下安靜食嘢嘅 Diana"| a7_s05c_chat_diana
    a7_s05b_sister_table_hub -->|"2. 「條件」 去關心忙到未食過嘢嘅 Alexis"| a7_s05c_chat_alexis
    a7_s05b_sister_table_hub -->|"3. 「條件」 去搵啱啱換場透氣嘅 Momo"| a7_s05c_chat_momo
    a7_s05b_sister_table_hub -->|"4. 留低喺兄弟枱繼續吹水"| a7_s05c_chat_bros
    a7_s05c_chat_diana -->|"1. 禮貌遞畀佢：「小心冷親，有咩隨時叫我。」 (姊妹印象(隱)+6 心動+8 / 好感:Diana+8)"| a7_s06_speech_crisis
    a7_s05c_chat_diana -->|"2. 趁機曖昧：「不如直接披我件西裝褸？」 (姊妹印象(隱)-18 心情(隱)-6 / 好感:Diana-18 / 旗:scumbagStriketr…"| a7_s05d_diana_cold
    a7_s05d_diana_cold --> a7_s06_speech_crisis
    a7_s05c_chat_alexis --> a7_s06_speech_crisis
    a7_s05c_chat_momo --> a7_s06_speech_crisis
    a7_s05c_chat_bros --> a7_s06_speech_crisis
    a7_s06_speech_crisis -->|"1. 自己頂硬上台真誠致辭 (條件)"| a7_s06b_speech_you_fail
    a7_s06_speech_crisis -->|"1. 自己頂硬上台真誠致辭 (條件)"| a7_s06b_speech_you
    a7_s06_speech_crisis -->|"2. 推金句王 Marcus 上台"| a7_s06b_speech_marcus
    a7_s06_speech_crisis -->|"3. 推 Gordon 上台自爆"| a7_s06b_speech_gordon
    a7_s06b_speech_you_fail --> a7_s07_second_march_in
    a7_s06b_speech_you --> a7_s07_second_march_in
    a7_s06b_speech_marcus --> a7_s07_second_march_in
    a7_s06b_speech_gordon --> a7_s07_second_march_in
    a7_s07_second_march_in -->|"條件:(state.stats.stamina ＜= 30 ? 'a7_s07b_stamina_sos' : 'a7_s…"| a7_s07b_stamina_sos
    a7_s07_second_march_in -->|"條件:(state.stats.stamina ＜= 30 ? 'a7_s07b_stamina_sos' : 'a7_s…"| a7_s08_toast_wine
    a7_s07b_stamina_sos -->|"1. 硬頂落去唔抖，直接去敬酒戰場 (順利+2)"| a7_s08_toast_wine
    a7_s07b_stamina_sos -->|"2. 匿埋後台小休 5 分鐘 (體力+10 順利-3 / 好感:Onnie-6)"| a7_s07c_rest_miss
    a7_s07b_stamina_sos -->|"3. 匿埋後台小休 10 分鐘 (體力+15 順利-6 / 好感:Onnie-6)"| a7_s07c_rest_miss
    a7_s07c_rest_miss --> a7_s08_toast_wine
    a7_s08_toast_wine -->|"1. 夠義氣，一定用真酒！ (解鎖:醉意 / 兄弟+4 醉意+35 心情(隱)+2 / 旗:usedRealWinetrue)"| a7_s08b_real_wine
    a7_s08_toast_wine -->|"2. 身子要緊，一定係仿酒 (順利+2 姊妹印象(隱)-5 / 旗:usedFakeWinetrue)"| a7_s08b_fake_wine_jenny
    a7_s08b_real_wine --> a7_s09_table_toast_wave
    a7_s08b_fake_wine_jenny -->|"1. 死撐：「呢隻係新出嘅無酒精特釀紅酒！」"| a7_s08c_fake_bluff
    a7_s08b_fake_wine_jenny -->|"2. 老實承認：「我怕飲醉幫唔到新人執嘢呀！」"| a7_s08c_fake_admit
    a7_s08b_fake_wine_jenny -->|"3. 轉返真酒：「好啦好啦唔偷雞，即刻換返杯真紅酒！」 (解鎖:醉意 / 兄弟+4 姊妹印象(隱)+4 醉意+35 心情(隱)+2 / 旗:usedR…"| a7_s08c_switch_real_wine
    a7_s08c_switch_real_wine --> a7_s09_table_toast_wave
    a7_s08c_fake_bluff --> a7_s09_fake_busted
    a7_s08c_fake_admit --> a7_s09_fake_busted
    a7_s09_fake_busted -->|"1. 硬食罰飲賠罪：「好啦好啦我自罰！」 (解鎖:醉意 / 兄弟+4 醉意+35 體力-6)"| a7_s09b_fake_drink_reply
    a7_s09_fake_busted -->|"2. 死都唔飲，笑住推開 (兄弟-12 新郎不滿(隱)+8)"| a7_s09b_fake_refuse_reply
    a7_s09b_fake_drink_reply --> a7_s10_father_xo
    a7_s09b_fake_refuse_reply --> a7_s10_father_xo
    a7_s09_table_toast_wave -->|"1. 幫新郎頂一半：「踢波輸波一齊罰，飲杯！」 (解鎖:醉意 / 兄弟+6 醉意+20 體力-6 新郎不滿(隱)-8)"| a7_s10_father_xo
    a7_s09_table_toast_wave -->|"2. 用說話幫新郎化解：「今晚仲要入洞房，唔好玩咁盡！」 (順利+3 兄弟+4)"| a7_s10_father_xo
    a7_s09_table_toast_wave -->|"3. 沉默 (兄弟-6 新郎不滿(隱)+4)"| a7_s10_father_xo
    a7_s10_father_xo -->|"1. 硬食乾杯：「多謝世伯！祝新人百年好合！」 (解鎖:醉意 / 順利+5 新郎不滿(隱)-10 醉意+55 體力-10 心情(隱)+3)"| a7_s10b_xo_hero
    a7_s10_father_xo -->|"2. 即刻拉 Gordon 出嚟擋槍：「世伯，Gordon 酒量全場最勁！」 (解鎖:醉意 / 兄弟-6 順利+2 醉意+15 / 好感:Gordon…"| a7_s10b_xo_gordon
    a7_s10_father_xo -->|"3. 禮貌推塘只抿一細啖：「多謝世伯，小小地可以喇，我陣間仲要幫手執嘢！」 (解鎖:醉意 / 順利-10 新郎不滿(隱)+8 醉意+15)"| a7_s10b_xo_polite
    a7_s10b_xo_hero --> a7_s11_jenny_drunk
    a7_s10b_xo_gordon --> a7_s11_jenny_drunk
    a7_s10b_xo_polite -->|"1. 外父睇怕都好難推，唯有硬食乾杯 (解鎖:醉意 / 順利+8 新郎不滿(隱)-8 醉意+55 體力-12 心情(隱)+2)"| a7_s10b_xo_hero
    a7_s10b_xo_polite -->|"2. 都知新郎好忙，但佢最易幫口解圍 (順利-8 新郎不滿(隱)+12)"| a7_s10c_xo_groom_save
    a7_s10b_xo_polite -->|"3. 阿軍同森都好唔飲得，但都幫手頂到一半掛 (解鎖:醉意 / 醉意+25 兄弟-10 / 好感:阿軍-6 森-6)"| a7_s10c_xo_bros_split
    a7_s10b_xo_polite -->|"4. Gordon 好易發酒瘟但都叫飲開酒，搵佢幫手一定頂晒嘅 (順利-10 / 好感:Gordon-6)"| a7_s10c_xo_gordon_chaos
    a7_s10c_xo_groom_save --> a7_s11_jenny_drunk
    a7_s10c_xo_bros_split --> a7_s11_jenny_drunk
    a7_s10c_xo_gordon_chaos --> a7_s11_jenny_drunk
    a7_s11_jenny_drunk -->|"1. 即刻衝上去遞杯蜜糖水兼幫 Onnie 拉走 Jenny (順利+5 姊妹印象(隱)+10 體力-6 / 好感:Onnie+10 Jenny+4)"| a7_s11b_jenny_saved
    a7_s11_jenny_drunk -->|"2. 行埋去開玩笑叫全場拍掌掩蓋佢講粗口 (順利+2 兄弟+4 心情(隱)+2)"| a7_s11b_jenny_clap
    a7_s11_jenny_drunk -->|"3. Jenny 咁串，一於食花生企喺度睇佢會唔會自己爆大鑊 (順利-16 姊妹印象(隱)-8 新郎不滿(隱)+8)"| a7_s11b_jenny_watch
    a7_s11b_jenny_saved --> a7_s12_gordon_event
    a7_s11b_jenny_clap --> a7_s12_gordon_event
    a7_s11b_jenny_watch --> a7_s12_gordon_event
    a7_s12_gordon_event -->|"條件:if (!state.unlocked.heartbeat) return 'a7_s12b_gordon_inte…"| a7_s12b_gordon_intervene
    a7_s12_gordon_event -->|"條件:if (!state.unlocked.heartbeat) return 'a7_s12b_gordon_inte…"| a7_s12b_gordon_distracted_diana
    a7_s12_gordon_event -->|"條件:if (!state.unlocked.heartbeat) return 'a7_s12b_gordon_inte…"| a7_s12b_gordon_distracted_alexis
    a7_s12_gordon_event -->|"條件:if (!state.unlocked.heartbeat) return 'a7_s12b_gordon_inte…"| a7_s12b_gordon_distracted
    a7_s12b_gordon_intervene -->|"1. 即刻拉開 Gordon 救兄弟一命：「Abbie 傾計都係咁望住你呢邊呀！」 (兄弟+4 姊妹印象(隱)+10 順利+4 / 好感:Gordon…"| a7_s12c_gordon_saved
    a7_s12b_gordon_intervene -->|"2. 走去搵 Abbie 叫佢睇實 Gordon (兄弟-21 姊妹印象(隱)+6 順利+2 / 好感:Gordon-15)"| a7_s12c_gordon_abbie
    a7_s12b_gordon_intervene -->|"3. 企喺遠處暗中食花生，睇佢幾時食檸檬 (姊妹印象(隱)-10 順利-13 心情(隱)+3)"| a7_s12c_gordon_fail
    a7_s12c_gordon_saved --> a7_s13_ahgwan_toast_gate
    a7_s12c_gordon_abbie --> a7_s13_ahgwan_toast_gate
    a7_s12c_gordon_fail --> a7_s13_ahgwan_toast_gate
    a7_s12b_gordon_distracted --> a7_s13_ahgwan_toast_gate
    a7_s12b_gordon_distracted_diana --> a7_s13_ahgwan_toast_gate
    a7_s12b_gordon_distracted_alexis --> a7_s13_ahgwan_toast_gate
    a7_s13_ahgwan_toast_gate -->|"條件:((state.affinity.ahgwan // 0) ＞= 65 ? 'a7_s13b_ahgwan_last…"| a7_s13b_ahgwan_last_drink
    a7_s13_ahgwan_toast_gate -->|"條件:((state.affinity.ahgwan // 0) ＞= 65 ? 'a7_s13b_ahgwan_last…"| a7_s14_send_off
    a7_s13b_ahgwan_last_drink --> a7_s14_send_off
    a7_s14_send_off --> a7_s15_corridor_breather
    a7_s15_corridor_breather --> a7_s16_early_check
    a7_s16_early_check -->|"若體力＜=0或醉意＞=85"| EARLY_END["提早結局：梳化英雄／醉爆宴會廳"]
    a7_s16_early_check --> a8_s01_cleanup_start
```

---

## 2.8 第八幕・執拾（共 14 場・act8.js）

```mermaid
flowchart TD
    a8_s01_cleanup_start["a8_s01_cleanup_start｜散席後・燈光慢慢轉暗"]
    a8_s02_missing_earrings["a8_s02_missing_earrings｜最後小插曲・唔見咗新娘耳環"]
    a8_s03_final_hub["a8_s03_final_hub｜最後十分鐘・你想陪邊個傾計？"]
    a8_s04_false_hope_diana["a8_s04_false_hope_diana｜表白翻車・姊妹團即時拉黑！｜「姊妹印象(隱)-25 心情(隱)-15 / 旗:scumbagFlagtrue」"]
    a8_s04_false_hope_alexis["a8_s04_false_hope_alexis｜表白翻車・姊妹團即時拉黑！｜「姊妹印象(隱)-25 心情(隱)-15 / 旗:scumbagFlagtrue」"]
    a8_s04_sam_talk["a8_s04_sam_talk｜同森嘅無聲默契｜「順利+3 兄弟+3 心情(隱)+3 / 好感:森+18」"]
    a8_s04_ahgwan_talk["a8_s04_ahgwan_talk｜送別阿軍・異鄉約定｜「兄弟+4 心情(隱)+4 / 好感:阿軍+18」"]
    a8_s04_momo_talk["a8_s04_momo_talk｜散席後・同 Momo 嘅安靜時刻｜「心動+18 心情(隱)+4 / 好感:Momo+18」"]
    a8_s04_bros_circle["a8_s04_bros_circle｜五個男人嘅最後吹水｜「兄弟+4 心情(隱)+3 / 好感:Marcus+8 Gordon+6」"]
    a8_s05_couple_farewell["a8_s05_couple_farewell｜新人最後道別"]
    a8_s06_farewell_warm["a8_s06_farewell_warm｜最真誠嘅「多謝兄弟」"]
    a8_s06_farewell_tense["a8_s06_farewell_tense｜有點尷尬嘅散場"]
    a8_s07_midnight_walk["a8_s07_midnight_walk｜凌晨酒店門外"]
    a8_s08_ending_trigger["a8_s08_ending_trigger｜今日嘅婚禮，正式落幕"]
    a8_s01_cleanup_start --> a8_s02_missing_earrings
    a8_s02_missing_earrings -->|"1. 開住電話電筒爬低逐張枱底搵 (順利+4 姊妹印象(隱)+8 體力-6 / 好感:Alexis+8 Onnie+6)"| a8_s03_final_hub
    a8_s02_missing_earrings -->|"2. 叫森一齊核對所有化妝袋拉鍊格 (順利+5 兄弟+4 / 好感:森+8)"| a8_s03_final_hub
    a8_s02_missing_earrings -->|"3. 可能同姊妹會有下場，保留體力，坐下好過 (體力+6 順利-10 姊妹印象(隱)-4)"| a8_s03_final_hub
    a8_s03_final_hub -->|"1. 陪伴郎森留低搬埋最後一箱雜物"| a8_s04_sam_talk
    a8_s03_final_hub -->|"2. 去酒店門口送就嚟返加拿大嘅阿軍"| a8_s04_ahgwan_talk
    a8_s03_final_hub -->|"3. 「條件」 走去走廊邊陪靜靜摺回禮袋嘅 Momo"| a8_s04_momo_talk
    a8_s03_final_hub -->|"4. 留低同成班兄弟圍埋吹水（Marcus／Gordon／新郎）"| a8_s04_bros_circle
    a8_s03_final_hub -->|"5. 「條件」 鼓起勇氣行去問 Diana 交換聯絡方式"| a8_s04_false_hope_diana
    a8_s03_final_hub -->|"6. 「條件」 鼓起勇氣行去問 Alexis 交換聯絡方式"| a8_s04_false_hope_alexis
    a8_s04_false_hope_diana --> a8_s05_couple_farewell
    a8_s04_false_hope_alexis --> a8_s05_couple_farewell
    a8_s04_sam_talk --> a8_s05_couple_farewell
    a8_s04_ahgwan_talk --> a8_s05_couple_farewell
    a8_s04_momo_talk --> a8_s05_couple_farewell
    a8_s04_bros_circle --> a8_s05_couple_farewell
    a8_s05_couple_farewell -->|"條件:((state.hidden.groomDissatisfaction ＞= 55 // state.stats.s…"| a8_s06_farewell_tense
    a8_s05_couple_farewell -->|"條件:((state.hidden.groomDissatisfaction ＞= 55 // state.stats.s…"| a8_s06_farewell_warm
    a8_s06_farewell_warm --> a8_s07_midnight_walk
    a8_s06_farewell_tense --> a8_s07_midnight_walk
    a8_s07_midnight_walk --> a8_s08_ending_trigger
    a8_s08_ending_trigger --> FINAL_TREE["前往：第 3 節・9 大結局優先序決策樹"]
```

---

## 3. 9 大結局優先序決策樹（endings.js）

系統由上而下逐一檢查，命中第一個條件即觸發該結局：

```mermaid
flowchart TD
    START["結局結算（第 7 幕可提早觸發 1–2；其餘於第 8 幕結算）"]
    D1{"1. 體力 ＜= 14 ？"}
    D2{"2. 已解鎖醉意值 且 醉意值 ＞= 95 ？"}
    D3{"3. 姊妹印象(隱) ＜= 25 或 scumbagFlag 或 scumbagStrikes ＞= 2 或 對 Diana/Alexis 心動達標 ？"}
    D4{"4. 新郎不滿(隱) ＞= 52 ？"}
    D5{"5. 婚禮順利 ＜= 38 ？"}
    D6{"6. heartTarget=momo 且 心動＞=98 且 Momo好感＞=98 且 心情＞=88 且 順利＞=60 且 非臭朵 ？"}
    D7{"7. 兄弟友誼＞=78 且 婚禮順利＞=80 且 新郎不滿＜15 ？"}
    D8{"8. 婚禮順利 ＞= 65 ？"}
    START --> D1
    D1 -->|"是"| R1["結局 1：體力透支・梳化英雄（鬧劇・提早）"]
    D1 -->|"否"| D2
    D2 -->|"是"| R2["結局 2：醉爆宴會廳（鬧劇・提早）"]
    D2 -->|"否"| D3
    D3 -->|"是"| R3["結局 3：姊妹團公敵・臭朵兄弟（暗黑）"]
    D3 -->|"否"| D4
    D4 -->|"是"| R4["結局 4：新郎反面邊緣（暗黑）"]
    D4 -->|"否"| D5
    D5 -->|"是"| R5["結局 5：Troll爆婚禮（鬧劇）"]
    D5 -->|"否"| D6
    D6 -->|"是"| R6["結局 6：卸下笑臉後的妳（Momo 唯一戀愛結局）"]
    D6 -->|"否"| D7
    D7 -->|"是"| R7["結局 7：傳說級兄弟團（婚禮+兄弟頂配）"]
    D7 -->|"否"| D8
    D8 -->|"是"| R8["結局 8：完滿婚禮（婚禮高分）"]
    D8 -->|"否"| R9["結局 9：中游的婚禮（兜底普通）"]
```
