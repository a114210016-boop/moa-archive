# TXT — MOA ARCHIVE
## Implementation Plan

> 本文件是實作前的規劃，不包含可直接執行的 HTML、CSS 或 JavaScript。依本次需求採用 `index.html`、`team.html`、`services.html`、`contact.html` 四頁命名；演唱會收藏與音樂推薦整合在 `services.html`。不建立 `package.json`，不使用 npm 或前端框架。

## 1. 專案定位與範圍

- **網站名稱：** MOA ARCHIVE — A Visual Archive of TOMORROW X TOGETHER
- **定位：** 非官方 TXT 粉絲形象與收藏網站，以繁體中文為主、英文作為標題及介面輔助。
- **核心內容：** TXT 團體介紹、五位成員、演唱會／粉絲見面會／特別舞台收藏、專輯與歌曲推薦，以及聯絡／回饋入口。
- **技術：** HTML5、CSS3、原生 JavaScript；四個獨立靜態頁面可直接以瀏覽器開啟並部署至 GitHub Pages。
- **內容誠信：** 不虛構成員生平、活動日期、聯絡方式、官方連結或播放狀態。正式填入前核對內容與來源；聯絡資訊使用者提供前保留明確待設定欄位。

### 1.1 PRD 對應與本次頁面調整

PRD 原先定義 `index.html`、`members.html`、`concerts.html`、`music.html` 四頁，並要求首頁、五位成員、四種演唱會篩選、專輯與歌曲推薦。本計畫遵循本次指定名稱，對應如下：

| 本計畫頁面 | PRD 內容對應 | 本次規劃 |
|---|---|---|
| `index.html` | 首頁 | 保留團體介紹及三張導覽卡片 |
| `team.html` | `members.html` | 保留五位成員與團體介紹 |
| `services.html` | `concerts.html` + `music.html` | 同頁提供演唱會收藏篩選、專輯卡片與歌曲推薦 |
| `contact.html` | PRD 未定義 | 新增聯絡資訊、社群連結及前端回饋互動；不假設有伺服器送信功能 |

## 2. 專案資料夾與檔案規劃

```text
moa-archive/
├── index.html
├── team.html
├── services.html
├── contact.html
├── style.css
├── script.js
└── img/
    ├── hero/
    │   ├── txt-group-hero.jpg
    │   ├── team-hero.jpg
    │   ├── concert-hero.jpg
    │   └── contact-hero.jpg
    ├── members/
    │   ├── soobin.jpg
    │   ├── yeonjun.jpg
    │   ├── beomgyu.jpg
    │   ├── taehyun.jpg
    │   └── hueningkai.jpg
    ├── concerts/
    │   ├── concert-01.jpg
    │   ├── concert-02.jpg
    │   ├── concert-03.jpg
    │   ├── concert-04.jpg
    │   ├── fanmeeting-01.jpg
    │   ├── fanmeeting-02.jpg
    │   ├── special-01.jpg
    │   └── special-02.jpg
    ├── albums/
    │   ├── album-01.jpg
    │   ├── album-02.jpg
    │   └── album-03.jpg
    └── about/
        ├── txt-about.jpg
        └── archive-detail.jpg
```

- 所有 HTML 頁面位於根目錄，頁面間以相對路徑連結；各頁共用根目錄的 `style.css` 與 `script.js`。
- 圖片依用途分類存放於 `img/`。檔名採小寫英文與連字號，內容與檔案對照表需在素材整理時維護。
- 上述圖片數量是內容規劃起點；正式素材須按授權、品質及實際可取得情況確認，不以無效路徑或空白圖片充數。
- 不新增建置工具、套件清單、框架、後端或資料庫。

## 3. 全站視覺與排版規範

### 3.1 視覺方向

