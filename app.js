const notes = [
  {
    title: "運動心臟學指引查詢",
    category: "cardio",
    accent: "cranberry",
    status: "指引查詢・繁中重點",
    description:
      "2025 AHA/ACC 心血管異常競技運動員參賽科學聲明與 ACSM Task Force 1–11 的繁體中文重點查詢：支援中英文搜尋、依疾病標籤篩選，每則附原文連結。",
    tags: ["運動心臟學", "競技運動員", "參賽資格", "AHA/ACC", "ACSM", "Task Force", "心肌病變", "心律不整", "猝死", "2025"],
    publicUrl: "https://sports.drtsengshihting.com/",
    localUrl: "",
    note: "附註：重點整理供臨床查閱與教學，個案判斷請以原始科學聲明全文為準。",
  },
  {
    title: "中醫醫療糾紛與併發症查詢｜文獻、判決、新聞",
    category: "tcm",
    accent: "teal",
    status: "教學查詢・附出處",
    description:
      "收錄 201 筆中醫治療相關的併發症與醫療糾紛：PubMed 文獻 126 篇、台灣法院判決 49 件、新聞報導 26 則。可依療法（中藥、針灸、拔罐、刮痧、推拿整復、艾灸、穴位埋線）、來源與併發症篩選，也能用關鍵字搜尋；每筆附可點開核對的出處與一句教學重點。",
    tags: ["醫療糾紛", "併發症", "法院判決", "中藥", "針灸", "氣胸", "馬兜鈴酸", "重金屬", "摻西藥", "拔罐", "艾灸", "推拿", "穴位埋線", "教學"],
    publicUrl: "https://tcm.drtsengshihting.com/",
    localUrl: "",
    note: "附註：教學用途，不是醫療或法律意見。判決與新聞不列病人、醫師與診所名稱；判決是否確定請以司法院裁判書系統為準。",
  },
  {
    title: "台灣健康圖譜・中醫就診與資源地圖",
    category: "tcm",
    accent: "sage",
    status: "中醫利用、財報與選址",
    description: "比較全國 22 縣市的中醫就診人數、人次、就診率與糖尿病申報。從臺中 29 區的路口或各地公路測站，評估增設診所可多涵蓋多少居民與長者。",
    note: "比較 40 至 64 歲人口、停車場、村里所得及車流。134 家醫院有 2024 年全院財報，未分列中醫科收入。臺中就診人數僅列全市合計。",
    tags: ["中醫師", "中醫院所", "就診人數", "糖尿病", "高齡人口", "醫療資源", "22 縣市", "台中 29 區", "健保", "2025", "開業選址", "人口密度", "交通流量", "車流", "服務圈", "院所財報", "醫務收入", "停車場", "40 至 64 歲", "村里所得"],
    publicUrl: "https://radar.drtsengshihting.com/console/tcm/",
    localUrl: "",
  },
  {
    title: "AI Agent × 實證醫學｜Meta-Pipe 課堂複習",
    category: "methods",
    accent: "sage",
    status: "私人課堂筆記",
    description: "2026 年 12 月 19 日課程，從臨床研究問題、網絡統合分析到 Meta-Pipe 研究流程。共 42 個單元，可搜尋主題並記錄複習進度。",
    tags: ["Meta-Pipe", "AI Agent", "實證醫學", "EBM", "網絡統合分析", "NMA", "2026/12/19"],
    publicUrl: "",
    localUrl: "",
    privateUrl: "https://meta-pipe-ebm-study.richtin.chatgpt.site",
    privateNote: "請使用建立這份筆記的 ChatGPT 帳號登入。",
  },
  {
    title: "良性甲狀腺結節熱消融：只看「縮了幾成」夠嗎？｜ETJ 2026 導讀",
    category: "endo",
    accent: "teal",
    status: "期刊導讀・保留原圖",
    description:
      "European Thyroid Journal 2026 敘述性回顧導讀：RFA、雷射、微波消融後，體積縮小率（VRR）≥50% 只是操作門檻；整理選病人、療效預測因子、症狀與體積不一致時怎麼判讀、再生長定義，以及作者提出的四面向評估框架。保留原文圖 1–3 與表 1（附中文對照）。",
    tags: ["甲狀腺結節", "熱消融", "RFA", "射頻消融", "雷射消融", "微波消融", "VRR", "再生長", "ThyPRO", "European Thyroid Journal", "2026"],
    publicUrl: "https://thyroid-ablation-etj-2026.tsn4830.workers.dev/",
    localUrl: "",
    note: "附註：原文 CC BY 4.0（Cesareo R, et al. doi:10.1530/ETJ-26-0342）；敘述性回顧，非指引。",
  },
  {
    title: "40 本頂刊 AI 使用規則速查（2026）｜附官方政策查證勘誤",
    category: "methods",
    accent: "sage",
    status: "投稿規範・已查證",
    description:
      "NEJM、Lancet、JAMA、BMJ、Nature、Science、Cell、Elsevier、Wiley、ACS、IEEE 等 40 本期刊對 AI 的規定：聲明寫在哪、能不能用 AI 畫圖、審稿能不能用 AI。原文整理自刚刚BME（2026-10-25），保留四張原圖；另於 2026-11-29 逐條對照官方政策頁，標出 Science、ACS、JAMA、Lancet 等已過時或不精確之處。",
    tags: ["AI 使用聲明", "投稿", "ICMJE", "JAMA", "Lancet", "Nature", "Science", "Elsevier", "Wiley", "ACS", "審稿", "學術出版"],
    publicUrl: "https://ai-rules.drtsengshihting.com/",
    localUrl: "",
    note: "附註：二手整理加官方頁查證，非期刊官方政策；投稿以期刊官網當日版本為準。",
  },
  {
    title: "Beyond A1c：CKM 病例中的門診選藥決策",
    category: "cardio",
    accent: "sage",
    status: "演講簡報・需授權登入",
    description:
      "2026/11/25 曾士婷醫師 Jardiance 演講：整合光田院區收案資料、三個臨床案例與 SGLT2i 心腎保護研究，附線上投影片、手機遙控與逐字稿。",
    tags: ["Jardiance", "empagliflozin", "SGLT2i", "CKM", "心腎代謝", "演講", "2026/11/25"],
    publicUrl: "https://jardiance-ckm-20261125.richtin.chatgpt.site",
    localUrl: "",
    note: "附註：演講網站目前僅限原建立者帳號登入瀏覽；此入口保留原有存取權限。",
  },
  {
    title: "糖尿病治療更新｜華盛頓內科治療手冊第 37、38 版與 ADA 2026 對照",
    category: "endo",
    accent: "sage",
    status: "教科書與指引對照",
    description: "逐項比較兩版手冊的第 23 章與 ADA 2026 指引，可按主題查閱血糖、血壓與血脂目標、住院血糖管理，以及 DKA、HHS 等急症。",
    tags: ["糖尿病", "Washington Manual", "ADA 2026", "住院血糖", "DKA", "HHS"],
    publicUrl: "https://tsn4830-ui.github.io/dm-update-2026/",
    localUrl: "",
  },
  {
    title: "內分泌訓練島（新陳代謝科專科訓練 3D 地圖遊戲）",
    category: "endoteach",
    accent: "sage",
    status: "開放遊戲・可註冊帳號",
    description:
      "把新陳代謝科專科醫師兩年訓練做成一座黏土模型風的 3D 六角島城市：12 個訓練站、61 棟里程碑建物，每棟掛上官方學習護照 99 項（56 項必修）、Y1／Y2 可信任等級、對應學會指引與評量方式；島與島之間的小人是會診動線，一天六個訓練時段輪流亮起。註冊帳號後可逐棟打卡，建物會染綠、稱號升級、看排行榜。內容依學會《訓練綱要》與《甄審辦法》整理。",
    tags: ["內分泌", "新陳代謝科", "專科訓練", "學習護照", "CBME", "EPA", "3D", "遊戲", "Fellow"],
    publicUrl: "https://island.drtsengshihting.com/",
    localUrl: "",
  },
  {
    title: "更年期與 MHT：Science 2026 讀書筆記",
    category: "endo",
    accent: "cranberry",
    status: "筆記＋33 張幻燈片",
    description: "附 33 張完整原圖與分區講解幻燈片；保留 Science 原始圖表與圖說，整理八個核心觀點、經皮 estradiol 與 micronized progesterone 處方框架、GSM／VMS 決策流程，以及本文觀點與臨床指引的證據界線。",
    tags: ["更年期", "MHT", "Science", "荷爾蒙治療", "VMS", "GSM"],
    publicUrl: "https://tsn4830-ui.github.io/reading-notes-hub/articles/menopause-mht-2026/",
    localUrl: "articles/menopause-mht-2026/index.html",
  },
  {
    title: "居家徒手 20 動作（動畫圖解＋課表闖關）",
    category: "training",
    accent: "sage",
    status: "20 個動作・三種示範人物",
    description:
      "深蹲、弓箭步、登階、單腳站立、臀橋、髖鉸鏈、驢子踢腿、棒式、鳥狗式、熊爬撐、靠牆伏地挺身、伏地挺身、原地抬膝踏步、登山者……20 個不需要器材的基本動作，分成下肢、臀與背、核心、上肢與全身四組。首頁有一支 2 分鐘的介紹片，先看完就知道網站有什麼、怎麼用。每個動作一支 2 分多鐘的動畫（旁白＋字幕），示範人物可選女生、男生或中性，影片與網頁上的圖解會一起切換；另有一頁文字圖解：怎麼做、常見錯誤對照、太難或太簡單怎麼調整、做多少、什麼時候該停。另有「課表與闖關」：依程度分三階、自選每週訓練日，系統排好每次要練的動作（暖身＋下肢、臀背、核心、上肢），一關一關跟著做（撐住的動作有計時器），練完累積點數、徽章與動作圖鑑；不照課表也能記錄——在任何動作頁按「我今天練了這個」，就會記下次數、在週曆打勾（按錯可取消）；可用代號＋PIN 跨裝置同步，選填 Email 可重設 PIN。",
    tags: ["健身", "徒手訓練", "肌力訓練", "新手", "動畫", "深蹲", "棒式", "伏地挺身", "居家運動", "課表", "闖關", "運動紀錄", "打卡", "性別友善"],
    publicUrl: "https://fit.drtsengshihting.com/",
    localUrl: "",
    note: "附註：次數與頻率依 WHO 2020 與美國心臟協會 2023 阻力訓練聲明；動作要點對照 ACE 動作庫等公開資料。動畫與配樂以程式繪製、旁白為語音合成。課表為一般性範例（每週至少 2 天、1–3 組），非個人運動處方；紀錄預設只存在自己的裝置，開啟同步才會上傳。",
  },
  {
    title: "動畫工作室（程式動畫畫風選擇）",
    category: "tools",
    accent: "gold",
    status: "43 種畫風・可看示範片",
    description:
      "用程式逐格算繪的動畫短片點單頁：依情境（衛教、教學、數據、故事、節慶…）篩選 43 種畫風、直接播放示範片，填好主題、觀眾、長度、旁白與必講重點後，產生可以貼給 Claude Code 的製作指令。畫面、旁白、配樂、字幕都由程式完成，不使用影片生成模型。",
    tags: ["動畫", "衛教影片", "畫風", "白板講解", "Claude Code", "Lemo-Opuscar", "影片製作"],
    publicUrl: "https://animation-studio-8cv.pages.dev/",
    localUrl: "",
    note: "附註：畫風與示範片來自 LemoLab 開源的 Lemo-Opuscar（CC BY 4.0）；繁體中文名稱與醫療情境建議為本站整理。本頁只負責點單，影片在自己電腦上製作。",
  },

  {
    title: "糖・心・腎，從一開始（線上投影片＋手機遙控）",
    category: "tools",
    accent: "cranberry",
    status: "113 張・可遙控放映",
    description:
      "2026/09/15 演講投影片的網頁版：公開瀏覽（縮圖總覽、鍵盤與滑動翻頁、全螢幕），另附講者放映頁與手機遙控器——筆電開放映頁顯示 QR code，手機掃了就能翻頁，並在手機上看講者備註、計時與跳頁搜尋。",
    tags: ["投影片", "遙控放映", "SGLT2i", "dapagliflozin", "CKD", "ESC 2026", "演講"],
    publicUrl: "https://tsn4830-ui.github.io/forxiga-slides/",
    localUrl: "",
    note: "附註：遙控不需自架後端，走公開 MQTT over WebSocket 雙通道；投影片圖檔會存進瀏覽器快取，會場斷網仍能放映。",
  },

  {
    title: "健保藥品給付規定查詢",
    category: "tools",
    accent: "blue",
    status: "每日自動同步健保署",
    description:
      "健保署「藥品給付規定（整份帶走）」433 頁 PDF 拆成 748 條，全文秒搜：成分名、商品名、條文代碼（如 5.1.3）、eGFR 等關鍵字，多字詞同時符合，SGLT2／SGLT-2 寫法都對得到；每條可直接分享連結。",
    tags: ["健保", "給付規定", "事前審查", "藥品", "SGLT2", "GLP-1", "查詢"],
    publicUrl: "https://drug.drtsengshihting.com/",
    localUrl: "",
    note: "附註：每晚自動比對健保署 PDF，連同版號不變的內容修正也會重建；申報與給付仍以健保署公告為準。",
  },

  {
    title: "腎臟與心血管風險計算器",
    category: "cardio",
    accent: "sage",
    status: "五合一臨床計算器",
    description:
      "KFRE 腎衰竭風險、SCORE2／SCORE2-OP + CKD Add-on、SCORE2-Diabetes、SCORE2-Asia-Pacific（亞太校正，含台灣區域歸屬考據），全下拉選單操作，預設台灣常用單位（mg/dL、mg/g、HbA1c %），附 CKD-EPI 2021 eGFR 換算與 KDIGO／ESC 判讀門檻。",
    tags: ["KFRE", "SCORE2", "SCORE2-Asia-Pacific", "CKD", "心血管風險", "計算器", "腎臟"],
    publicUrl: "https://risk.drtsengshihting.com/",
    localUrl: "",
    note: "附註：演算法已與 CKD-PC 與 kidneyfailurerisk.com 官方計算器逐項比對驗證；計算全在瀏覽器本機完成。",
  },

  {
    title: "台灣健康圖譜・代謝共病態勢儀",
    category: "cardio",
    accent: "sage",
    status: "互動地圖與臨床教學",
    description: "從全國 22 縣市或台中 29 區選兩地，並排比較糖尿病照護院所密度、就醫人數與死亡率。各分頁都有 Dr.曾 小標誌，從分享連結也能辨認圖譜。全國圖譜收錄 2023–2025 年官方死因、2024 年糖尿病就診率與環境醫療資源。另有照護院所查詢、器官風險教學及 2025 年胰島素阻抗文獻討論，涵蓋血管、脂肪組織與 MASLD–CKD，附研究限制及原始圖表。三分鐘中文影片以臺中市與臺北市示範比較，附字幕、章節與下載。",
    note: "附註：死亡率、就診率與盛行率分開呈現；2025家庭可支配所得與2023稅務所得定義不同。地區差異不代表因果；缺值不補零，個案資料只留在當次分頁。",
    tags: ["台灣地圖", "流行病學", "糖尿病", "腎臟病", "心血管疾病", "心腎代謝", "胰島素阻抗", "機轉討論", "MASLD", "縣市比較", "所得", "PM2.5", "RustGIS", "資料圖卡"],
    publicUrl: "https://radar.drtsengshihting.com/console/#taiwanEpi",
    localUrl: "",
  },

  {
    title: "台灣健康圖譜・從問題找地圖與 AI 分析入口",
    category: "cardio",
    accent: "sage",
    status: "區域健康比較",
    description: "哪裡高齡人口占比較高，糖尿病照護院所密度卻偏低？從問題開啟地圖，任選全國兩個縣市或臺中兩區，並排看人口密度、照護資源、就醫人數及死亡率。",
    note: "可預覽、複製或下載附年份、分母和來源的 AI 提問。僅使用公開地區統計，由使用者自行貼到 AI 工具。",
    tags: ["從問題找地圖", "AI 分析入口", "人口密度", "照護缺口", "糖尿病", "22 縣市", "台中 29 區", "雙地圖", "醫療管理"],
    publicUrl: "https://radar.drtsengshihting.com/console/guide/",
    localUrl: "",
  },

  {
    title: "台灣健康圖譜・失智症照護地圖",
    category: "guideline",
    accent: "teal",
    status: "失智照護服務圈與糖尿病",
    description: "比較全國 22 縣市與臺中 29 區的失智照護服務圈，可疊加糖尿病方案院所，查看同時鄰近兩種資源的居民與長者人數。",
    note: "查 2025 年縣市兩病就醫率，並排比較臺中各區全齡及長者糖尿病就醫率與高齡人口占比。失智症就醫人數列到全市，分區年齡推估另列。",
    tags: ["失智症", "失智照護", "認知症", "失智登錄", "共照中心", "服務圈", "糖尿病", "高齡人口", "糖尿病就醫率", "阿茲海默氏病", "長照", "團體家屋", "高齡", "臺中 29 區", "台中", "健康圖譜", "神經內科"],
    publicUrl: "https://radar.drtsengshihting.com/console/dementia/",
    localUrl: "",
  },

  {
    title: "台灣健康圖譜・西醫院所與慢性病照護",
    category: "cardio",
    accent: "blue",
    status: "院所財報與開業選址",
    description: "查詢全國西醫院所、健保糖尿病方案及地方共照網。比較兩個候選點的 40 至 64 歲人口、村里所得、車流與附近停車場。",
    note: "2024 年有 232 家醫院、3 家診所配對到整家機構財報。醫務收入未分科、未分院區，查無財報時保留空值。",
    tags: ["西醫", "院所財報", "醫務收入", "營收", "糖尿病", "共照網", "醫院", "診所", "開業選址", "台中 29 區", "人口密度", "40 至 64 歲", "村里所得", "停車場", "車流", "慢性病", "2024"],
    publicUrl: "https://radar.drtsengshihting.com/console/care-gap/west/",
    localUrl: "",
  },

  {
    title: "營養與代謝參照・縣市環境與肥胖比較",
    category: "cardio",
    accent: "sage",
    status: "台灣健康圖譜・營養專區",
    description: "2021–2025國民營養調查的15項成人參照，可依年齡與性別查看體位、血糖、eGFR、維生素D及飲食攝取；另以2025運動現況調查比較雙縣市過重或肥胖，並列森林、空污、所得與糖尿病照護。支援互動地圖、散點、分享與CSV，保留完整原表及註腳。",
    note: "附註：全國營養分組與縣市電話調查的年齡、量測方式不同；各來源年份分列，沒有區級營養估計。花蓮體位來源矛盾、腎功能綜合風險原表疑義保留，地區比較不代表因果。",
    tags: ["國民營養調查", "營養", "肥胖", "糖尿病", "腎功能", "維生素D", "森林", "雙縣市比較", "公開資料"],
    publicUrl: "https://radar.drtsengshihting.com/console/nutrition/",
    localUrl: "",
  },

  {
    title: "全國健康與糖尿病照護圖譜",
    category: "cardio",
    accent: "sage",
    status: "醫師與醫療管理分析",
    description: "為醫師與經營管理者設計，任選雙縣市比較疾病、2025 年人口密度、糖尿病照護、環境及醫療資源。新增22縣市森林利用土地與森林遊憩名錄，與照護密度、就醫人數及死亡率同表比較；支援手機並排、CSV、分享與院所地圖往返。各來源年份、分母及缺值分別標示。",
    note: "附註：院所含有糖尿病方案紀錄的衛生所，採2026-11-29名單／2025人口；就醫2024、死亡2025。森林採2024–2025國土利用版次，來源版本差異另列，不等同天然林或可使用面積；遊憩為2026-12-12查核名錄，跨區不加總。家庭所得僅20縣市，缺值不補零，地區差異不代表因果。",
    tags: ["台灣地圖", "2025", "森林土地", "森林遊憩", "醫療資源", "高齡人口", "人口密度", "雙縣市比較", "糖尿病", "照護院所密度", "腎臟病", "心血管疾病"],
    publicUrl: "https://radar.drtsengshihting.com/console/taiwan/",
    localUrl: "",
  },

  {
    title: "台中29區健康與糖尿病照護圖譜",
    category: "cardio",
    accent: "sage",
    status: "醫師與管理者・雙區分析",
    description: "在臺中 29 區任選兩區，比較 2023–2025 年人口密度、糖尿病照護院所密度、2024 年就醫人數與 2025 年死亡率。公園清冊、森林利用土地與森林遊憩分開呈現；2025工時與夜班專區可選兩個職業、行業或工作地區比較，附慢性病研究證據。支援手機、分享及CSV，保留疾病趨勢、醫療、高齡、空污與所得。",
    note: "附註：237家院所含21家有方案紀錄的衛生所；名單2026-11-29／人口2025。公園採2026清冊，含未開闢；大里、新社綠地面積待核。森林為2024–2025國土利用版次，不與公園及跨區園區面積相加。工時為全國調查，不能推算29區或職業別糖尿病風險。",
    tags: ["台中市", "29行政區", "2025", "公園綠地", "森林土地", "森林遊憩", "職業比較", "工時", "夜班", "醫療資源", "高齡人口", "人口密度", "雙區比較", "糖尿病", "照護院所密度", "流行病學", "所得"],
    publicUrl: "https://radar.drtsengshihting.com/console/taichung/",
    localUrl: "",
  },

  {
    title: "中風急救資源地圖",
    category: "cardio",
    accent: "teal",
    status: "台灣健康圖譜・神經內科",
    description: "在「登錄研究」查看 2010–2023 年全臺健保住院資料中的首次中風發生率，切換缺血性與出血性中風。比較 22 縣市或臺中 29 區腦血管疾病死亡率、查詢全國取栓院區。點「向上車程缺口」可估計 30、60 分鐘內到光田向上院區的居民與長者人數。支援離線演講。",
    note: "疑似中風立即打 119。地圖另列光田向上院區 24 小時救護專線。車程採一般汽車模型，未計救護派遣與現場處置。2026 年 12 月彙整 20 縣市、68 處取栓院區資料，含歷年執行與跨院支援。金門、連江待補。未列不代表沒有服務，無即時收治資訊。",
    tags: ["腦中風", "腦血管疾病", "首次中風發生率", "健保住院資料", "台中", "光田向上院區", "黃金時間", "車程缺口", "高齡人口", "全國取栓", "動脈取栓", "EVT", "急救", "神經內科", "TSR", "TREAT-AIS", "糖尿病", "慢性腎臟病", "流行病學"],
    publicUrl: "https://radar.drtsengshihting.com/console/stroke/",
    localUrl: "",
  },

  {
    title: "糖尿病照護資源缺口地圖",
    category: "cardio",
    accent: "sage",
    status: "台灣健康圖譜・資源規劃",
    description: "在全國 22 縣市或臺中 29 區，依方案院所密度、糖尿病死亡率與高齡占比篩選地區。可圈選院所服務範圍、用雙地圖對照人口密度、死因與環境，並匯出 Excel、CSV 或 GeoJSON。",
    note: "2026 年方案名冊、2025 年人口與 2024 年就醫統計分年標示。全國服務圈納入 1,987 家院所，同址不同機構代碼分開計算。健康統計保留行政區尺度。",
    tags: ["糖尿病", "照護資源", "缺口地圖", "院所密度", "人口密度", "縣市比較", "台中", "高齡人口", "醫療管理", "服務圈", "雙地圖", "健康環境"],
    publicUrl: "https://radar.drtsengshihting.com/console/care-gap/",
    localUrl: "",
  },

  {
    title: "臺中 29 區糖尿病照護最佳設點模擬",
    category: "cardio",
    accent: "sage",
    status: "台灣健康圖譜・設點模擬",
    description: "新增一家糖尿病方案院所，哪裡能讓最多人及時抵達？整合臺中 29 區糖尿病健保就醫人數、人口格網與道路車程，依全體居民、長者或糖尿病就醫者比較 22,613 個候選路口。可帶入兩區、分享情境並匯出各區及各里明細。",
    note: "2024 年就醫人數依戶籍區與年齡分配至 2025 年人口格網，配合 2026 年院所與路網估算。光田以向上院區計算車程。新增涵蓋人數無法直接推算來診量或收案數。",
    tags: ["臺中市", "台中29區", "糖尿病", "就醫人數", "最佳設點", "車程分析", "人口格網", "LBS", "資源規劃"],
    publicUrl: "https://radar.drtsengshihting.com/console/care-gap/siting/",
    localUrl: "",
  },

  {
    title: "全國糖尿病照護距離地圖",
    category: "cardio",
    accent: "sage",
    status: "院所分布・區域比較",
    description: "檢視22縣市糖尿病照護醫院、診所與有方案紀錄的衛生所，與區域健康比較相互連結。依縣市、類型及名稱篩選，從參考地址探索附近院所；支援手機名單、恢復篩選、CSV及GeoJSON匯出，保留台中29區版。",
    note: "2026-11-29 名冊的 1,987 家院所均已定位。18 縣市可查門牌，基隆、南投、宜蘭、連江可用裝置定位或選點。完整地址不保存。直線距離僅供參考，屏東 5 筆鄉鎮界差異已註明。",
    tags: ["全國", "22縣市", "地址查詢", "糖尿病", "照護院所", "醫院", "診所", "方案衛生所", "直線距離"],
    publicUrl: "https://radar.drtsengshihting.com/console/accessibility/taiwan/",
    localUrl: "",
  },

  {
    title: "全國糖尿病照護院所地圖",
    category: "cardio",
    accent: "sage",
    status: "22縣市・雙來源查詢",
    description: "全國22縣市同一張照護地圖，醫院、診所與方案衛生所分類並列。整合1,987個健保糖尿病方案入口，含255家符合條件的衛生所；另附10縣市地方共照網名冊。可切換來源、查電話地址、分享與下載，保留台中29區及新陳代謝科公開資料。",
    note: "健保檔案更新2026-11-29；衛生所須有有效糖尿病方案紀錄才納入，地方共照網資格另核對。地方名冊版本各異，仍有歷史附件與待核紀錄；院所入口不等同醫師人數或專科資格。",
    tags: ["糖尿病照護網", "全國22縣市", "健保糖尿病方案", "醫院", "診所", "衛生所", "台中29區", "新陳代謝科", "門診查詢"],
    publicUrl: "https://radar.drtsengshihting.com/console/endocrinology/",
    localUrl: "",
  },

  {
    title: "好站收藏",
    category: "tools",
    accent: "cranberry",
    status: "外部連結蒐集",
    description:
      "蒐集別人做的好網站：醫學會議資源、超音波課程、研究工具庫等，可搜尋可分類，每一筆都標明原作者與來源。",
    note: "附註：裡面全部不是我做的網站，只是連結蒐集。",
    tags: ["好站", "外部資源", "連結蒐集"],
    publicUrl: "https://good-sites-collection.tsn4830.workers.dev/",
    localUrl: "",
  },
  {
    title: "阿婷醫師的讀書筆記",
    category: "tools",
    accent: "teal",
    status: "文獻雷達",
    description:
      "每日整理老人醫學、骨質疏鬆、內分泌新陳代謝相關文獻，依興趣自動評分排序。",
    tags: ["每日文獻", "老人醫學", "骨質疏鬆", "內分泌"],
    publicUrl: "https://tsn4830-ui.github.io/drartin-reading-notes/",
    localUrl: "../reading-radar/site/index.html",
  },
  {
    title: "胰島素注射衛教核對工具",
    category: "endo",
    accent: "teal",
    status: "15 項互動檢核與 PDF 匯出",
    description:
      "依 2026 注射指引第 72 頁整理，方便衛教師核對注射操作、部位輪替、皮膚狀況及保存。可下載本次紀錄與空白表單 PDF，並以紀錄檔換電腦接續填寫。",
    tags: ["糖尿病", "胰島素", "衛教", "核對表", "PDF"],
    publicUrl: "https://tsn4830-ui.github.io/insulin-education-checklist/",
    localUrl: "",
  },
  {
    title: "2026 臺灣糖尿病注射藥物注射指引",
    category: "endo",
    accent: "teal",
    status: "20 張照護版＋11 張革新版",
    description:
      "整理胰島素與腸泌素注射照護：針頭選擇、部位輪替、脂肪增生、筆針操作、保存與針具安全。提供 20 張大字可編輯 PowerPoint、逐頁備註及完整講稿；另附 11 張「2021／2026 指引差異與革新」圖像版線上閱讀及原檔下載。長表分頁，保留原文不一致處的閱讀提醒。",
    tags: ["糖尿病", "注射技巧", "胰島素", "腸泌素", "衛教", "投影片"],
    publicUrl: "https://tsn4830-ui.github.io/diabetes-injection-guide-2026/",
    localUrl: "",
    note: "附註：依糖尿病衛教學會 2026 指引摘要改寫，標示來源頁碼，不提供原書或原圖下載。簡報附學會官網與教學網站 QR code。",
  },
  {
    title: "2026 第 1 型糖尿病臨床照護指引",
    category: "endo",
    accent: "cranberry",
    status: "176 張指南投影片",
    description:
      "依 DAROC 2026 指引 17 章製作的詳細教學投影片：逐張附重點解說與原始頁碼，完整保留表格、圖與流程；密集表格分成上下兩張方便閱讀。",
    tags: ["第 1 型糖尿病", "DAROC", "臨床指引", "投影片", "CGM"],
    publicUrl: "https://daroc-t1d-guideline-2026.richtin.chatgpt.site/reader",
    localUrl: "",
  },
  {
    title: "2026 甲狀腺風暴共同共識",
    category: "endo",
    accent: "teal",
    status: "講者網站與計算器",
    description:
      "繁體中文 28 張臨床簡報與逐張講稿，整合 BWPS、JTA／JES TS1–TS2 計算器、講者／投影模式、手機遙控，以及 PDF 與可編輯 PPTX 下載。",
    tags: ["甲狀腺風暴", "Thyroid Storm", "BWPS", "JTA／JES", "急重症"],
    publicUrl: "https://thyroid-storm-2026-zh.richtin.chatgpt.site/",
    localUrl: "",
  },
  {
    title: "糖尿病患者骨質疏鬆照護共識",
    category: "endo",
    accent: "gold",
    status: "投影片網站",
    description:
      "2026 三學會共識圖解：糖尿病病人骨折風險、篩檢、診斷、治療與血糖藥選擇。",
    tags: ["糖尿病", "骨質疏鬆", "共識"],
    publicUrl: "https://tsn4830-ui.github.io/dm-bone-consensus-2026/",
    localUrl: "../dm-osteoporosis-slides/index.html",
  },
  {
    title: "GDM 管理照護臨床路徑",
    category: "endo",
    accent: "cranberry",
    status: "臨床路徑",
    description:
      "妊娠糖尿病從診斷轉介、孕期四站追蹤、生產評估到產後 OGTT 結案的互動式照護導航，附逐站核對、血糖目標與申報提示。",
    note: "附註：目前需以原建立者帳號登入瀏覽。",
    tags: ["妊娠糖尿病", "GDM", "臨床路徑", "健保申報"],
    publicUrl: "https://gdm-care-pathway.richtin.chatgpt.site/",
    localUrl: "",
  },
  {
    title: "高齡心衰竭照護最佳化",
    category: "cardio",
    accent: "blue",
    status: "指南筆記",
    description:
      "整理 AHA Scientific Statement 中高齡心衰竭照護的功能、共病、照護目標與藥物調整。",
    tags: ["心衰竭", "高齡醫學", "AHA"],
    publicUrl: "https://tsn4830-ui.github.io/heart-failure-older-adult/",
    localUrl: "../heart-failure-older-adult-site/index.html",
  },
  {
    title: "2026 ACC 抗血小板治療讀書筆記",
    category: "cardio",
    accent: "cranberry",
    status: "指南筆記",
    description:
      "ASCVD 抗血小板治療臨床情境、DAPT 期間、出血風險與長期策略整理。",
    tags: ["抗血小板", "ASCVD", "ACC", "DAPT"],
    publicUrl: "https://tsn4830-ui.github.io/antiplatelet-therapy-2026-notes/",
    localUrl: "../antiplatelet-therapy-2026-pages/index.html",
  },
  {
    title: "2026 ADA/EASD 第二型糖尿病共識",
    category: "endo",
    accent: "blue",
    status: "共識筆記",
    description:
      "2026 ADA/EASD 第二型糖尿病管理共識（Diabetologia）的繁體中文整理：講者版投影片、詳細閱讀筆記，以及原文圖表索引與 PDF 連結。",
    note: "附註：中文屬教育性整理，推薦語氣與適用條件請對照原文確認。",
    tags: ["糖尿病", "ADA", "EASD", "共識", "投影片"],
    publicUrl: "https://tsn4830-ui.github.io/ada-easd-2026/",
    localUrl: "",
  },
  {
    title: "2026 CKM Syndrome Guideline",
    category: "cardio",
    accent: "teal",
    status: "指南投影片",
    description:
      "心血管、腎臟與代謝症候群指南的臨床摘要版本，方便快速抓重點與備課。",
    tags: ["CKM", "心腎代謝", "指南"],
    publicUrl: "https://tsn4830-ui.github.io/ckm-2026-guideline/",
    localUrl: "../ckm_2026_guideline_ppt/site/index.html",
  },
  {
    title: "CKM Compass 風險決策工具",
    category: "cardio",
    accent: "gold",
    status: "互動工具",
    description:
      "整合 2026 AHA/ACC CKM 指引與 PREVENT 風險計算器：CKM 分期、CAC 與生物標記風險重分類、分期別治療建議。",
    tags: ["CKM", "PREVENT", "風險計算", "心腎代謝"],
    publicUrl: "https://ckm-compass-2026.richtin.chatgpt.site",
    localUrl: "",
  },
  {
    title: "2026 內科小手冊",
    category: "guideline",
    accent: "blue",
    status: "臨床手冊",
    description:
      "整合抗生素、心衰竭、高血壓、血脂、抗血小板、電解質、內分泌急症等臨床速查內容。",
    tags: ["內科", "速查", "住院醫療"],
    publicUrl: "https://tsn4830-ui.github.io/2026-im-pocket/",
    localUrl: "../火星渦蟲-2026/site-repo/index.html",
  },
  {
    title: "內科疾病臨床指引索引",
    category: "guideline",
    accent: "teal",
    status: "指引索引",
    description:
      "依內科次專科與疾病分類，彙整 NEJM、Lancet、JAMA、BMJ、Diabetes Care、KDIGO、ATA 等臨床指引與免費全文。",
    tags: ["內科", "臨床指引", "期刊", "免費全文"],
    publicUrl: "https://tsn4830-ui.github.io/im-guideline-index/",
    localUrl: "",
  },
  {
    title: "個人讀書小站",
    category: "tools",
    accent: "sage",
    status: "索引工具",
    description:
      "用 DOI 或網址快速加入待讀文獻，適合當作平日蒐集文章的第一站。",
    tags: ["文獻管理", "待讀清單", "快速加入"],
    publicUrl: "https://tsn4830-ui.github.io/personal-reading-site/",
    localUrl: "../personal-reading-site/index.html",
  },
  {
    title: "疼痛評估工具",
    category: "tools",
    accent: "blue",
    status: "床邊工具",
    description:
      "PQRST 架構的疼痛評估：NRS 0–10 評分、處置後快速重評、自動算疼痛下降幅度與功能影響，可一鍵產生摘要。",
    tags: ["疼痛", "PQRST", "NRS", "床邊評估"],
    publicUrl: "https://pain-assessment-tool.richtin.chatgpt.site/",
    localUrl: "",
  },
  {
    title: "Williams 內分泌學 15e 讀書筆記",
    category: "endo",
    accent: "cranberry",
    status: "教科書筆記",
    description:
      "Williams Textbook of Endocrinology 第 15 版繁體中文讀書筆記，離線含圖單檔完整版，依章節整理內分泌重點。",
    tags: ["內分泌", "教科書", "Williams", "離線含圖", "本機限定"],
    privateId: "williams-endo-offline",
    privateNote: "此站不公開索引，開啟後需輸入密碼。",
    privateUrl: "https://williams.drtsengshihting.com/",
    publicUrl: "",
    localUrl: "../../Dropbox/William2025/Williams內分泌學15e_離線_含圖.html",
  },
  {
    title: "心血管代謝多重長期病況",
    category: "cardio",
    accent: "sage",
    status: "報告投影片",
    description:
      "根據 The Lancet 2026 cardiometabolic MLTC 系列整理的繁體中文醫學報告投影片。",
    tags: ["心血管代謝", "MLTC", "The Lancet"],
    publicUrl: "https://tsn4830-ui.github.io/cardiometabolic-mltc-lancet-2026/",
    localUrl: "../cardiometabolic-mltc-report/site/index.html",
  },
  {
    title: "糖尿病照護小幫手",
    category: "edu",
    accent: "teal",
    status: "病人衛教",
    description:
      "給糖尿病病友與家屬的照護入口：飲食、用藥、血糖監測與併發症預防的日常提醒。",
    tags: ["糖尿病", "病人衛教", "自我照護"],
    publicUrl: "https://dm.drtsengshihting.com/",
    localUrl: "",
  },
  {
    title: "2026 CGM 衛教重點整理",
    category: "edu",
    accent: "blue",
    status: "病人衛教",
    description:
      "連續血糖監測（CGM）的使用重點整理：數值怎麼看、目標範圍、常見狀況與注意事項。",
    tags: ["CGM", "連續血糖監測", "糖尿病", "病人衛教"],
    publicUrl: "https://cgm.drtsengshihting.com/",
    localUrl: "",
  },
  {
    title: "守護「腎」利人生",
    category: "edu",
    accent: "sage",
    status: "病人衛教",
    description:
      "糖尿病腎臟病變衛教站：腎功能指標怎麼看、飲食與用藥注意事項、延緩惡化的做法。",
    tags: ["糖尿病腎病變", "腎臟", "病人衛教"],
    publicUrl: "https://tsn4830-ui.github.io/diabetic-kidney-disease-education-site/",
    localUrl: "",
  },
  {
    title: "阿婷醫師的控糖小撇步",
    category: "edu",
    accent: "gold",
    status: "每週 LINE 衛教音檔",
    description:
      "每週更新的糖尿病衛教收聽目錄。圖卡與短音檔可快轉、調語速，也可轉傳給家人。2026-12-27 新增「紅豆、綠豆和毛豆怎麼算？」",
    tags: ["糖尿病", "衛教音檔", "LINE", "紅豆", "綠豆", "毛豆", "醣類代換"],
    publicUrl: "https://tsn4830-ui.github.io/dm-line-edu-media/",
    localUrl: "",
  },
  {
    title: "糖尿病衛教島（給病友與家屬的 3D 島嶼地圖）",
    category: "edu",
    accent: "sage",
    status: "開放遊戲・可註冊帳號",
    description:
      "把糖尿病自我照護做成一座可以走的 3D 六角島「糖安市」：11 座主題島、57 個學習站（認識糖尿病、血糖監測、飲食、運動、用藥、低血糖急救、足部、併發症與回診、骨骼、體重與生活、光田門診），每站連到糖尿病學會與糖尿病衛教學會的正式文章、衛教影片與小遊戲。跑跑小C 跑遍全島為病人、家屬和工作夥伴加油，每天下午三點半帶大家做正念深呼吸。註冊帳號可逐站打卡、保存進度。",
    tags: ["糖尿病", "衛教", "3D", "遊戲", "民眾", "家屬", "低血糖", "胰島素", "正念", "跑跑小C"],
    publicUrl: "https://dm-island.drtsengshihting.com/",
    localUrl: "",
  },
  {
    title: "老年人的肥胖藥物：Geriatrics 5Ms 安全處方架構",
    category: "endo",
    accent: "teal",
    status: "教學簡報＋講解影片",
    description:
      "導讀 JAGS 2026 特別文章：腸泌素類減重藥在老年人的瘦體組織流失、衰弱與脫水風險，用老年醫學 5Ms（Mind／Mobility／Medications／Multicomplexity／Matters Most）做安全處方；36 頁單檔簡報，保留原文英文圖表（可放大），附台灣口音繁體中文講解影片。",
    tags: ["老年醫學", "GLP-1", "腸泌素", "肌少症", "衰弱", "5Ms", "原文圖表", "講解影片"],
    privateId: "obesity-older-adults-5ms",
    privateNote: "原文圖表有版權，僅供私人教學使用，私訊索取。",
    publicUrl: "",
    localUrl: "../../Dropbox/離線閱讀/老年人的肥胖藥物-5Ms-簡報_離線單檔.html",
  },
  {
    title: "糖尿病衛教小遊戲",
    category: "edu",
    accent: "cranberry",
    status: "衛教小遊戲",
    description:
      "給糖尿病病友的手機小遊戲，每款約三分鐘：低血糖急救任務（吃 15 克糖、等 15 分鐘再測）、打針換位置（注射部位輪替）、打針六步驟（胰島素筆針用法），每款都有慢慢想的版本與跑來跑去的動作版。",
    tags: ["糖尿病", "低血糖", "胰島素", "筆針", "注射部位", "衛教", "遊戲", "民眾"],
    publicUrl: "https://game.drtsengshihting.com/",
    localUrl: "",
  },
  {
    title: "減重實證課",
    category: "edu",
    accent: "cranberry",
    status: "實證課程",
    description:
      "給民眾的公開減重實證課：每一句建議都標明證據強度，涵蓋飲食、運動、行為與藥物。",
    tags: ["減重", "肥胖", "實證", "民眾"],
    publicUrl: "https://weight.drtsengshihting.com/",
    localUrl: "",
  },
  {
    title: "內科 Review Hub",
    category: "tools",
    accent: "blue",
    status: "文獻追蹤",
    description:
      "內科各次專科的回顧文獻追蹤站，每週自動從 PubMed 更新新的綜論與指引。",
    tags: ["內科", "文獻追蹤", "PubMed", "每週更新"],
    publicUrl: "https://imreview.drtsengshihting.com/",
    localUrl: "",
  },
  {
    title: "病理學題庫總覽",
    category: "tools",
    accent: "cranberry",
    status: "教學題庫",
    description:
      "解剖生理病理學 III 的病理學題庫，依單元分類可自我測驗。",
    tags: ["病理學", "題庫", "教學"],
    publicUrl: "https://tsn4830-ui.github.io/pathology-quiz/",
    localUrl: "",
  },
  {
    title: "衡日 BalanceDays",
    category: "edu",
    accent: "teal",
    status: "追蹤工具",
    description:
      "維持健康體態與減重的日常小幫手：記錄療程、飲食、喝水、症狀、體重、運動、睡眠與心情，跨裝置同步並可匯出完整健康紀錄。",
    note: "附註：需登入後使用。",
    tags: ["減重", "體重管理", "健康體態", "自我追蹤"],
    publicUrl: "https://balancedose-glp1-tw.richtin.chatgpt.site/",
    localUrl: "",
  },
  {
    title: "體重與代謝健康評估",
    category: "tools",
    accent: "sage",
    status: "門診工具",
    description:
      "體重與代謝評估門診用的線上評估工具，協助整理病史、代謝風險與後續處置方向。",
    tags: ["體重", "代謝評估", "門診工具", "私訊索取"],
    privateId: "metabolic-assess-tool",
    privateNote: "門診內部使用，未公開分享；有需要的朋友請私訊阿婷醫師。",
    publicUrl: "",
    localUrl: "",
  },
  {
    title: "內分泌私密教材站",
    category: "endoteach",
    accent: "blue",
    status: "科內教材",
    description:
      "科內教學用的內分泌教材站：題庫閃卡、課程大綱、整合案例、文字投影片，附個人筆記雲端同步與內分泌指引雷達。",
    note: "附註：純教學整理，不含原書 PDF 與圖表。",
    tags: ["內分泌", "教材", "題庫", "科內教學"],
    privateNote: "此站不公開索引，開啟後需以科內帳號密碼登入。",
    privateUrl: "https://endo-private-site.pages.dev/",
    publicUrl: "",
    localUrl: "",
  },
  {
    title: "Principles of Endocrinology 讀書筆記",
    category: "endoteach",
    accent: "gold",
    status: "教科書筆記",
    description:
      "Principles of Endocrinology 的個人讀書筆記投影片站。",
    note: "附註：不含原書圖表，須自行參照；教科書 PDF 可上 ClinicalKey 下載。",
    tags: ["內分泌", "教科書", "投影片"],
    privateNote: "此站不公開索引，開啟後需輸入帳號密碼。",
    privateUrl: "https://principles-endocrinology-ating-notes.pages.dev/",
    publicUrl: "",
    localUrl: "",
  },
  {
    title: "新陳代謝科專科訓練教學計畫",
    category: "endoteach",
    accent: "teal",
    status: "訓練計畫",
    description:
      "兩年制專科訓練的能力導向（CBME）教學計畫：訓練手冊、六種評量表單、核心技能對照表與學習護照追蹤。",
    note: "附註：根據教科書整理，純文字版本，沒有圖片、沒有影片。",
    tags: ["內分泌", "專科訓練", "CBME", "科內教學"],
    privateNote: "此站僅供科內教學使用，未對外公開，開啟後需輸入密碼。",
    privateUrl: "https://endo.drtsengshihting.com/",
    publicUrl: "",
    localUrl: "",
  },
  {
    title: "內分泌代謝實證教室",
    category: "endoteach",
    accent: "gold",
    status: "實證教材",
    description:
      "給內科／新陳代謝科住院醫師的 15 章內分泌實證教材：47 支已驗證影片、96 篇附 DOI 文獻，每章含臨床轉譯、常見誤區與反證，附跨裝置的學習紀錄同步。",
    note: "附註：根據實證醫學指引與文獻整理，並搭配網路影片。非醫療建議。",
    tags: ["內分泌", "住院醫師", "實證教材"],
    privateNote: "",
    privateUrl: "",
    publicUrl: "https://endoclass.drtsengshihting.com/",
    localUrl: "",
  },
  {
    title: "iPhone 光影學堂",
    category: "life",
    accent: "cranberry",
    status: "自學課程",
    description:
      "iPhone 手機攝影自學站：從相機設定、用光構圖、動態拍攝到建立影像風格四章十堂課，精選教學影片並附每堂的拍攝練習任務。",
    tags: ["攝影", "iPhone", "自學課程"],
    publicUrl: "https://iphone-photo-academy.richtin.chatgpt.site/",
    localUrl: "",
  },
  {
    title: "日本語ことはじめ",
    category: "life",
    accent: "cranberry",
    status: "自學課程",
    description:
      "零基礎日語自學站：從三套文字、五十音（可點擊發音與測驗）、發音節奏，到 N5 文法十二課、62 句生存短句與主題單字；另附 JLPT N5・N4 備考頁，含考試結構、125 條文法清單、動詞變化練習器、185 個漢字與 81 題模擬試題。",
    note: "附註：影片與資源連結逐一開啟驗證過並記錄訂閱數；發音用瀏覽器內建語音，進度只存自己的裝置。",
    tags: ["日語", "五十音", "JLPT", "N5", "N4", "自學課程"],
    publicUrl: "https://nihongo.drtsengshihting.com/",
    localUrl: "",
  },
  {
    title: "阿婷醫師的訓練科學筆記",
    category: "training",
    accent: "sage",
    status: "實證學習站",
    description:
      "訓練科學實證學習站：14 章主題、32 支精選影片、43 篇文獻，附學習紀錄與文獻雷達。非營利、不公開索引。",
    tags: ["訓練科學", "肌力訓練", "實證", "私訊索取"],
    privateId: "training-science-notes",
    privateNote: "網站不公開連結，有需要的朋友請私訊阿婷醫師索取。",
    publicUrl: "",
    localUrl: "",
  },
  {
    title: "阿婷醫師的整理收納筆記",
    category: "life",
    accent: "sage",
    status: "實證學習站",
    description:
      "整理收納實證學習站：8 章從雜亂的代價、丟不掉的心理學一路談到囤積紅旗與求助時機，15 支驗證影片（附來源分級）、30 篇文獻全附 DOI、8 條反證，附學習紀錄。非營利、不公開索引。",
    tags: ["整理收納", "斷捨離", "行為科學", "習慣", "實證", "私訊索取"],
    privateId: "tidy-evidence-notes",
    privateNote: "網站不公開連結，有需要的朋友請私訊阿婷醫師索取。",
    publicUrl: "",
    localUrl: "",
  },
  {
    title: "秋春阿嬤作品集",
    category: "life",
    accent: "gold",
    status: "翻頁作品集",
    description:
      "秋春阿嬤的十一件畫作與拼貼創作，像翻書一樣一頁一頁欣賞：每一幅畫都配上一首專屬的輕音樂，翻到哪一頁就播哪一首，手機與電腦都能看。",
    note: "附註：十一首配樂皆為本作品集原創合成，未使用任何他人的音樂素材。",
    tags: ["作品集", "畫作", "翻頁", "配樂", "家人", "私訊索取"],
    privateId: "qiuchun-art-portfolio",
    privateNote: "網站不公開索引，想看的朋友請私訊阿婷醫師索取連結。",
    publicUrl: "",
    localUrl: "",
  },
  {
    title: "內科專科護理師考古題",
    category: "tools",
    accent: "cranberry",
    status: "考古題練習",
    description:
      "衛福部公告的 110–115 年度專科護理師甄審筆試試題：專科護理通論與進階專科護理（內科）兩科共 960 題，全題附解析（判斷關鍵、逐選項對錯、陷阱、依據來源），另有模擬測驗、錯題本、每題筆記與跨裝置同步。",
    tags: ["專科護理師", "考古題", "內科", "解析", "模擬測驗", "筆記同步"],
    note: "附註：題目與標準答案逐字取自衛福部官方 PDF；解析由 AI 依實證來源整理、引用逐條驗證過，尚未逐題人工審閱。",
    publicUrl: "https://np.drtsengshihting.com/",
    localUrl: "../np-exam-prep/index.html",
  },
  {
    title: "內科專科護理師甄審口試準備",
    category: "tools",
    accent: "cranberry",
    status: "口試模擬演練",
    description:
      "依衛福部公告的甄審口試流程設計：門前 2 分鐘看主訴、進場 15 分鐘完成焦點式病史、焦點式健康評估、臨床推理與兩段解釋。17 個內科模擬案例＋8 項共通技能，每案附必問問題與紅旗、身體評估的「邊做邊說」句子、鑑別診斷表、對委員與對病人的逐字稿、常見扣分點；另有 15 分鐘計時演練、五面向自評表、話術腳本卡、口試當天行前清單（36 項，扣分規則逐條引自簡章）與跨裝置同步。",
    tags: ["專科護理師", "甄審口試", "口試", "內科", "病史詢問", "身體評估", "計時演練", "OSCE"],
    note: "附註：案例為本站自製模擬情境（衛福部不公告口試試題）；考試流程與規則逐條引自官方公告，臨床內容附指引／法規連結並逐條 API 驗證，另附 26 支已驗證的教學影片（華語 12 支）。",
    publicUrl: "https://oral.drtsengshihting.com/",
    localUrl: "../np-oral-prep/index.html",
  },
  {
    title: "內分泌暨新陳代謝　考前總複習",
    category: "tools",
    accent: "cranberry",
    status: "兩小時複習課",
    description:
      "為內科專科護理師甄審筆試準備的內分泌／新陳代謝兩小時複習：八個主題依 110–115 年度出題頻率排序，48 題考古題可直接點選作答、作答後展開逐選項說明、關鍵陷阱與詳解，另有 DKA/HHS 對照、住院血糖目標、降血糖藥一頁對照與兩張高頻陷阱總表。指引數據已更新到 ADA Standards of Care in Diabetes—2027。",
    tags: ["專科護理師", "考前複習", "內分泌", "新陳代謝", "DKA", "ADA 2027", "考古題"],
    note: "附註：題目與標準答案取自衛福部公告試題；中文整理與教學頁為本站自撰。ADA 官方圖表受授權限制，課堂播放原圖，網頁版只標註是哪一張並附官方下載連結。",
    publicUrl: "https://np.drtsengshihting.com/review/",
    localUrl: "../np-exam-prep/review/index.html",
  },
  {
    title: "糖尿病暨內分泌進修雷達",
    category: "tools",
    accent: "sage",
    status: "14 個學會・每 6 小時同步",
    description:
      "免登入查詢台灣 14 個內分泌、糖尿病、衛教 CDE、共照網、骨鬆、肥胖、老年、腎臟、內科與婦產科學會課程及國際年會；支援四排即時篩選、跨學會學分整併、妊娠糖尿病（GDM）認證篩選、24 檔分類醫學會 Podcast 與指定學會 Email 快報（每 6 小時自動同步）。",
    tags: ["糖尿病", "內分泌", "繼續教育", "妊娠糖尿病認證", "共照網", "Podcast", "Cloudflare"],
    publicUrl: "https://endo-course-radar.tsn4830.workers.dev",
    localUrl: "",
  },
  {
    title: "國人營養諮詢與保健食品過量檢核站",
    category: "tools",
    accent: "gold",
    status: "DRIs 第八版・AI 瓶身辨識",
    description:
      "整合衛福部國健署 DRIs 第八版 10 大營養素個人化計算與第九版草案重點，並支援手機拍照 AI OCR 辨識保健品營養標示、28 款門診常見保健品快選、跨瓶 UL 超標與慢病處方藥紅旗檢核，及一鍵產出病人衛教單與 QR Code。",
    tags: ["營養諮詢", "DRIs", "保健食品", "過量檢核", "藥食交互作用", "AI OCR", "Cloudflare"],
    publicUrl: "https://nutrition-checker.tsn4830.workers.dev",
    localUrl: "",
  },
  {
    title: "統計學讀書站（生物統計自學）",
    category: "methods",
    accent: "blue",
    status: "11 階段・37 單元",
    description:
      "生物統計自學用的讀書站：依教材順序排成 11 階段、37 單元，每個單元附原始教材連結與提問區。",
    tags: ["生物統計", "統計學", "自學", "讀書站", "提問區"],
    privateNote: "需密碼登入，僅供本人使用。",
    privateUrl: "https://stats.drtsengshihting.com",
    publicUrl: "",
    localUrl: "",
  },
];

