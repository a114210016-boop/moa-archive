# 專案需求文件（PRD）
# TXT — MOA ARCHIVE
### A Visual Archive of TOMORROW X TOGETHER

---

## 1. 專案目標（Project Goal）

### 1.1 專案介紹

本專案以韓國男子團體 TOMORROW X TOGETHER（TXT）為主題，建立一個具有韓系高級感、現代感與視覺敘事風格的多頁式粉絲形象網站，名稱為「MOA ARCHIVE」。

網站以視覺收藏與資訊展示為主要概念，將 TXT 的團體形象、五位成員、演唱會紀錄及音樂作品整合於同一個網站，打造具有收藏感與沉浸式瀏覽體驗的粉絲專屬數位空間。

### 1.2 專案核心目標

- 建立完整的 TXT 粉絲形象網站。
- 透過高質感圖片與排版呈現 TXT 的團體特色。
- 提供清楚的四頁式網站導覽架構。
- 以演唱會照片與音樂作品建立視覺收藏體驗。
- 提升使用者瀏覽網站時的互動性與便利性。

### 1.3 網站主要功能

1. 首頁：介紹 TXT 與網站核心概念。
2. 成員介紹：展示五位成員的個人資訊與形象。
3. 演唱會收藏：整理演唱會、巡演及粉絲見面會照片。
4. 音樂推薦：展示 TXT 專輯及推薦歌曲。

### 1.4 網站定位

- 網站類型：K-pop 粉絲形象網站。
- 網站名稱：MOA ARCHIVE。
- 主題對象：TOMORROW X TOGETHER（TXT）。
- 網站語言：繁體中文為主，搭配英文標題。
- 網站性質：非官方粉絲網站，僅供學習及作品展示使用。

---

## 2. 目標受眾（Target Audience）

### 2.1 主要受眾

- TXT 粉絲（MOA）。
- 年齡約 15～30 歲的 K-pop 音樂愛好者。
- 喜歡韓國偶像文化、演唱會及音樂收藏的使用者。
- 對韓系視覺設計及粉絲網站有興趣的使用者。

### 2.2 次要受眾

- 對 TXT 有初步認識，但尚未深入了解的觀眾。
- 喜歡韓國流行音樂及偶像團體的使用者。
- 對演唱會攝影、專輯設計及視覺美學有興趣的人。

### 2.3 使用者需求

1. 快速認識 TXT 的團體及五位成員。
2. 瀏覽 TXT 的演唱會照片及相關紀錄。
3. 查找不同時期的音樂作品。
4. 透過清楚的導覽快速切換不同內容。
5. 在電腦與手機上都能獲得良好的瀏覽體驗。

---

## 3. 視覺風格與調性（Vibe & Style）

### 3.1 整體設計風格

採用韓系高級感（Korean Luxury Aesthetic）、極簡現代風格（Modern Minimalism）與音樂雜誌編輯風格（Editorial Design）。

設計重點：
- 簡潔且有層次的版面。
- 大型主視覺圖片。
- 充足留白，避免畫面過度擁擠。
- 精緻的字體及文字排版。
- 使用圖片作為主要視覺焦點。
- 搭配細緻的線條、邊框與淡色背景。

### 3.2 色彩計畫（Color Palette）

全站統一使用以下 HEX 色碼：

- 背景主色（Background）：#F5F7FC，柔和霧白色。
- 主要色（Primary）：#DCE6F5，淡霧藍。
- 輔助色（Secondary）：#AABBD5，灰藍色。
- 強調色（Accent）：#7188B5，低飽和深藍。
- 主要文字（Text）：#202638，深灰藍。
- 次要文字（Muted Text）：#778195，柔和灰色。
- 卡片背景（Card Background）：#FFFFFF，純白色。
- 邊框顏色（Border）：#E3E8F0，淺灰藍。

### 3.3 字體規範（Typography）

- 英文大標題：Playfair Display。
- 英文內文及介面：Montserrat。
- 中文標題及內文：Noto Sans TC。
- 字體設計以簡潔、清晰、具有時尚感為原則。

### 3.4 圖片與視覺素材

- 使用 TXT 團體形象照片作為首頁主視覺。
- 使用五位成員的個人照片作為成員介紹素材。
- 使用演唱會及舞台照片作為演唱會收藏素材。
- 使用 TXT 專輯封面作為音樂推薦素材。
- 所有圖片應保持適當解析度與一致的視覺品質。
- 圖片應使用適當的 object-fit: cover，避免比例失真。

### 3.5 互動與動態效果