- 韓系高級感、現代極簡、音樂雜誌編輯式構圖。
- 大尺寸攝影圖為視覺焦點；標題、短文、細線及留白建立層次。
- 以淡霧藍、白色、深灰藍為基調，避免高飽和裝飾色；圖片色調盡量統一。
- 卡片、按鈕、篩選器使用克制的圓角、邊框與陰影；避免過度玻璃效果或繁複動畫。
- 圖片以固定比例容器搭配裁切呈現，不拉伸變形；主視覺使用 `cover` 思路，專輯封面使用正方形完整呈現。

### 3.2 色彩（全站 HEX）

| 用途 | 色碼 | 使用規範 |
|---|---|---|
| 頁面背景 Background | `#F5F7FC` | 全站主要底色 |
| 主要色 Primary | `#DCE6F5` | 淡藍區塊、按鈕底色或選取底色 |
| 輔助色 Secondary | `#AABBD5` | 次要裝飾、分隔或次級互動元素 |
| 強調色 Accent | `#7188B5` | 主要按鈕、焦點、連結及 Active 標記 |
| 主要文字 Text | `#202638` | 標題、正文及高對比資訊 |
| 次要文字 Muted | `#778195` | 說明、日期、輔助標籤 |
| 卡片背景 Card | `#FFFFFF` | 卡片與表單底色 |
| 邊框 Border | `#E3E8F0` | 卡片、輸入框與分隔線 |

文字與底色組合需確保足夠可讀性；不可只用顏色表示選取、錯誤或頁面狀態，並需保留文字、底線、圖示或形狀提示。

### 3.3 字體、字級與文字層級

- **英文展示標題：** Playfair Display；用於 Hero 主標與少量編輯式標題。
- **英文介面與拉丁字母內文：** Montserrat。
- **中文標題及內文：** Noto Sans TC。
- 網頁以合適的 sans-serif 系統字體作末尾備援。Google Fonts 僅作字體載入來源；外部字體無法載入時仍須可讀。

| 文字角色 | 桌面建議 | 手機建議 | 行高／用途 |
|---|---:|---:|---|
| Hero Display | 64–80 px | 40–48 px | 1.05–1.15；大標題 |
| 頁面 H1 | 48–64 px | 36–42 px | 1.1；每頁唯一主標 |
| 區塊 H2 | 32–40 px | 26–32 px | 1.2；主要 Section 標題 |
| 卡片 H3 | 20–24 px | 18–22 px | 1.3 |
| 正文 | 16–18 px | 16 px | 1.65–1.8 |
| 輔助資訊 | 12–14 px | 12–14 px | 1.5；日期、分類、圖說 |
| 導覽與按鈕 | 12–14 px | 14–16 px | 字距適度增加；確保觸控易讀 |

中文段落以易讀行長為準，正文容器建議約 60–75 個中文字以內；英文標題可採適度字距，但不可影響窄螢幕換行。

### 3.4 間距、容器與元件尺度

- 使用一致的 4 px 基準間距：4、8、12、16、24、32、48、64、80、96 px。
- 桌面內容最大寬度建議 1200 px，左右留白 48–64 px；平板左右留白 32 px；手機左右留白 20–24 px。
- 區塊垂直間距：桌面 88–120 px，平板 72–88 px，手機 56–72 px。
- 卡片內距：桌面 24–32 px，手機 18–24 px；卡片圓角建議 8–16 px。
- 按鈕高度至少 44 px；互動間距足夠，避免手機上篩選按鈕或連結難以點選。
- 分隔線採 `#E3E8F0`，陰影低對比、短距離，不以重陰影取代邊界或層級。

### 3.5 RWD 斷點與整體行為

| 區間 | 版面方向 |
|---|---|
| 手機：≤ 767 px | 單欄或雙欄小卡；漢堡導覽；Hero 標題縮放；按鈕與篩選器可觸控、可換行；避免水平捲動 |
| 平板：768–1023 px | 兩欄內容；導覽依空間改為收合或精簡；卡片減欄並調整留白 |
| 桌機：≥ 1024 px | 完整水平導覽；寬幅 Hero；依內容採 3–5 欄網格；限制文字寬度 |