notes.sort((a, b) => Number(Boolean(b.publicUrl)) - Number(Boolean(a.publicUrl)));

const categoryLabels = {
  guideline: "大內科",
  endo: "內分泌代謝",
  endoteach: "內分泌教學",
  cardio: "心腎代謝",
  tcm: "中醫",
  edu: "病人衛教",
  tools: "工具與雷達",
  methods: "方法學",
  training: "運動科學",
  life: "生活與興趣",
};

const cards = document.querySelector("#cards");
const searchInput = document.querySelector("#searchInput");
const clearSearch = document.querySelector("#clearSearch");
const resultSummary = document.querySelector("#resultSummary");
const filters = Array.from(document.querySelectorAll(".filter"));
const totalCount = document.querySelector("#totalCount");
const topicCount = document.querySelector("#topicCount");
const isLocalFile = window.location.protocol === "file:";
let activeFilter = "all";

function privateLinkKey(note) {
  return note.privateId ? `privateLink:${note.privateId}` : null;
}

function getPrivateLink(note) {
  const key = privateLinkKey(note);
  if (!key) return "";
  try {
    return localStorage.getItem(key) || "";
  } catch (err) {
    return "";
  }
}

function renderActions(note) {
  if (note.publicUrl) {
    return `
      <div class="links public-links">
        <a class="link" href="${note.publicUrl}" target="_blank" rel="noopener">開啟網站</a>
      </div>
    `;
  }

  if (note.localUrl && isLocalFile) {
    return `
      <div class="private-note local-private-note">
        <strong>私人筆記</strong>
        <span>這份內容只在你的這台電腦可開啟。</span>
        <a href="${note.localUrl}">本機開啟</a>
      </div>
    `;
  }

  if (note.privateUrl) {
    return `
      <div class="private-note device-private-note">
        <strong>私人網站・需帳密</strong>
        <span>${note.privateNote || "這份筆記已放在 Cloudflare 私密站，開啟後請輸入私人帳號密碼。"}</span>
        <a href="${note.privateUrl}" target="_blank" rel="noopener">開啟私人網站</a>
      </div>
    `;
  }

  const deviceLink = getPrivateLink(note);
  if (deviceLink) {
    return `
      <div class="private-note device-private-note">
        <strong>本裝置私人連結</strong>
        <span>這條連結只存在你這台裝置的瀏覽器，別人看不到。</span>
        <a href="${deviceLink}" target="_blank" rel="noopener">開啟</a>
        <div class="device-link-actions">
          <button type="button" class="link-manage" data-action="set-private" data-id="${note.privateId}">更新連結</button>
          <button type="button" class="link-manage" data-action="clear-private" data-id="${note.privateId}">清除</button>
        </div>
      </div>
    `;
  }

  if (note.privateId) {
    return `
      <div class="private-note">
        <strong>私人筆記・未公開分享</strong>
        <span>${note.privateNote || "可在你自己的裝置上綁定一條只有本機看得到的連結。"}</span>
        <button type="button" class="link-manage" data-action="set-private" data-id="${note.privateId}">在本裝置設定私人連結</button>
      </div>
    `;
  }

  return `
    <div class="private-note">
      <strong>私人筆記・未公開分享</strong>
      <span>${note.privateNote || "這份內容只存在作者本機，分享此索引時其他人無法開啟。"}</span>
    </div>
  `;
}