- Navbar 滑鼠移入時產生顏色變化。
- 目前所在頁面的導覽項目顯示 Active 狀態。
- 卡片 Hover 時產生輕微放大或陰影效果。
- 按鈕加入平滑的過渡動畫。
- 圖片可搭配淡入效果。
- 頁面切換及互動效果以自然、流暢為原則。

---

## 4. 網站地圖與多頁規格（Site Map & Page Architecture）

### 4.1 全站架構

本網站由四個獨立 HTML 頁面組成：

1. index.html — 首頁
2. members.html — 成員介紹
3. concerts.html — 演唱會收藏
4. music.html — 音樂推薦

全站使用統一 Navbar 與 Footer，並透過相對路徑連結不同頁面。

### 4.2 全站共用區塊

**Navbar（頂部導覽列）**

- 左側顯示網站 Logo：「MOA ARCHIVE」。
- 右側包含四個導覽連結：
  - HOME
  - MEMBERS
  - CONCERTS
  - MUSIC
- 當前頁面需具有明確的 Active 狀態。
- 手機版需支援漢堡選單。

**Footer（頁尾）**

- 顯示 MOA ARCHIVE。
- 顯示 Copyright © 2026。
- 標示 TXT Fan Archive。
- 可加入 Instagram 或官方網站的外部連結。

### 4.3 第一頁：首頁（index.html）

**A. Hero 主視覺區**

- 使用 TXT 團體形象照片作為大型背景或主視覺圖片。
- 主標題：MOA ARCHIVE。
- 副標題：A Visual Archive of TXT。
- 加入 Explore 按鈕，引導使用者瀏覽網站。

**B. 品牌介紹區（About TXT）**

- 簡介 TOMORROW X TOGETHER。
- 說明 MOA ARCHIVE 的網站概念。
- 使用簡短文字搭配圖片呈現。

**C. 三大主題導覽卡片（Discover TXT）**

建立三張主要導覽卡片：

1. MEMBERS：前往成員介紹頁。
2. CONCERTS：前往演唱會收藏頁。
3. MUSIC：前往音樂推薦頁。

每張卡片包含圖片、標題、簡短介紹及連結按鈕。

### 4.4 第二頁：成員介紹（members.html）

**A. Hero 主視覺區**

- 標題：OUR MEMBERS。
- 副標題：Meet TOMORROW X TOGETHER。

**B. 五位成員介紹卡片（Members Grid）**

依照以下順序呈現：

1. SOOBIN（崔秀彬）
2. YEONJUN（崔然竣）
3. BEOMGYU（崔杋圭）
4. TAEHYUN（姜太顯）
5. HUENINGKAI（休寧凱）

每位成員卡片包含：
- 個人照片。
- 英文姓名。
- 中文姓名。
- 簡短個人介紹。

桌面版採五欄排列，平板與手機版依螢幕寬度調整欄數。

**C. About TXT 團體介紹**

- 介紹 TXT 的團體背景。
- 說明團體音樂及整體特色。
- 使用文字與圖片組合呈現。

### 4.5 第三頁：演唱會收藏（concerts.html）

**A. Hero 主視覺區**

- 標題：CONCERT ARCHIVE。
- 副標題：TXT Live & Stage Collection。
- 使用演唱會舞台照片作為視覺素材。

**B. 演唱會分類篩選（Category Filter）**

建立四個分類按鈕：

- ALL
- TOUR
- FANMEETING
- SPECIAL

使用者點擊分類後，透過 JavaScript 篩選對應的演唱會卡片。

**C. 演唱會照片 Gallery**

- 使用網格排列展示演唱會照片。
- 每張照片搭配活動名稱及簡短介紹。
- 照片採一致比例及圓角設計。
- 點擊照片可進行放大瀏覽或開啟圖片展示。

**D. 演唱會資訊**

每張卡片可包含：
- 演唱會名稱。
- 演出年份。
- 活動類型。
- 照片及簡短說明。

### 4.6 第四頁：音樂推薦（music.html）

**A. Hero 主視覺區**

- 標題：MUSIC。
- 副標題：Albums & Recommended Tracks。
- 搭配音樂相關視覺元素。

**B. 專輯展示區（Albums）**

- 以卡片形式展示 TXT 專輯。
- 每張卡片包含專輯封面。
- 顯示專輯名稱及發行年份。
- 點擊卡片可前往相關音樂資訊或官方平台。

**C. 精選歌曲推薦（Recommended Tracks）**

建立歌曲清單，包含：
- 歌曲編號。
- 歌曲名稱。
- 播放連結。
- 歌曲相關資訊。