斷點是起始規劃，製作時以實際內容測試微調。所有圖片須限制在容器寬度內；長字串、連結及表單提示不得撐破版面。

## 4. 全站共用區塊

### 4.1 Navbar（四頁一致）

- 左側品牌連結「MOA ARCHIVE」，點擊返回 `index.html`。
- 右側導覽項目及目的頁：
  - **HOME** → `index.html`
  - **TEAM** → `team.html`
  - **SERVICES** → `services.html`
  - **CONTACT** → `contact.html`
- 桌面版使用水平排列，置於頁面頂部；透明或淡色底需保證文字對比。捲動後可改用霧白底及細底線維持辨識。
- 當前頁項目設置 `aria-current="page"`，並以強調色、底線或字重顯示 Active；不能只依賴 JavaScript 顏色變化。
- 手機版提供漢堡按鈕及收合導覽面板。按鈕有明確展開／收合狀態，具備可讀標籤、鍵盤操作、Escape 關閉與適當焦點管理。
- 導覽連結保持真實頁面相對路徑，無 JavaScript 時仍可切換四頁。

### 4.2 Footer（四頁一致）

- 品牌文字：MOA ARCHIVE；副標：TXT Fan Archive。
- 版權：Copyright © 2026。
- 提供 Instagram 及 TXT 官方網站等外部連結入口；正式網址需核對後填入，未確認前不可使用猜測連結。
- 簡短非官方粉絲網站聲明，說明網站供學習及作品展示使用，與官方無隸屬關係。
- 桌面版可採品牌、導覽／外部連結、版權聲明三區排列；手機版改為直向堆疊。

### 4.3 Active 狀態與共用操作

- 四頁均須有一致且正確的 Active 導覽項目。
- Active 判定以當前 HTML 頁面識別為準；各頁預設狀態需在標記中明確，JavaScript 僅補強或檢查，不可造成初始狀態閃爍。
- 所有互動控件須支援鍵盤焦點、清晰的 focus 樣式及可理解的標籤；hover 效果不能是唯一操作提示。

## 5. 頁面內容與版面配置

### 5.1 `index.html` — 首頁

1. **Navbar**
   - 共用品牌與四項導覽；HOME 為 Active。
   - 桌面版疊於主視覺上緣或置於淡色導覽列；手機版漢堡選單。

2. **Hero — MOA ARCHIVE**
   - 使用 `img/hero/txt-group-hero.jpg` 作寬幅團體主視覺，文字置於留白區或低干擾遮罩上，確保可讀。
   - 主標：MOA ARCHIVE；副標：A Visual Archive of TXT。
   - 一句繁中引言，說明這是 TXT 團體、成員、舞台與音樂的視覺收藏。
   - 「EXPLORE THE ARCHIVE」按鈕捲動至 Discover 區或連至 `team.html`；提供明確可操作目的。
   - 桌面版約 70–85vh；手機版使用較低高度與適合直幅裁切的焦點。

3. **About TXT — 品牌與團體介紹**
   - H2「A STORY IN MOTION」及繁中簡介：介紹 TOMORROW X TOGETHER 與本站收藏概念。
   - 採文字與 `img/about/txt-about.jpg` 雙欄編輯式排版，附一則短圖說；手機改為圖片後文字或文字後圖片，閱讀順序明確。
   - 團體資料與形象敘述須核對，勿新增 PRD 未提供的未證實事實。

4. **Discover TXT — 三張主題導覽卡**
   - 三卡依序為 **TEAM**（五位成員）、**SERVICES / CONCERT ARCHIVE**（演唱會與音樂收藏）、**CONTACT**（聯絡與回饋）。
   - 每卡包含用途圖片、英文標題、繁中一至兩句說明與可點擊連結；卡片整體或明確 CTA 可操作，避免連結巢狀。
   - 建議圖片：`img/members/soobin.jpg` 作為 TEAM 示意、`img/concerts/concert-01.jpg` 作為舞台示意、`img/about/archive-detail.jpg` 作為 CONTACT 視覺。
   - 桌面三欄、平板兩欄、手機單欄；卡片 hover 只作輕微位移／陰影輔助。