function normalize(value) {
  return value.toLowerCase().trim();
}

function noteMatches(note, query) {
  if (!query) return true;
  const haystack = [
    note.title,
    note.description,
    note.note || "",
    note.status,
    categoryLabels[note.category],
    ...note.tags,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

function render() {
  const query = normalize(searchInput.value);
  const visible = notes.filter((note) => {
    const categoryMatch = activeFilter === "all" || note.category === activeFilter;
    return categoryMatch && noteMatches(note, query);
  });

  cards.innerHTML = "";

  if (visible.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "沒有找到符合條件的筆記。換個關鍵字或分類試試。";
    cards.append(empty);
  }

  visible.forEach((note) => {
    const article = document.createElement("article");
    article.className = "card";
    article.dataset.accent = note.accent;
    article.innerHTML = `
      <div class="card-header">
        <h3>${note.title}</h3>
        <span class="status">${note.status}</span>
      </div>
      <p>${note.description}</p>
      ${note.note ? `<p class="card-note">${note.note}</p>` : ""}
      <div class="tags">
        <span class="tag">${categoryLabels[note.category]}</span>
        ${note.tags
          .map((tag) => `<span class="tag${["本機限定", "私訊索取"].includes(tag) ? " tag-private" : ""}">${tag}</span>`)
          .join("")}
      </div>
      ${renderActions(note)}
    `;
    cards.append(article);
  });

  const filterLabel = activeFilter === "all" ? "全部分類" : categoryLabels[activeFilter];
  resultSummary.textContent = `${filterLabel}中顯示 ${visible.length} / ${notes.length} 個網站。`;
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach((filter) => filter.classList.toggle("active", filter === button));
    render();
  });
});

cards.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const id = button.dataset.id;
  if (!id) return;
  const key = `privateLink:${id}`;

  if (button.dataset.action === "set-private") {
    const current = (() => {
      try {
        return localStorage.getItem(key) || "";
      } catch (err) {
        return "";
      }
    })();
    const input = window.prompt(
      "貼上只給這台裝置用的連結（例如你的 Dropbox 分享連結）。留空按確定則清除。",
      current,
    );
    if (input === null) return;
    const value = input.trim();
    try {
      if (value) {
        localStorage.setItem(key, value);
      } else {
        localStorage.removeItem(key);
      }
    } catch (err) {
      window.alert("這個瀏覽器不允許儲存，可能是無痕模式。");
    }
    render();
  }

  if (button.dataset.action === "clear-private") {
    try {
      localStorage.removeItem(key);
    } catch (err) {
      /* ignore */
    }
    render();
  }
});

searchInput.addEventListener("input", render);
clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  searchInput.focus();
  render();
});

totalCount.textContent = notes.length;
topicCount.textContent = new Set(notes.map((note) => note.category)).size;
render();