可使用 Spotify 或 YouTube 官方連結作為外部播放入口。

**D. 音樂互動區**

- 使用簡潔的音樂播放清單式排版。
- Hover 時顯示互動效果。
- 外部音樂連結需能正常開啟。

---

## 5. 技術規格與架構護欄（Technical Requirements & Guardrails）

### 5.1 網站技術架構

本專案採用純靜態多頁式網站（Multi-Page Static Website）。

使用技術：
- HTML5：建立網站結構。
- CSS3：負責全站樣式與響應式排版。
- Vanilla JavaScript：負責互動功能。
- Google Fonts：載入指定字體。

### 5.2 專案檔案結構

專案根目錄需建立以下檔案：

MOA-ARCHIVE/
│
├── index.html
├── members.html
├── concerts.html
├── music.html
├── style.css
├── script.js
│
└── img/
    ├── hero.jpg
    ├── members/
    │   ├── soobin.jpg
    │   ├── yeonjun.jpg
    │   ├── beomgyu.jpg
    │   ├── taehyun.jpg
    │   └── hueningkai.jpg
    │
    ├── concerts/
    │   ├── concert-01.jpg
    │   ├── concert-02.jpg
    │   └── concert-03.jpg
    │
    └── albums/
        ├── album-01.jpg
        ├── album-02.jpg
        └── album-03.jpg

### 5.3 HTML 技術規範

- 使用 HTML5 語意化標籤。
- 每個頁面均需具有完整的 HTML 文件結構。
- 使用 header、nav、main、section、article、footer 等語意標籤。
- 四個頁面均需設定不同的 Title。
- 所有頁面共用同一份外部 CSS。
- 所有頁面共用同一份外部 JavaScript。
- 頁面之間使用正確的相對路徑連結。

### 5.4 CSS 技術規範

- 使用獨立的 style.css。
- 使用 :root 定義全站色彩及字體變數。
- 使用 Flexbox 與 CSS Grid 建立版面。
- 使用 CSS Transition 製作 Hover 動態效果。
- 使用 Media Queries 製作響應式設計。
- 保持四個頁面的視覺風格一致。
- 避免重複撰寫相同的 CSS。

### 5.5 JavaScript 技術規範

- 使用獨立的 script.js。
- 採用原生 Vanilla JavaScript。
- 使用 DOM API 處理互動功能。
- 實作 Navbar Active 狀態。
- 實作手機版漢堡選單。
- 實作演唱會分類篩選。
- 實作必要的圖片瀏覽互動。
- 確保不同頁面載入共用 JavaScript 時不會發生錯誤。

### 5.6 響應式網頁設計（RWD）

- 桌面版：寬螢幕多欄式排列。
- 平板版：適當調整卡片欄數及間距。
- 手機版：改為單欄或適合手機的網格配置。
- Navbar 在手機版改為漢堡選單。
- 圖片須保持適當比例，不可超出螢幕。
- 主要內容不得產生不必要的水平捲動。

### 5.7 技術紅線（Negative Constraints）

本專案嚴格限制使用以下技術：

- 禁止使用 Vue。
- 禁止使用 React。
- 禁止使用 Next.js。
- 禁止使用 Angular。
- 禁止使用 Vite。
- 禁止使用 Tailwind CSS。
- 禁止使用任何需要 npm 編譯的前端框架。
- 禁止建立 package.json。
- 禁止使用需要建置流程才能運作的架構。

所有網頁必須能直接透過標準瀏覽器開啟，並能部署至 GitHub Pages。

### 5.8 網站完成標準（Acceptance Criteria）

網站完成後必須符合：

1. 四個獨立 HTML 頁面均可正常開啟。
2. 四個頁面的 Navbar 均能正確導覽。
3. 當前頁面具有 Active 狀態。
4. 全站色彩及字體風格一致。
5. 五位 TXT 成員資料完整呈現。
6. 演唱會分類篩選功能正常。
7. 音樂專輯與歌曲推薦區正常呈現。
8. 所有圖片均能正常載入。
9. 手機、平板及桌面版均能正常瀏覽。
10. CSS 與 JavaScript 均由外部檔案載入。
11. 不使用任何被禁止的前端框架。
12. 網站可正常部署至 GitHub Pages。

---

## 專案結語

MOA ARCHIVE 希望透過精緻的視覺設計與清楚的資訊架構，將 TXT 的團體形象、成員、演唱會及音樂作品整合成一個具有收藏價值的數位空間。

本網站不僅是一個粉絲資訊展示平台，也是一個結合視覺美學、互動設計及多頁式網頁技術的完整網頁設計作品。