5. **Archive Note — 收藏理念短區塊**
   - 以短引言或編輯式文字收束首頁，說明以視覺整理舞台與音樂記憶；不得暗示官方授權或官方身份。
   - 使用細線、留白與短 CTA 引導前往 SERVICES。

6. **Footer**
   - 共用 Footer。首頁不另設不同導覽語意。

### 5.2 `team.html` — 五位 TXT 成員

1. **Navbar**
   - TEAM 設為 Active。

2. **Hero — OUR MEMBERS**
   - 標題「OUR MEMBERS」，副標「Meet TOMORROW X TOGETHER」。
   - 使用 `img/hero/team-hero.jpg`；版面為左側標題／簡短引言、右側或全幅團體圖，避免圖文重疊不可讀。
   - 引言說明本頁依序介紹五位成員。

3. **Members Grid — 五位個人介紹**
   - 依 PRD 順序呈現五張個人卡：SOOBIN（崔秀彬）、YEONJUN（崔然竣）、BEOMGYU（崔杋圭）、TAEHYUN（姜太顯）、HUENINGKAI（休寧凱）。
   - 每卡內容：個人肖像、英文姓名（主要層級）、中文姓名、個人簡介短文、可選的經核實資料標籤。人物影像加具體替代文字；裝飾圖不重複冗長描述。
   - 個人簡介以 1–2 句繁中編輯文字呈現團體中的個人形象／特色，正式文案與角色描述須先核實，不自行杜撰生日、職務、個人經歷或引言。
   - 圖片與檔案逐一對應：`img/members/soobin.jpg`、`yeonjun.jpg`、`beomgyu.jpg`、`taehyun.jpg`、`hueningkai.jpg`。
   - 桌機以五欄為目標，空間不足時自然降為三欄；平板兩欄；手機一欄或兩欄（確保姓名與介紹可讀）。人物照片統一比例與裁切方向。
   - 卡片資訊次序在所有螢幕保持一致；若卡片可點擊展開，必須明確呈現按鈕與展開狀態，不使用純 hover 才看得到的文字。

4. **About TXT — 團體介紹**
   - H2「ABOUT TXT」；文字介紹團體背景、音樂與視覺特色，提供一段摘要及一段收藏視角說明。
   - 與 `img/about/txt-about.jpg` 或 `img/about/archive-detail.jpg` 做交錯雙欄排版；加圖說，手機改為直向閱讀。
   - 內容須以可查證資料撰寫；不擅自宣稱與官方合作。

5. **CTA 與 Footer**
   - 以一行提示連往 `services.html` 瀏覽舞台與音樂收藏。
   - 共用 Footer。

### 5.3 `services.html` — 演唱會收藏與音樂推薦

1. **Navbar**
   - SERVICES 設為 Active。頁面內可加次級錨點導覽「CONCERTS」「ALBUMS」「TRACKS」，不取代全站 Navbar。

2. **Hero — CONCERT ARCHIVE**
   - 使用 `img/hero/concert-hero.jpg`；標題「CONCERT ARCHIVE」，副標「TXT Live & Stage Collection」。
   - 一句說明此頁整合舞台影像、演出分類及音樂作品推薦；提供「BROWSE COLLECTION」錨點按鈕。

3. **Concert Categories — 篩選工具列**
   - 顯示四個分類按鈕：**ALL、TOUR、FANMEETING、SPECIAL**。
   - 每張演唱會卡片有明確分類資料與可讀活動類型；ALL 顯示全部，其他按鈕只顯示該類別。
   - 目前選取項須使用 `aria-pressed` 或等價語意，並有視覺 Active 樣式；更新結果數或空結果提示。
   - 手機版可換行或水平滑動；不讓使用者誤以為內容被截斷，鍵盤可操作。

4. **Concert Gallery — 演唱會／舞台卡片**
   - 網格卡片欄位：照片、活動名稱、年份（有來源才顯示）、分類、簡短說明。年份及文案核對後填入。
   - 素材對應 `img/concerts/concert-01.jpg` 至 `concert-04.jpg`（TOUR）、`fanmeeting-01.jpg` 至 `fanmeeting-02.jpg`（FANMEETING）、`special-01.jpg` 至 `special-02.jpg`（SPECIAL）。最終分類依實際活動性質覆核。
   - 圖片採一致橫幅比例與 `object-fit: cover`；圖片點擊可開啟輕量大圖檢視，並支援關閉按鈕、Escape、背景點擊及可辨識的活動描述。若未實作 lightbox，保留照片為非互動展示，不使用失效連結。
   - 卡片欄數：桌機三欄、平板兩欄、手機一欄；篩選後保留自然閱讀順序。

5. **Albums — 專輯展示**
   - H2「ALBUMS」及繁中簡介，說明這裡展示精選 TXT 專輯。
   - 專輯卡欄位：方形封面、專輯正式名稱、發行年份（核實後顯示）、一行推薦理由、官方聆聽／資訊連結。
   - 初始素材 `img/albums/album-01.jpg`、`album-02.jpg`、`album-03.jpg`；每一張與實際專輯資料建立明確對照。
   - 連結使用核實的官方平台 URL，開新分頁時標示外部連結並安全設定；未設定外部網址時不呈現假按鈕。
   - 桌機三欄、平板兩欄、手機單欄或雙欄；封面不裁切變形。

6. **Recommended Tracks — 歌曲推薦清單**
   - H2「RECOMMENDED TRACKS」，提供 3–5 首精選歌曲作為可調整的初始內容規模；歌曲名稱、所屬作品與推薦說明填入前逐項核實。
   - 每列包含序號、歌曲名、作品／年份（資料可確認時）、簡短推薦理由及 Spotify 或 YouTube 官方播放入口。
   - 支援排序一致的列表式呈現；滑鼠 hover、鍵盤 focus 時突出當前列，外部連結可辨識且不假裝站內播放。
   - 此互動是外連推薦，不宣稱內嵌播放器或播放狀態；可選以按鈕展開歌曲補充資訊，若採用需有展開／收合語意與鍵盤操作。

7. **Footer**
   - 共用 Footer；版面需能從長 Gallery 與歌曲區自然收束。

### 5.4 `contact.html` — 聯絡與回饋

此頁為本次需求新增，PRD 未提供實際聯絡資料。正式上線前由網站負責人提供並核實聯絡方式；不使用假電話、假地址、虛構信箱或未確認的社群網址。

1. **Navbar**
   - CONTACT 設為 Active。

2. **Hero — LET’S CONNECT**
   - 使用 `img/hero/contact-hero.jpg` 或 `img/about/archive-detail.jpg` 作低干擾視覺。
   - 標題「LET’S CONNECT」，副標以繁中說明可透過已確認的官方社群或信箱聯絡；不暗示留言必然送達。

3. **Contact Information — 聯絡資訊卡**
   - 版面兩欄：左側聯絡方式與回覆說明，右側社群／官方平台連結卡。
   - 欄位只規劃為「電子郵件（待提供）」「Instagram（待提供）」「TXT 官方網站（核實連結）」；沒有真實資料時顯示清楚的待設定狀態或隱藏該項，不留下空連結。
   - 外部連結有可辨識名稱、開新分頁提示及安全屬性；社群連結不得誤標為網站管理者官方帳號。

4. **Feedback — 前端回饋互動**
   - 表單欄位規劃：姓名／暱稱（選填）、電子郵件（選填或依回覆需求調整）、主題、訊息、隱私提示及送出按鈕。
   - 原生 HTML 欄位驗證與 JavaScript 前端檢查：必填欄位、格式、錯誤提示、送出中／成功／失敗狀態；錯誤與欄位使用文字訊息和關聯提示，不只改色。
   - 未建置後端、郵件服務或第三方服務前，表單不得假裝資料已送出或已寄達。規劃階段預設採「驗證後提供 mailto 草稿」作為純靜態網站可行方案，送出前清楚告知會開啟使用者的郵件程式；若實作環境無有效收件地址，則只呈現非送信的本機驗證示範，並明確告知無法提交。
   - 不在網址、頁面或 console 暴露使用者敏感資料；不保存使用者輸入。
   - 桌機雙欄；手機單欄，輸入欄位全寬，觸控目標至少 44 px。

5. **Footer**
   - 共用 Footer，並保留非官方網站聲明。

## 6. 圖片素材清單與使用規格

| 檔案名稱 | 用途／頁面 | 方向與注意事項 |
|---|---|---|
| `img/hero/txt-group-hero.jpg` | 首頁團體主視覺 | 高解析橫幅；預留標題負空間；不同視窗需可良好裁切 |
| `img/hero/team-hero.jpg` | 成員頁 Hero | 團體或成員視覺；與卡片照避免重複感 |
| `img/hero/concert-hero.jpg` | SERVICES 演唱會 Hero | 舞台廣角或演出氛圍；主體及燈光不被文字遮擋 |
| `img/hero/contact-hero.jpg` | 聯絡頁 Hero | 編輯式、低干擾圖片；可由 archive-detail 替代以控制素材數 |
| `img/members/soobin.jpg` | 崔秀彬個人卡 | 直幅肖像、臉部焦點置中 |
| `img/members/yeonjun.jpg` | 崔然竣個人卡 | 與其他成員統一比例及色調 |
| `img/members/beomgyu.jpg` | 崔杋圭個人卡 | 與其他成員統一比例及色調 |
| `img/members/taehyun.jpg` | 姜太顯個人卡 | 與其他成員統一比例及色調 |
| `img/members/hueningkai.jpg` | 休寧凱個人卡 | 與其他成員統一比例及色調 |
| `img/concerts/concert-01.jpg`–`concert-04.jpg` | TOUR 類卡片與首頁導覽卡 | 舞台照片；逐一核實活動、年份及分類 |
| `img/concerts/fanmeeting-01.jpg`–`fanmeeting-02.jpg` | FANMEETING 篩選結果 | 粉絲見面會照片；不得僅按檔名推定分類 |
| `img/concerts/special-01.jpg`–`special-02.jpg` | SPECIAL 篩選結果 | 特別舞台／活動照片；核實活動脈絡 |
| `img/albums/album-01.jpg`–`album-03.jpg` | 專輯卡片與音樂推薦 | 正方形封面；專輯名稱、年份與圖像一一核對 |
| `img/about/txt-about.jpg` | 首頁及團體介紹 | 補充團體介紹或編輯版面 |
| `img/about/archive-detail.jpg` | 品牌理念、首頁導覽或聯絡頁 | 細節視覺，可作替代低干擾素材 |

### 6.1 圖片通用要求

- 使用具備使用權或已確認可用的素材，記錄來源與授權；避免把未授權圖片當成可自由使用。
- 以適當解析度與壓縮控制載入；依實際使用情境準備合適尺寸，不因壓縮導致明顯畫質損失。
- 人物與活動照片提供準確、簡潔的替代文字；純裝飾圖片使用空替代文字。
- 所有路徑大小寫與實際檔名一致；逐頁檢查圖片載入、裁切焦點、窄螢幕顯示及缺圖時的版面退化。

## 7. `style.css` 共用樣式範圍

- 全域 reset／box sizing、基礎字體與色彩 tokens、連結／按鈕／表單的可用性基礎樣式。
- 共用版型：內容容器、Section 間距、Navbar、手機導覽面板、Footer、按鈕、卡片、徽章、圖片比例、標題層級。
- 頁面元件：首頁 Hero 與導覽卡、成員網格、演唱會篩選及 Gallery、專輯卡、歌曲清單、聯絡資訊卡與表單狀態。
- RWD 使用一致的 Media Queries，依手機、平板、桌機調整網格、間距、字級、導覽和圖片焦點。
- Hover／focus／active／disabled／錯誤／成功狀態均需有清楚視覺差異；尊重減少動態偏好，動畫短而克制。
- CSS 以共用元件優先，頁面差異採明確命名的頁面區塊樣式，避免重複規則與過度依賴元素層級選擇器。

## 8. `script.js` 互動、事件與操作邏輯

JavaScript 共用於四頁時，須先確認元素存在再綁定功能；某頁沒有某互動區塊時不得拋出錯誤。導覽及基本內容連結以 HTML 為主，確保漸進增強。

| 功能 | 觸發事件 | 操作邏輯與結果 |
|---|---|---|
| 手機漢堡選單 | click、鍵盤 Enter／Space、Escape、必要時導覽連結 click | 切換展開狀態與 ARIA 狀態；開啟時可聚焦導覽、關閉時還原焦點；點連結後收合 |
| Navbar Active | DOMContentLoaded／頁面初始化 | 依頁面路徑或明確標記核對 Active；保留 HTML 設定的 `aria-current` |
| 頁內錨點 | click | 前往相應區塊；尊重減少動態偏好，錨點目的地不被固定導覽遮住 |
| 演唱會分類篩選 | category button click | 讀取各卡分類，只顯示符合項目；更新按鈕選取語意與結果提示；ALL 顯示全數；無結果時提供說明 |
| 演唱會圖片檢視（若採用） | 圖片／檢視按鈕 click、Escape、關閉按鈕、背景 click | 顯示當前圖片與說明；關閉後返回觸發控件；鍵盤焦點留在可理解位置 |
| 專輯／歌曲外連 | link click | 直接前往核實的外部官方平台；不模擬播放或攔截瀏覽器預設連結行為 |
| 表單驗證 | submit、input／change | 阻止無效送出；提示缺漏欄位；有效時依已配置的 mailto 流程開啟草稿，或明確呈現純前端無法提交狀態 |
| 動態效果 | 頁面載入／可見區域（若使用） | 可用淡入等輕量效果；避免內容因 JS 未載入而隱藏，並尊重減少動態偏好 |

不得使用 `eval`、第三方框架或外部服務作為執行必要條件；不得在 console 中留下未處理錯誤。篩選與表單狀態需透過 DOM 可讀文字呈現。

## 9. HTML5 與無障礙／瀏覽器規格

- 每頁有完整 HTML5 文件結構、正確語言宣告、字元編碼、viewport、獨立且具描述性的頁面標題。
- 使用語意標籤：`header`、`nav`、`main`、`section`、`article`、`footer`；各頁僅一個主要 H1，標題層級依序安排。
- 共用外部 `style.css` 與 `script.js`；頁面不依賴 inline style 或 inline script。
- 所有相對路徑與錨點有效；外連需指向核實網址。
- 表單欄位具有可見標籤、適當型別及錯誤說明；互動元件使用原生按鈕與連結，不以不可聚焦的 `div` 代替。
- 圖片具備適當 alt，焦點清晰，鍵盤可操作，文字與背景對比可讀；不以顏色作唯一訊息。
- 以標準瀏覽器直接開啟及 GitHub Pages 靜態部署為目標；避免依賴伺服器路由、建置步驟或絕對根路徑。

## 10. 開發順序（Planning 完成後執行）

1. **確認內容與素材**：整理五位成員簡介、活動資料、推薦歌曲、外部連結及素材使用權；補齊聯絡方式。
2. **建立靜態骨架**：建立四個 HTML 頁面、共用 Navbar／Footer，確認相對導覽與頁面標題。
3. **完成首頁與成員頁**：依序完成首頁區塊、五位成員卡片與團體介紹。
4. **完成 SERVICES 頁**：先完成分類資料與 Gallery，再完成專輯與歌曲外連內容。
5. **完成 CONTACT 頁**：先確認純靜態回饋策略及收件地址，再實作資訊區和表單狀態；不冒稱已送達。
6. **建立共用視覺系統**：依色彩、字體、間距與元件規範完成 CSS，再依手機／平板／桌機調整。
7. **加入原生 JavaScript**：依需求實作手機導覽、篩選、可選圖片檢視與表單驗證，確保無相應元素時安全略過。
8. **內容與可用性檢查**：逐項確認資料真實性、圖片替代文字、焦點順序、外連與錯誤提示。
9. **部署前驗收**：直接本機開啟各頁，再以 GitHub Pages 預覽網址測試路徑、資源及功能；修正後重跑驗收。

## 11. 測試方式與驗收標準

### 11.1 功能與內容驗收

- [ ] 四個頁面 `index.html`、`team.html`、`services.html`、`contact.html` 均可直接開啟，標題、H1 與主要內容正確。
- [ ] 每頁 Navbar 的四個連結均前往正確頁面；品牌連結回首頁；當前頁 Active 樣式及 `aria-current` 正確。
- [ ] 四頁 Footer 均顯示 MOA ARCHIVE、Copyright © 2026、TXT Fan Archive、非官方聲明及有效（已核實）外部連結。
- [ ] 首頁具完整 Hero、About TXT、三張主題導覽卡及收藏理念區；所有 CTA 目的明確。
- [ ] 成員頁依指定順序呈現五位成員的中英文姓名、個人照與經核實的簡介，並包含團體介紹。
- [ ] SERVICES 頁有 ALL、TOUR、FANMEETING、SPECIAL 四種分類；逐一點擊後結果正確，ALL 可還原全部；無結果狀態清楚。
- [ ] SERVICES 頁顯示專輯封面、名稱、核實年份及有效平台入口；推薦歌曲列具歌曲名稱與有效外部聆聽連結。
- [ ] CONTACT 頁不含虛構聯絡資訊；輸入驗證、錯誤提示及完成狀態準確反映實際能力；未連後端時不顯示「已成功送出」的誤導訊息。

### 11.2 視覺、RWD 與可用性驗收

- [ ] 全站使用本計畫指定色彩、字體、字級層級、間距與卡片規格，頁間一致。
- [ ] 以手機（約 375–430 px）、平板（約 768–1023 px）、桌機（≥ 1024 px）檢視四頁；無非預期水平捲動、重疊或被裁切的必要文字。
- [ ] 手機漢堡選單能開關、以鍵盤操作、Escape 關閉，ARIA 狀態正確；所有主要觸控區足夠易點。
- [ ] 圖片全數載入、比例正常、焦點合宜、替代文字有意義；無 404 或錯誤素材對應。
- [ ] 鍵盤 Tab 順序合理；焦點可見；篩選、表單、外部連結不依賴 hover；錯誤提示可讀。
- [ ] 在支援瀏覽器中驗證正常與減少動態偏好；JavaScript 關閉時基本導覽及內容仍可讀。
- [ ] Console 無 JavaScript 執行錯誤；外部連結與瀏覽器返回／重新載入正常。

### 11.3 技術與部署驗收

- [ ] 僅使用 HTML5、CSS3、原生 JavaScript；不含 React、Vue、Vite、Next.js、Angular、Tailwind CSS 或其他前端框架。
- [ ] 不存在 `package.json`，不需 npm、建置工具或後端即可瀏覽靜態內容。
- [ ] 四頁共用外部 `style.css`、`script.js`，相對路徑可在子路徑型 GitHub Pages 專案網站中正常工作。
- [ ] 圖片、CSS、JavaScript 與頁面連結在本機及 GitHub Pages 預覽均有效。
- [ ] 完成內容來源／圖片使用權確認；網站明確標示非官方粉絲網站。
