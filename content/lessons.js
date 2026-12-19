/*
 * 課程內容（只放文字資料，不放畫面邏輯）
 * 取材自 firstcontributions/first-contributions（MIT 授權），以繁體中文白話改寫。
 *
 * 每一課的格式：
 *   id      網址用的代號
 *   part    所屬單元（對應 PARTS 的 id）
 *   title   標題
 *   time    預估閱讀分鐘
 *   summary 一句話重點
 *   body    內文（HTML）
 *   quiz    小測驗 [{ q, options, answer(第幾個，從 0 開始), explain }]
 */

window.PARTS = [
  { id: "basics", no: "01", title: "基礎觀念", desc: "先搞懂開源、Git、GitHub 各是什麼" },
  { id: "first", no: "02", title: "第一次貢獻", desc: "跟著六個步驟，送出人生第一個 Pull Request" },
  { id: "tools", no: "03", title: "不用指令也行", desc: "用圖形介面工具完成同樣的流程" },
  { id: "daily", no: "04", title: "日常情境", desc: "改錯、撤銷、暫存、同步等常見狀況" },
  { id: "advanced", no: "05", title: "進階技巧", desc: "合併衝突、rebase、squash、分支策略" },
  { id: "beyond", no: "06", title: "程式以外", desc: "不寫程式也能參與開源" },
];

window.LESSONS = [
  /* ───────────────── 01 基礎觀念 ───────────────── */
  {
    id: "welcome",
    part: "basics",
    title: "歡迎：這個網站怎麼用",
    time: 3,
    summary: "這是一份給初學者的 Git 與開源入門課，照順序讀、做完小測驗就打勾。",
    body: `
<p>萬事起頭難，第一次和陌生人一起改東西更讓人緊張。好消息是：這份課程的練習場是一個<strong>專門給新手練習的儲存庫</strong>，你怎麼弄都不會弄壞別人的東西。</p>

<h3>課程地圖</h3>
<div class="flow">
  <div class="flow-step"><b>01</b>基礎觀念</div>
  <div class="flow-step"><b>02</b>第一次貢獻</div>
  <div class="flow-step"><b>03</b>圖形工具</div>
  <div class="flow-step"><b>04</b>日常情境</div>
  <div class="flow-step"><b>05</b>進階技巧</div>
  <div class="flow-step"><b>06</b>程式以外</div>
</div>

<h3>建議的讀法</h3>
<ol>
  <li><strong>第 01、02 單元照順序讀</strong>：這是主線，讀完你就會完整走過一次「貢獻開源」的流程。</li>
  <li><strong>第 03 單元挑你要用的工具看</strong>：不喜歡打指令的人，可以改用 GitHub Desktop 或 VS Code。</li>
  <li><strong>第 04、05 單元當工具書</strong>：遇到問題再回來查，例如「commit 訊息打錯了怎麼辦」。</li>
</ol>

<div class="tip"><b>小提醒</b>每一課最下面都有小測驗，答對後可以按「標記為已完成」。進度會存在你這台電腦的瀏覽器裡，下次打開還在。</div>

<h3>右上角的小工具</h3>
<ul>
  <li>🔍 <strong>搜尋</strong>：輸入關鍵字（例如「衝突」「stash」）快速找到課程。</li>
  <li>🌙 <strong>深色模式</strong>：晚上讀比較不刺眼。</li>
  <li>📋 <strong>指令速查</strong>、📖 <strong>名詞表</strong>：在左側選單最下面。</li>
</ul>
`,
    quiz: [
      {
        q: "如果你是第一次接觸 Git，建議從哪裡開始？",
        options: ["直接看「進階技巧」", "依序讀第 01、02 單元", "先看「程式以外」"],
        answer: 1,
        explain: "第 01、02 單元是主線，讀完就能完整走過一次貢獻流程。",
      },
    ],
  },
  {
    id: "what-is-open-source",
    part: "basics",
    title: "開源是什麼？",
    time: 4,
    summary: "開源 = 原始碼公開，任何人都能看、能用、能提出修改建議。",
    body: `
<p><strong>開源（Open Source）</strong>指的是軟體的「原始碼」公開在網路上，任何人都可以閱讀、使用，並且提出修改。</p>

<h3>用食譜來比喻</h3>
<p>想像一本放在社區圖書館的<strong>公開食譜</strong>：</p>
<ul>
  <li>任何人都可以翻閱、照著做菜（<em>使用</em>）。</li>
  <li>你發現某道菜鹽放太多，可以寫張便條建議「鹽改成 1 小匙」（<em>提出修改</em>）。</li>
  <li>食譜的管理員看了覺得有道理，就把你的建議抄進正本（<em>合併</em>）。</li>
</ul>
<p>開源專案就是這樣運作的，只是「便條」換成了 GitHub 上的 <strong>Pull Request</strong>。</p>

<h3>為什麼要參與開源？</h3>
<ul>
  <li><strong>學習</strong>：看真實世界的程式碼和協作方式。</li>
  <li><strong>累積作品</strong>：你的貢獻紀錄是公開的，等於線上履歷。</li>
  <li><strong>回饋</strong>：你每天用的很多工具都是開源的。</li>
</ul>

<div class="note"><b>不會寫程式也能參與</b>修正錯字、翻譯文件、回報問題都是貢獻。第 06 單元會詳細介紹。</div>
`,
    quiz: [
      {
        q: "下列哪一個最接近「開源」的意思？",
        options: ["軟體免費下載但看不到原始碼", "原始碼公開，大家都能看、能提出修改", "只有公司員工可以修改"],
        answer: 1,
        explain: "開源的重點是原始碼公開，任何人都能閱讀與提出修改。",
      },
    ],
  },
  {
    id: "git-and-github",
    part: "basics",
    title: "Git 和 GitHub 有什麼不同？",
    time: 6,
    summary: "Git 是電腦上的「存檔點」工具；GitHub 是放這些存檔的網站。",
    body: `
<p>很多人以為 Git 和 GitHub 是同一個東西，其實它們分工不同：</p>
<table>
  <tr><th></th><th>Git</th><th>GitHub</th></tr>
  <tr><td>是什麼</td><td>安裝在電腦上的程式</td><td>一個網站</td></tr>
  <tr><td>做什麼</td><td>記錄檔案的每一次修改</td><td>把 Git 紀錄放上網，方便多人協作</td></tr>
  <tr><td>比喻</td><td>遊戲的「存檔點」功能</td><td>雲端存檔＋玩家論壇</td></tr>
</table>

<h3>用「玩遊戲存檔」來理解 Git</h3>
<p>玩遊戲時，打王之前你會先存檔，打輸了就讀檔重來。Git 做的事情一模一樣：</p>
<ul>
  <li>每次你覺得「這個進度不錯」，就建立一個<strong>存檔點（commit）</strong>。</li>
  <li>改壞了，可以回到任何一個以前的存檔點。</li>
  <li>想試試新玩法又怕弄壞主線？開一個<strong>平行世界（branch，分支）</strong>去試。</li>
</ul>

<h3>你會常聽到的幾個詞</h3>
<dl>
  <dt>儲存庫（repository，簡稱 repo）</dt><dd>一個專案資料夾，加上它所有的修改歷史。</dd>
  <dt>提交（commit）</dt><dd>一個存檔點，記錄「誰、何時、改了什麼、為什麼」。</dd>
  <dt>分支（branch）</dt><dd>一條獨立的修改路線，不會影響其他路線。</dd>
  <dt>遠端（remote）</dt><dd>放在網路上（例如 GitHub）的那份儲存庫。</dd>
</dl>
`,
    quiz: [
      {
        q: "哪一句話是正確的？",
        options: ["Git 是網站，GitHub 是程式", "Git 是記錄修改的程式，GitHub 是放 Git 儲存庫的網站", "兩者是同一個東西"],
        answer: 1,
        explain: "Git 裝在你的電腦上負責記錄修改；GitHub 是讓大家分享與協作的網站。",
      },
      {
        q: "「commit」最像遊戲裡的什麼？",
        options: ["存檔點", "道具", "登出"],
        answer: 0,
        explain: "commit 就是一個可以隨時回去的存檔點。",
      },
    ],
  },
  {
    id: "install-git",
    part: "basics",
    title: "安裝 Git",
    time: 5,
    summary: "Windows 裝 Git for Windows；Mac 用 Xcode 工具或 Homebrew；Linux 用套件管理器。",
    body: `
<p>開始之前，你的電腦需要先安裝 Git。打開終端機（Windows 可以用 PowerShell）輸入下面指令，看看是否已經裝好：</p>
<pre><code>git --version</code></pre>
<p>如果出現類似 <code>git version 2.47.0</code> 的文字，代表已經安裝，可以直接跳到下一課。</p>

<h3>Windows</h3>
<ol>
  <li>到 <a href="https://git-scm.com/download/win" target="_blank" rel="noopener">git-scm.com</a> 下載安裝程式。</li>
  <li>安裝過程大部分選項按「Next」用預設值即可。</li>
  <li>裝好後重新打開 PowerShell，再輸入 <code>git --version</code> 確認。</li>
</ol>
<p>也可以用 Windows 內建的 winget：</p>
<pre><code>winget install --id Git.Git -e</code></pre>

<h3>macOS</h3>
<pre><code>xcode-select --install</code></pre>
<p>或已經有 Homebrew 的話：</p>
<pre><code>brew install git</code></pre>

<h3>Linux</h3>
<p>Ubuntu / Debian：</p>
<pre><code>sudo apt update
sudo apt install git</code></pre>
<p>Arch Linux：</p>
<pre><code>sudo pacman -S git</code></pre>

<div class="tip"><b>還需要一個 GitHub 帳號</b>到 <a href="https://github.com/signup" target="_blank" rel="noopener">github.com</a> 免費註冊。</div>
`,
    quiz: [
      {
        q: "要確認電腦有沒有裝好 Git，可以輸入哪個指令？",
        options: ["git start", "git --version", "github check"],
        answer: 1,
        explain: "git --version 會顯示目前安裝的 Git 版本。",
      },
    ],
  },
  {
    id: "configure-git",
    part: "basics",
    title: "設定你的名字與 Email",
    time: 5,
    summary: "每個 commit 都會記錄作者，所以先用 git config 告訴 Git 你是誰。",
    body: `
<p>每一個存檔點（commit）都會寫上「作者是誰」。所以第一次使用 Git，要先設定名字和 Email。</p>

<pre><code>git config --global user.name "你的名字"
git config --global user.email "你的 GitHub Email"</code></pre>

<div class="tip"><b>Email 用哪一個？</b>建議用和 GitHub 帳號相同的 Email，GitHub 才能把 commit 連到你的帳號、顯示你的頭像。不想公開 Email 的話，可以在 GitHub 的 Settings → Emails 找到一組 <code>xxx@users.noreply.github.com</code> 的隱私信箱來用。</div>

<h3>--global 是什麼意思？</h3>
<p>設定有三個層級，範圍由大到小：</p>
<table>
  <tr><th>層級</th><th>參數</th><th>影響範圍</th></tr>
  <tr><td>系統</td><td><code>--system</code></td><td>這台電腦的所有使用者</td></tr>
  <tr><td>使用者</td><td><code>--global</code></td><td>你這個帳號的所有專案（最常用）</td></tr>
  <tr><td>專案</td><td><code>--local</code></td><td>只有目前這個專案</td></tr>
</table>
<p>範圍越小的設定優先。例如公司專案想用公司 Email，就在那個專案資料夾裡執行：</p>
<pre><code>git config --local user.email "me@company.com"</code></pre>

<h3>查看目前的設定</h3>
<pre><code>git config --list</code></pre>

<h3>順手設定：預設編輯器</h3>
<p>有些指令會打開編輯器讓你輸入文字。如果你用 VS Code，可以這樣設定：</p>
<pre><code>git config --global core.editor "code --wait"</code></pre>
`,
    quiz: [
      {
        q: "想讓「所有專案」都使用同一組名字，要加哪個參數？",
        options: ["--local", "--global", "--all"],
        answer: 1,
        explain: "--global 會套用到你這個使用者帳號的所有專案。",
      },
      {
        q: "同時有 --global 和 --local 的 Email 設定時，哪一個會被使用？",
        options: ["--global", "--local", "兩個都會用"],
        answer: 1,
        explain: "範圍越小越優先，所以專案層級（--local）的設定會蓋過全域設定。",
      },
    ],
  },

  /* ───────────────── 02 第一次貢獻 ───────────────── */
  {
    id: "first-overview",
    part: "first",
    title: "全貌：貢獻開源的六個步驟",
    time: 4,
    summary: "Fork → Clone → Branch → Commit → Push → Pull Request。",
    body: `
<p>接下來我們要做一件真實的事：<strong>把你的名字加進 first-contributions 專案的貢獻者名單</strong>（<code>Contributors.md</code> 這個檔案）。</p>
<p>整個過程只有六步，先看全貌：</p>

<div class="flow vertical">
  <div class="flow-step"><b>1. Fork 分叉</b>在 GitHub 上把別人的專案「複印」一份到你的帳號</div>
  <div class="flow-step"><b>2. Clone 複製</b>把你帳號下那份下載到自己的電腦</div>
  <div class="flow-step"><b>3. Branch 開分支</b>開一條新路線來做修改</div>
  <div class="flow-step"><b>4. Commit 提交</b>改好檔案，建立存檔點</div>
  <div class="flow-step"><b>5. Push 推送</b>把存檔點上傳回你的 GitHub</div>
  <div class="flow-step"><b>6. Pull Request</b>請原專案的管理員把你的修改收進去</div>
</div>

<h3>為什麼不能直接改原專案？</h3>
<p>因為你沒有權限！想像那本社區食譜：你不能直接在正本上塗改，只能<strong>先影印一份（Fork）</strong>，在影本上修改，再<strong>附上便條請管理員參考（Pull Request）</strong>。</p>

<div class="diagram">
  <div class="box">原專案<br><small>firstcontributions/<br>first-contributions</small></div>
  <div class="arrow">Fork →<br><small>← Pull Request</small></div>
  <div class="box">你的副本<br><small>你的帳號/<br>first-contributions</small></div>
  <div class="arrow">Clone ↓<br><small>↑ Push</small></div>
  <div class="box">你的電腦<br><small>本機資料夾</small></div>
</div>

<div class="tip"><b>這個流程不只用在練習</b>幾乎所有 GitHub 上的開源專案都是用這套「fork → clone → 修改 → pull request」流程，學會一次就通用。</div>
`,
    quiz: [
      {
        q: "下列哪個順序是正確的？",
        options: ["Clone → Fork → Push", "Fork → Clone → Branch → Commit → Push → Pull Request", "Commit → Fork → Pull Request → Clone"],
        answer: 1,
        explain: "先在 GitHub 分叉，再下載到電腦，開分支修改、提交、推送，最後發 Pull Request。",
      },
    ],
  },
  {
    id: "fork",
    part: "first",
    title: "步驟 1：Fork 分叉儲存庫",
    time: 3,
    summary: "按下 GitHub 右上角的 Fork，把專案複製一份到你的帳號。",
    body: `
<ol class="steps">
  <li>登入 GitHub，打開 <a href="https://github.com/firstcontributions/first-contributions" target="_blank" rel="noopener">firstcontributions/first-contributions</a>。</li>
  <li>點右上角的 <span class="kbd">Fork</span> 按鈕。</li>
  <li>下一個畫面直接按 <span class="kbd">Create fork</span>。</li>
</ol>
<figure><img src="https://firstcontributions.github.io/assets/Readme/fork.png" alt="GitHub 上的 Fork 按鈕位置" loading="lazy"><figcaption>右上角的 Fork 按鈕</figcaption></figure>

<p>完成後，網址會變成 <code>github.com/你的帳號/first-contributions</code>。這就是<strong>屬於你的副本</strong>，你對它有完整的修改權限。</p>

<div class="note"><b>Fork 和 Clone 的差別</b>Fork 是在「GitHub 網站上」複製一份到你的帳號；Clone 是把網站上的儲存庫「下載到你的電腦」。下一課就會做 Clone。</div>
`,
    quiz: [
      {
        q: "Fork 完成後，副本會出現在哪裡？",
        options: ["你的電腦桌面", "你的 GitHub 帳號底下", "原作者的帳號底下"],
        answer: 1,
        explain: "Fork 是在 GitHub 網站上複製一份到你的帳號，還沒有下載到電腦。",
      },
    ],
  },
  {
    id: "clone",
    part: "first",
    title: "步驟 2：Clone 複製到電腦",
    time: 5,
    summary: "用 git clone 加上你副本的網址，把專案下載到電腦。",
    body: `
<ol class="steps">
  <li>在<strong>你自己的副本</strong>頁面（網址有你的帳號名稱），點綠色的 <span class="kbd">Code</span> 按鈕。</li>
  <li>選 <strong>HTTPS</strong> 分頁，按旁邊的複製圖示，把網址複製起來。</li>
  <li>打開終端機，切換到你想放專案的資料夾，輸入：</li>
</ol>
<figure><img src="https://firstcontributions.github.io/assets/Readme/clone.png" alt="GitHub 綠色 Code 按鈕" loading="lazy"><figcaption>綠色 Code 按鈕裡有儲存庫網址</figcaption></figure>

<pre><code>git clone https://github.com/你的帳號/first-contributions.git</code></pre>

<p>Git 會建立一個叫 <code>first-contributions</code> 的資料夾，裡面就是整個專案和它的歷史紀錄。</p>

<div class="warn"><b>常見錯誤：複製到原專案的網址</b>請確認網址裡是<strong>你的帳號</strong>，不是 <code>firstcontributions</code>。否則之後 push 時會因為沒有權限而失敗。</div>

<h3>HTTPS 還是 SSH？</h3>
<p>新手建議用 HTTPS，第一次 push 時會跳出 GitHub 的登入視窗，照指示登入即可。SSH 需要先產生金鑰，設定比較多步驟，等熟悉之後再改也不遲。</p>
`,
    quiz: [
      {
        q: "git clone 後面要接哪個網址？",
        options: ["原專案 firstcontributions 的網址", "你 Fork 之後、自己帳號下的網址", "GitHub 首頁網址"],
        answer: 1,
        explain: "要 clone 你自己的副本，之後才有權限 push。",
      },
    ],
  },
  {
    id: "branch",
    part: "first",
    title: "步驟 3：建立新分支",
    time: 5,
    summary: "用 git switch -c 分支名稱，開一條新路線來修改。",
    body: `
<p>先進入剛剛下載的資料夾：</p>
<pre><code>cd first-contributions</code></pre>

<p>再建立並切換到一個新分支：</p>
<pre><code>git switch -c add-你的名字</code></pre>
<p>例如：</p>
<pre><code>git switch -c add-xiaoming</code></pre>

<h3>為什麼要開分支？</h3>
<p>想像你在寫報告。主線（<code>main</code>）是已經交出去的版本。你想試著改寫第三段，又怕改壞，所以另存一份「報告-改寫版」。改得好就合併回去，改不好就丟掉，主線完全不受影響。</p>

<div class="diagram-git">
<pre class="ascii">main      ●───●───●
                   \\
add-xiaoming        ●  ← 你的修改在這裡</pre>
</div>

<p>分支名稱不一定要有 <code>add</code>，但取一個能看出目的的名字是好習慣。</p>

<details>
<summary>出現「'switch' is not a git command」錯誤？</summary>
<p>代表你的 Git 版本比較舊（2.23 之前）。改用舊的寫法，效果相同：</p>
<pre><code>git checkout -b add-你的名字</code></pre>
<p>或者更新 Git 到最新版。</p>
</details>
`,
    quiz: [
      {
        q: "git switch -c add-amy 這個指令做了什麼？",
        options: ["刪除 add-amy 分支", "建立 add-amy 分支並切換過去", "把 add-amy 合併到 main"],
        answer: 1,
        explain: "-c 是 create（建立）的意思，建立後會自動切換到新分支。",
      },
    ],
  },
  {
    id: "commit",
    part: "first",
    title: "步驟 4：修改檔案並 Commit",
    time: 7,
    summary: "改檔 → git status 看狀態 → git add 放進暫存區 → git commit 建立存檔點。",
    body: `
<p>用任何文字編輯器（記事本、VS Code 都可以）打開 <code>Contributors.md</code>，在<strong>檔案中間任意位置</strong>加上你的名字，然後存檔。</p>
<div class="tip"><b>為什麼不要加在開頭或結尾？</b>因為每天有很多人同時在改這個檔案。大家都擠在最後一行，就很容易「撞車」（合併衝突）。</div>

<h3>Commit 的三個小步驟</h3>
<div class="flow">
  <div class="flow-step"><b>修改</b>工作目錄<br><small>你正在改的檔案</small></div>
  <div class="flow-step"><b>git add</b>暫存區<br><small>準備要存檔的東西</small></div>
  <div class="flow-step"><b>git commit</b>儲存庫<br><small>正式的存檔點</small></div>
</div>
<p>為什麼中間要多一個「暫存區」？就像寄包裹：你先把要寄的東西<strong>放進紙箱（add）</strong>，確認都放好了，再<strong>封箱貼單寄出（commit）</strong>。這樣你可以只挑部分檔案存檔。</p>

<h3>實際操作</h3>
<p>1. 看看哪些檔案被改過：</p>
<pre><code>git status</code></pre>
<figure><img src="https://firstcontributions.github.io/assets/Readme/git-status.png" alt="git status 顯示 Contributors.md 已修改" loading="lazy"><figcaption>紅字代表「已修改但還沒放進暫存區」</figcaption></figure>

<p>2. 把檔案放進暫存區：</p>
<pre><code>git add Contributors.md</code></pre>

<p>3. 建立存檔點，<code>-m</code> 後面是這次修改的說明：</p>
<pre><code>git commit -m "Add xiaoming to Contributors list"</code></pre>

<h3>好的 commit 訊息怎麼寫？</h3>
<ul>
  <li>用一句話說明「做了什麼」，例如 <code>Fix typo in README</code>。</li>
  <li>開頭用動詞（Add、Fix、Update、Remove）。</li>
  <li>避免 <code>update</code>、<code>修改</code> 這種看不出內容的訊息。</li>
</ul>
`,
    quiz: [
      {
        q: "git add 的作用是什麼？",
        options: ["把修改上傳到 GitHub", "把修改放進暫存區，準備 commit", "新增一個分支"],
        answer: 1,
        explain: "git add 就像把東西放進紙箱，還沒寄出；git commit 才是封箱寄出。",
      },
      {
        q: "在 Contributors.md 加名字時，為什麼建議加在中間？",
        options: ["比較好看", "減少和別人的修改撞在同一行，避免衝突", "規定只能加在中間"],
        answer: 1,
        explain: "大家都加在結尾，就容易修改到同一行而產生合併衝突。",
      },
    ],
  },
  {
    id: "push",
    part: "first",
    title: "步驟 5：Push 推送到 GitHub",
    time: 5,
    summary: "用 git push -u origin 分支名稱，把存檔點上傳到你的 GitHub 副本。",
    body: `
<p>目前存檔點還只在你的電腦裡。用 push 把它上傳到 GitHub：</p>
<pre><code>git push -u origin add-xiaoming</code></pre>

<dl>
  <dt>origin</dt><dd>遠端儲存庫的「暱稱」。clone 的時候 Git 會自動把來源（也就是你的副本）取名為 origin。</dd>
  <dt>-u</dt><dd>記住這個分支對應到遠端的哪裡。之後同一個分支只要打 <code>git push</code> 就好。</dd>
</dl>

<details>
<summary>出現 Authentication failed（驗證失敗）？</summary>
<p>GitHub 從 2021 年起<strong>不接受用帳號密碼</strong> push。解決方式擇一：</p>
<ul>
  <li><strong>最簡單</strong>：Windows 版 Git 內建 Git Credential Manager，push 時會跳出瀏覽器讓你登入 GitHub，按授權即可。</li>
  <li><strong>用 GitHub CLI 登入</strong>：安裝 <code>gh</code> 後執行 <code>gh auth login</code>，照指示操作。</li>
  <li><strong>改用 SSH</strong>：依照 GitHub 官方教學產生 SSH 金鑰並加到帳號，再把遠端網址改成 SSH 格式：
<pre><code>git remote set-url origin git@github.com:你的帳號/first-contributions.git</code></pre></li>
</ul>
<p>可以用 <code>git remote -v</code> 檢查目前的遠端網址。</p>
</details>

<details>
<summary>出現 Permission denied（沒有權限）？</summary>
<p>多半是 clone 到了<strong>原專案</strong>而不是你的副本。用 <code>git remote -v</code> 檢查，如果網址不是你的帳號，用下面指令改正：</p>
<pre><code>git remote set-url origin https://github.com/你的帳號/first-contributions.git</code></pre>
</details>
`,
    quiz: [
      {
        q: "指令 git push -u origin add-amy 中，origin 指的是什麼？",
        options: ["原作者的名字", "遠端儲存庫的暱稱（預設是你 clone 的來源）", "main 分支"],
        answer: 1,
        explain: "origin 是 Git 幫遠端儲存庫取的預設暱稱。",
      },
      {
        q: "push 時要求輸入密碼，輸入 GitHub 密碼後失敗，原因是？",
        options: ["密碼打錯", "GitHub 已不接受用帳號密碼 push", "網路斷線"],
        answer: 1,
        explain: "要改用瀏覽器登入、gh auth login、Personal Access Token 或 SSH。",
      },
    ],
  },
  {
    id: "pull-request",
    part: "first",
    title: "步驟 6：發出 Pull Request",
    time: 4,
    summary: "在 GitHub 按 Compare & pull request → Create pull request，等維護者審核合併。",
    body: `
<ol class="steps">
  <li>到你在 GitHub 上的副本頁面，會看到黃色提示框和 <span class="kbd">Compare &amp; pull request</span> 按鈕，點它。</li>
  <li>確認上方箭頭方向：<strong>原專案的 main ← 你的分支</strong>。</li>
  <li>標題和說明寫清楚你做了什麼，按 <span class="kbd">Create pull request</span>。</li>
</ol>
<figure><img src="https://firstcontributions.github.io/assets/Readme/compare-and-pull.png" alt="Compare & pull request 按鈕" loading="lazy"><figcaption>push 之後 GitHub 會提示你建立 Pull Request</figcaption></figure>
<figure><img src="https://firstcontributions.github.io/assets/Readme/submit-pull-request.png" alt="Create pull request 畫面" loading="lazy"><figcaption>填好標題與說明後送出</figcaption></figure>

<h3>Pull Request 是什麼？</h3>
<p>字面上是「請求拉取」：你在<strong>請原專案的維護者，把你分支上的修改拉（pull）進他們的專案</strong>。它也是討論區，維護者可以在上面留言、要求修改，你只要在同一個分支繼續 commit、push，PR 就會自動更新。</p>

<h3>送出之後</h3>
<p>如果沒有衝突，維護者會把它<strong>合併（merge）</strong>，你會收到 Email 通知。恭喜，你正式成為開源貢獻者了！🎉</p>
`,
    quiz: [
      {
        q: "PR 送出後，維護者要求你修改，你應該？",
        options: ["關掉 PR 重開一個", "在同一個分支上修改、commit、push，PR 會自動更新", "直接 email 給維護者"],
        answer: 1,
        explain: "PR 會追蹤你的分支，在同一個分支推送新的 commit 就會出現在 PR 裡。",
      },
    ],
  },
  {
    id: "whats-next",
    part: "first",
    title: "下一步：找專案繼續貢獻",
    time: 3,
    summary: "你已經學會標準流程，接著可以找有 good first issue 標籤的專案。",
    body: `
<p>恭喜！你剛剛完成了開源貢獻者每天都在用的標準流程：</p>
<div class="flow">
  <div class="flow-step">fork</div><div class="flow-step">clone</div><div class="flow-step">edit</div><div class="flow-step">pull request</div>
</div>

<h3>接下來可以做什麼？</h3>
<ul>
  <li>到 <a href="https://firstcontributions.github.io/" target="_blank" rel="noopener">firstcontributions.github.io</a> 看看適合新手的專案清單。</li>
  <li>在 GitHub 搜尋標籤 <code>good first issue</code> 或 <code>help wanted</code>，這些是維護者特別留給新手的任務。</li>
  <li>想多練習寫程式的貢獻，可以試試 <a href="https://github.com/roshanjossey/code-contributions" target="_blank" rel="noopener">code-contributions</a>。</li>
</ul>

<h3>參與真實專案前的小提醒</h3>
<ul>
  <li><strong>先讀 README 和 CONTRIBUTING.md</strong>：每個專案的規矩不同。</li>
  <li><strong>先留言再動手</strong>：在 issue 底下說「我想處理這個」，避免和別人重工。</li>
  <li><strong>保持 fork 同步</strong>：原專案會一直更新，見第 04 單元的「保持 Fork 同步」。</li>
</ul>
`,
    quiz: [
      {
        q: "在 GitHub 上想找適合新手的任務，可以搜尋哪個標籤？",
        options: ["good first issue", "wontfix", "duplicate"],
        answer: 0,
        explain: "good first issue 是維護者標給新手的任務。",
      },
    ],
  },

  /* ───────────────── 03 不用指令也行 ───────────────── */
  {
    id: "github-desktop",
    part: "tools",
    title: "用 GitHub Desktop 完成貢獻",
    time: 6,
    summary: "GitHub 官方的圖形化工具，用按鈕完成 clone、branch、commit、push。",
    body: `
<p>不喜歡黑底白字的終端機？<a href="https://desktop.github.com/" target="_blank" rel="noopener">GitHub Desktop</a> 是 GitHub 官方出的免費軟體，所有步驟都用按鈕完成。</p>

<h3>指令與按鈕對照</h3>
<table>
  <tr><th>步驟</th><th>指令</th><th>GitHub Desktop 怎麼做</th></tr>
  <tr><td>Fork</td><td>（在網站上）</td><td>同樣在 GitHub 網站按 Fork</td></tr>
  <tr><td>Clone</td><td><code>git clone</code></td><td>File → Clone repository → 選你的副本</td></tr>
  <tr><td>Branch</td><td><code>git switch -c</code></td><td>上方 Current Branch → New Branch</td></tr>
  <tr><td>Commit</td><td><code>git add</code> + <code>git commit</code></td><td>左下角勾選檔案、填 Summary，按 Commit to …</td></tr>
  <tr><td>Push</td><td><code>git push</code></td><td>上方 Publish branch / Push origin</td></tr>
  <tr><td>Pull Request</td><td>（在網站上）</td><td>按 Create Pull Request，會打開瀏覽器</td></tr>
</table>

<h3>步驟</h3>
<ol class="steps">
  <li>安裝並登入 GitHub Desktop（File → Options → Accounts）。</li>
  <li>File → Clone repository，在清單中選你的 <code>first-contributions</code> 副本，選好存放位置後按 Clone。</li>
  <li>Clone 完成時它會問你這個副本的用途，選 <strong>To contribute to the parent project</strong>。</li>
  <li>點上方 <strong>Current Branch</strong> → <strong>New Branch</strong>，輸入 <code>add-你的名字</code>。</li>
  <li>按 Open in Visual Studio Code（或任何編輯器），在 <code>Contributors.md</code> 中間加上名字並存檔。</li>
  <li>回到 GitHub Desktop，左邊會列出修改。左下角 Summary 填 <code>Add 你的名字 to Contributors list</code>，按 Commit。</li>
  <li>按上方 <strong>Publish branch</strong>。</li>
  <li>按 <strong>Create Pull Request</strong>，在打開的網頁上按 Create pull request。</li>
</ol>
`,
    quiz: [
      {
        q: "在 GitHub Desktop 裡，相當於 git add + git commit 的動作是？",
        options: ["按 Publish branch", "勾選檔案、填 Summary 後按 Commit", "按 Fetch origin"],
        answer: 1,
        explain: "勾選檔案就是 add，按 Commit 就是 commit。",
      },
    ],
  },
  {
    id: "vscode",
    part: "tools",
    title: "用 VS Code 完成貢獻",
    time: 6,
    summary: "VS Code 內建 Git 面板（原始檔控制），寫程式和 commit 在同一個視窗完成。",
    body: `
<p>如果你本來就用 <a href="https://code.visualstudio.com/" target="_blank" rel="noopener">Visual Studio Code</a> 寫東西，它內建的「原始檔控制」面板就能完成全部流程。</p>

<ol class="steps">
  <li><strong>Clone</strong>：按 <span class="kbd">Ctrl</span>+<span class="kbd">Shift</span>+<span class="kbd">P</span> 打開命令選擇區，輸入 <code>Git: Clone</code>，貼上你副本的網址，選資料夾。</li>
  <li><strong>開分支</strong>：點左下角狀態列的分支名稱（通常是 <code>main</code>），選 <strong>Create new branch</strong>，輸入 <code>add-你的名字</code>。</li>
  <li><strong>修改</strong>：在左側檔案總管打開 <code>Contributors.md</code>，加上名字並存檔。</li>
  <li><strong>Commit</strong>：點左側第三個圖示（原始檔控制），在檔案旁按 <strong>+</strong>（等於 git add），上方輸入訊息後按 <strong>Commit</strong>（✓）。</li>
  <li><strong>Push</strong>：按 <strong>Publish Branch</strong>（或「同步變更」）。第一次會要求登入 GitHub。</li>
  <li><strong>Pull Request</strong>：到 GitHub 網頁按 Compare &amp; pull request。也可以安裝「GitHub Pull Requests」擴充功能，直接在 VS Code 裡建立。</li>
</ol>

<div class="tip"><b>VS Code 也有終端機</b>按 <span class="kbd">Ctrl</span>+<span class="kbd">&#96;</span> 會打開內建終端機，前面學的指令都能在這裡打。圖形介面和指令可以混著用，結果完全一樣。</div>
`,
    quiz: [
      {
        q: "在 VS Code 原始檔控制面板中，按檔案旁邊的「+」相當於？",
        options: ["git add", "git push", "git clone"],
        answer: 0,
        explain: "「+」是把檔案放進暫存區（Staged Changes），等於 git add。",
      },
    ],
  },
  {
    id: "other-tools",
    part: "tools",
    title: "其他工具與 GitHub CLI",
    time: 5,
    summary: "GitKraken、Sourcetree、IntelliJ、Visual Studio 等都能用；GitHub CLI 讓你在終端機操作 GitHub。",
    body: `
<p>原始專案也整理了其他工具的教學，概念都一樣，只是按鈕位置不同：</p>
<table>
  <tr><th>工具</th><th>適合誰</th></tr>
  <tr><td>GitKraken</td><td>喜歡看分支圖形的人，畫面很漂亮</td></tr>
  <tr><td>Sourcetree</td><td>Atlassian 出品，Mac / Windows 都有</td></tr>
  <tr><td>Sublime Merge</td><td>Sublime Text 的姊妹作，速度很快</td></tr>
  <tr><td>IntelliJ IDEA</td><td>寫 Java / Kotlin 的人</td></tr>
  <tr><td>Visual Studio</td><td>寫 C# / .NET 的人</td></tr>
</table>

<h3>GitHub CLI（gh）：在終端機操作 GitHub</h3>
<p><code>gh</code> 是 GitHub 官方的指令工具，連 Fork 和 Pull Request 都不用開瀏覽器：</p>
<pre><code># 登入（只需要做一次）
gh auth login

# Fork 並 clone 到電腦，一步完成
gh repo fork firstcontributions/first-contributions --clone

cd first-contributions
git switch -c add-xiaoming
# …編輯 Contributors.md…
git add Contributors.md
git commit -m "Add xiaoming to Contributors list"
git push -u origin add-xiaoming

# 直接建立 Pull Request
gh pr create --fill</code></pre>
<p>Windows 安裝方式：</p>
<pre><code>winget install --id GitHub.cli</code></pre>
`,
    quiz: [
      {
        q: "用 GitHub CLI 建立 Pull Request 的指令是？",
        options: ["gh pr create", "git pull request", "gh merge"],
        answer: 0,
        explain: "gh pr create 會在 GitHub 上幫目前分支建立 PR。",
      },
    ],
  },

  /* ───────────────── 04 日常情境 ───────────────── */
  {
    id: "git-log",
    part: "daily",
    title: "查看提交紀錄（git log）",
    time: 4,
    summary: "git log 列出所有存檔點；加 --oneline、--graph 更好讀。",
    body: `
<p>想知道專案過去發生了什麼事？用 <code>git log</code>：</p>
<pre><code>git log</code></pre>
<p>每一筆紀錄包含：</p>
<ul>
  <li><strong>commit 雜湊值</strong>：一串像 <code>a1b2c3d…</code> 的編號，是這個存檔點的身分證。</li>
  <li><strong>Author</strong>：作者。</li>
  <li><strong>Date</strong>：時間。</li>
  <li><strong>訊息</strong>：commit 時寫的說明。</li>
</ul>
<p>紀錄很長時按 <span class="kbd">空白鍵</span> 翻頁，按 <span class="kbd">q</span> 離開。</p>

<h3>好用的變化</h3>
<table>
  <tr><th>指令</th><th>效果</th></tr>
  <tr><td><code>git log --oneline</code></td><td>每筆只顯示一行</td></tr>
  <tr><td><code>git log --oneline --graph --all</code></td><td>畫出分支圖</td></tr>
  <tr><td><code>git log -5</code></td><td>只看最近 5 筆</td></tr>
  <tr><td><code>git log --author="xiaoming"</code></td><td>只看某人的提交</td></tr>
  <tr><td><code>git log -p 檔名</code></td><td>看某個檔案每次改了什麼</td></tr>
</table>
`,
    quiz: [
      {
        q: "想讓 git log 每筆紀錄只佔一行，要加什麼參數？",
        options: ["--short", "--oneline", "-1"],
        answer: 1,
        explain: "--oneline 會把每個 commit 壓成一行顯示。",
      },
    ],
  },
  {
    id: "amend",
    part: "daily",
    title: "修改最後一次 commit（amend）",
    time: 5,
    summary: "訊息打錯或漏了檔案？用 git commit --amend 修正最後一個存檔點。",
    body: `
<p>剛 commit 完就發現訊息打錯字，或少加了一個檔案？用 <code>--amend</code> 修改<strong>最後一次</strong>的 commit。</p>

<h3>情境 1：只改訊息</h3>
<pre><code>git commit --amend -m "正確的訊息"</code></pre>

<h3>情境 2：補上忘記的檔案</h3>
<pre><code>git add 漏掉的檔案
git commit --amend --no-edit</code></pre>
<p><code>--no-edit</code> 表示沿用原本的訊息。</p>

<h3>已經 push 了怎麼辦？</h3>
<p>amend 其實是「用一個新的存檔點取代舊的」，所以和 GitHub 上的紀錄會對不起來，要強制推送：</p>
<pre><code>git push --force-with-lease</code></pre>

<div class="warn"><b>只在自己的分支這樣做</b>強制推送會改寫遠端歷史。如果別人也在用這個分支（例如 <code>main</code>），會打亂他們的工作。在你自己 PR 用的分支上就沒關係。<code>--force-with-lease</code> 比 <code>--force</code> 安全：如果遠端有你沒看過的新提交，它會拒絕覆蓋。</div>
`,
    quiz: [
      {
        q: "amend 可以修改哪一個 commit？",
        options: ["任何一個", "只有最後一次", "只有第一次"],
        answer: 1,
        explain: "amend 只能修改目前分支最新的那個 commit。",
      },
    ],
  },
  {
    id: "undo-commit",
    part: "daily",
    title: "撤銷本機的 commit（reset）",
    time: 6,
    summary: "還沒 push 的 commit 可以用 git reset 撤銷；--soft 保留修改，--hard 全部丟掉。",
    body: `
<p>commit 了但還<strong>沒有 push</strong>，想反悔？用 <code>git reset</code>。</p>

<h3>三種模式</h3>
<p>用「寄包裹」比喻：commit 是已經封箱、add 是放進紙箱、修改是桌上的東西。</p>
<table>
  <tr><th>指令</th><th>commit</th><th>暫存區</th><th>你的修改</th><th>比喻</th></tr>
  <tr><td><code>git reset --soft HEAD~1</code></td><td>撤銷</td><td>保留</td><td>保留</td><td>拆封，東西還在箱子裡</td></tr>
  <tr><td><code>git reset HEAD~1</code></td><td>撤銷</td><td>清空</td><td>保留</td><td>拆封，東西拿出來放回桌上</td></tr>
  <tr><td><code>git reset --hard HEAD~1</code></td><td>撤銷</td><td>清空</td><td><strong>刪除</strong></td><td>連東西一起丟掉</td></tr>
</table>
<p><code>HEAD~1</code> 的意思是「目前位置往前一個存檔點」。<code>HEAD~3</code> 就是往前三個。</p>

<div class="warn"><b>--hard 會真的刪掉修改</b>沒有 commit 過的修改用 --hard 丟掉就找不回來了。不確定時，用預設模式（不加參數）最保險。</div>

<h3>救命指令：reflog</h3>
<p>不小心 reset 錯了？Git 會偷偷記住你移動過的每個位置：</p>
<pre><code>git reflog</code></pre>
<p>找到想回去的那一行編號（例如 <code>a1b2c3d</code>），再：</p>
<pre><code>git reset --hard a1b2c3d</code></pre>
`,
    quiz: [
      {
        q: "想撤銷最後一個 commit，但保留檔案修改，應該用？",
        options: ["git reset --hard HEAD~1", "git reset HEAD~1", "git delete commit"],
        answer: 1,
        explain: "預設模式（mixed）會撤銷 commit，但修改留在工作目錄。--hard 會連修改一起刪掉。",
      },
      {
        q: "HEAD~2 代表什麼？",
        options: ["往前兩個存檔點", "第二個分支", "兩個檔案"],
        answer: 0,
        explain: "HEAD 是目前位置，~2 表示往前兩個 commit。",
      },
    ],
  },
  {
    id: "revert",
    part: "daily",
    title: "還原已推送的 commit（revert）",
    time: 5,
    summary: "已經 push 的錯誤，用 git revert 新增一個「反向修改」來抵銷，不改寫歷史。",
    body: `
<p>如果錯誤的 commit <strong>已經 push 到 GitHub</strong>，而且別人可能已經拿到了，就不該用 reset 改寫歷史。這時用 <code>git revert</code>。</p>

<h3>revert 和 reset 的差別</h3>
<p>用記帳比喻：</p>
<ul>
  <li><strong>reset</strong>：把記錯的那一行用立可白塗掉。大家手上的帳本就對不起來了。</li>
  <li><strong>revert</strong>：保留記錯的那一行，<strong>再新增一筆反向的分錄</strong>把它抵銷。帳本只會變長，不會被竄改。</li>
</ul>

<div class="diagram-git">
<pre class="ascii">之前： A ── B(錯誤) ── C
revert 後：A ── B(錯誤) ── C ── B'(抵銷 B)</pre>
</div>

<h3>操作步驟</h3>
<pre><code># 1. 找到錯誤 commit 的編號
git log --oneline

# 2. 還原它（會打開編輯器讓你確認訊息，存檔關閉即可）
git revert a1b2c3d

# 3. 推送
git push</code></pre>
`,
    quiz: [
      {
        q: "已經 push 到共用分支的錯誤 commit，比較安全的處理方式是？",
        options: ["git reset --hard 後強制推送", "git revert 新增一個抵銷的 commit", "刪除整個儲存庫"],
        answer: 1,
        explain: "revert 不改寫歷史，其他人的副本不會受影響。",
      },
    ],
  },
  {
    id: "reset-branch",
    part: "daily",
    title: "讓分支回到和遠端一樣",
    time: 4,
    summary: "本機改得亂七八糟想重來？fetch 後 reset --hard 到遠端分支。",
    body: `
<p>有時候你在本機試了一堆東西，最後只想「全部丟掉，回到 GitHub 上的樣子」。</p>

<pre><code># 1. 先抓遠端最新的狀態
git fetch origin

# 2. 讓目前分支變得和遠端 main 一模一樣
git reset --hard origin/main</code></pre>

<p>如果你要回到的是原專案（upstream）的狀態，把 <code>origin</code> 換成 <code>upstream</code> 即可（upstream 的設定方式見「保持 Fork 同步」那一課）。</p>

<h3>順便清掉沒被追蹤的新檔案</h3>
<p>reset 只會處理 Git 認識的檔案。你新增但從來沒 add 過的檔案還會留著，要清掉用：</p>
<pre><code># 先預覽會刪掉哪些檔案
git clean -n

# 確定後真的刪除（-d 包含資料夾）
git clean -fd</code></pre>

<div class="warn"><b>無法復原</b>reset --hard 和 clean 都會永久刪除本機未提交的修改，執行前請先確認沒有想保留的東西。</div>
`,
    quiz: [
      {
        q: "git clean -n 的用途是？",
        options: ["直接刪除未追蹤的檔案", "預覽哪些未追蹤的檔案會被刪除", "建立新分支"],
        answer: 1,
        explain: "-n 是 dry run（試跑），只列出不刪除，很適合先確認。",
      },
    ],
  },
  {
    id: "stash",
    part: "daily",
    title: "暫時收起修改（stash）",
    time: 6,
    summary: "改到一半要切換分支？git stash 把修改先收進抽屜，之後再拿出來。",
    body: `
<p>情境：你正在分支 A 寫新功能，寫到一半，老闆說「main 上有個緊急 bug 先修」。可是手上的東西還沒寫完，不想 commit 一個半成品。</p>
<p>這時用 <code>git stash</code>，把修改<strong>先收進抽屜</strong>。</p>

<h3>基本流程</h3>
<pre><code># 1. 收起目前的修改，工作目錄變乾淨
git stash

# 2. 安心切換分支去修 bug
git switch main
# …修 bug、commit…

# 3. 回到原本的分支
git switch 分支A

# 4. 把抽屜裡的東西拿出來
git stash pop</code></pre>

<h3>常用指令</h3>
<table>
  <tr><th>指令</th><th>作用</th></tr>
  <tr><td><code>git stash</code></td><td>收起修改</td></tr>
  <tr><td><code>git stash push -m "說明"</code></td><td>收起並加上說明，比較好找</td></tr>
  <tr><td><code>git stash -u</code></td><td>連同新增（未追蹤）的檔案一起收</td></tr>
  <tr><td><code>git stash list</code></td><td>列出抽屜裡所有東西</td></tr>
  <tr><td><code>git stash pop</code></td><td>拿出最新一筆，並從抽屜移除</td></tr>
  <tr><td><code>git stash apply</code></td><td>拿出最新一筆，但抽屜裡保留一份</td></tr>
  <tr><td><code>git stash apply stash@{2}</code></td><td>拿出指定的那一筆</td></tr>
  <tr><td><code>git stash drop stash@{0}</code></td><td>丟掉指定的一筆</td></tr>
  <tr><td><code>git stash clear</code></td><td>清空整個抽屜（小心）</td></tr>
</table>

<div class="tip"><b>抽屜是「疊」起來的</b>最新收進去的是 <code>stash@{0}</code>，舊的編號會往後推。就像一疊盤子，最上面的先拿。</div>
`,
    quiz: [
      {
        q: "git stash pop 和 git stash apply 的差別是？",
        options: ["沒有差別", "pop 拿出來後會從抽屜移除，apply 會保留", "apply 會刪除修改"],
        answer: 1,
        explain: "pop = apply + drop。",
      },
    ],
  },
  {
    id: "remove-file",
    part: "daily",
    title: "刪除檔案（git rm）",
    time: 4,
    summary: "git rm 刪除檔案並記錄；git rm --cached 只是不再追蹤，檔案留在電腦上。",
    body: `
<h3>情境 1：從專案中刪掉一個檔案</h3>
<pre><code>git rm 檔名
git commit -m "Remove 檔名"</code></pre>
<p>這會同時刪掉電腦上的檔案，並把「刪除」這件事放進暫存區。</p>

<h3>情境 2：不小心 add 了不該加的檔案（還沒 commit）</h3>
<p>只是想把它從暫存區拿出來，檔案本身留著：</p>
<pre><code>git restore --staged 檔名</code></pre>

<h3>情境 3：檔案已經被 Git 追蹤，但想讓 Git 忘了它</h3>
<p>例如不小心把密碼檔、大型檔案 commit 進去了。讓 Git 停止追蹤，但檔案留在電腦上：</p>
<pre><code>git rm --cached 檔名</code></pre>
<p>接著把它寫進 <code>.gitignore</code>（見下一課），避免下次又被加進來。</p>

<div class="warn"><b>密碼已經 push 了？</b>git rm 只是讓之後的版本沒有它，歷史紀錄裡還查得到。<strong>請立刻到該服務把密碼或金鑰作廢、重新產生</strong>，這才是真正的補救。</div>
`,
    quiz: [
      {
        q: "想讓 Git 停止追蹤某檔案，但保留電腦上的檔案，要用？",
        options: ["git rm 檔名", "git rm --cached 檔名", "直接刪掉檔案"],
        answer: 1,
        explain: "--cached 只從 Git 的追蹤中移除，不刪除實際檔案。",
      },
    ],
  },
  {
    id: "gitignore",
    part: "daily",
    title: "用 .gitignore 忽略檔案",
    time: 5,
    summary: "把不該進 Git 的檔案（暫存檔、套件、密碼）寫進 .gitignore。",
    body: `
<p>專案裡總有些檔案不該被 Git 記錄，例如：</p>
<ul>
  <li>系統產生的垃圾檔：<code>.DS_Store</code>、<code>Thumbs.db</code></li>
  <li>可以重新下載的套件：<code>node_modules/</code>、<code>.venv/</code></li>
  <li>編譯產物：<code>dist/</code>、<code>*.pyc</code></li>
  <li><strong>密碼與金鑰</strong>：<code>.env</code></li>
</ul>
<p>在專案最上層建立一個叫 <code>.gitignore</code> 的文字檔，一行寫一個規則。</p>

<h3>範例</h3>
<pre><code># 這是註解
.DS_Store
node_modules/
*.log
.env
build/
!important.log</code></pre>

<h3>規則說明</h3>
<table>
  <tr><th>寫法</th><th>意思</th></tr>
  <tr><td><code>secret.txt</code></td><td>忽略所有叫 secret.txt 的檔案</td></tr>
  <tr><td><code>*.log</code></td><td>忽略所有 .log 結尾的檔案</td></tr>
  <tr><td><code>build/</code></td><td>忽略 build 資料夾</td></tr>
  <tr><td><code>/todo.txt</code></td><td>只忽略最上層的 todo.txt</td></tr>
  <tr><td><code>!important.log</code></td><td>例外：這個不要忽略</td></tr>
</table>

<div class="tip"><b>不用自己從零寫</b>GitHub 的 <a href="https://github.com/github/gitignore" target="_blank" rel="noopener">github/gitignore</a> 有各種語言的範本；在 GitHub 建立新儲存庫時也可以直接選範本。</div>

<div class="note"><b>已經被追蹤的檔案不會被忽略</b>.gitignore 只對「還沒被 Git 追蹤」的檔案有效。已經 commit 過的，要先用上一課的 <code>git rm --cached</code>。</div>
`,
    quiz: [
      {
        q: "在 .gitignore 裡寫 *.log 代表？",
        options: ["只忽略 *.log 這個檔名", "忽略所有 .log 結尾的檔案", "刪除所有 log 檔"],
        answer: 1,
        explain: "* 是萬用字元，代表任意檔名。",
      },
    ],
  },
  {
    id: "delete-branch",
    part: "daily",
    title: "刪除分支（本機與遠端）",
    time: 4,
    summary: "PR 合併後，用 git branch -d 刪本機分支，git push origin --delete 刪遠端分支。",
    body: `
<p>PR 被合併之後，那個分支就完成任務了，可以刪掉保持整潔。</p>

<h3>刪除本機分支</h3>
<pre><code># 先切換到別的分支（不能刪除自己正站著的分支）
git switch main

# 刪除已合併的分支
git branch -d add-xiaoming</code></pre>
<p>如果分支還沒合併，<code>-d</code> 會拒絕並提醒你。確定不要了，改用大寫 <code>-D</code> 強制刪除。</p>

<h3>刪除遠端（GitHub 上的）分支</h3>
<pre><code>git push origin --delete add-xiaoming</code></pre>
<p>或者在 GitHub 的 PR 頁面，合併後會出現 <span class="kbd">Delete branch</span> 按鈕，按下去效果一樣。</p>

<h3>清掉已經不存在的遠端分支紀錄</h3>
<pre><code>git fetch --prune</code></pre>
`,
    quiz: [
      {
        q: "git branch -d 和 -D 的差別？",
        options: ["沒有差別", "-d 只刪已合併的分支；-D 強制刪除", "-D 刪除遠端分支"],
        answer: 1,
        explain: "小寫 -d 有安全檢查，大寫 -D 不檢查直接刪。",
      },
    ],
  },
  {
    id: "sync-fork",
    part: "daily",
    title: "保持 Fork 同步",
    time: 6,
    summary: "加上 upstream 遠端，定期 fetch + merge，讓你的副本跟上原專案。",
    body: `
<p>你 Fork 之後，原專案還會繼續有人更新，但<strong>你的副本不會自動跟著變</strong>。時間一久就會落後很多，發 PR 時容易衝突。</p>

<h3>兩個遠端</h3>
<div class="diagram">
  <div class="box">upstream<br><small>原專案</small></div>
  <div class="arrow">fetch ↓</div>
  <div class="box">你的電腦</div>
  <div class="arrow">push ↓</div>
  <div class="box">origin<br><small>你的副本</small></div>
</div>
<p>習慣上，<strong>origin</strong> 指你的副本，<strong>upstream</strong> 指原專案。</p>

<h3>第一次：加上 upstream</h3>
<pre><code>git remote add upstream https://github.com/firstcontributions/first-contributions.git

# 確認：應該看到 origin 和 upstream 各兩行
git remote -v</code></pre>

<h3>每次要同步時</h3>
<pre><code>git switch main
git fetch upstream
git merge upstream/main
git push origin main</code></pre>

<div class="tip"><b>網頁上一鍵同步</b>GitHub 在你的副本頁面有 <span class="kbd">Sync fork</span> 按鈕，按下去就能讓 GitHub 上的副本跟上原專案。之後在電腦上 <code>git pull</code> 即可。</div>
`,
    quiz: [
      {
        q: "習慣上 upstream 這個遠端指的是？",
        options: ["你自己的副本", "原專案", "你的電腦"],
        answer: 1,
        explain: "origin 是你的副本，upstream 是你 fork 來源的原專案。",
      },
    ],
  },
  {
    id: "move-commit",
    part: "daily",
    title: "把 commit 移到別的分支",
    time: 5,
    summary: "不小心在 main 上 commit？用 cherry-pick 搬過去，再把 main 退回來。",
    body: `
<p>常見慘案：忘記開分支，直接在 <code>main</code> 上 commit 了。別擔心，可以搬家。</p>

<h3>情境 A：還沒有目標分支</h3>
<p>最簡單，直接從現在的位置長出新分支，再把 main 退回去：</p>
<pre><code># 在目前位置建立新分支（修改會被帶走）
git branch 新分支名稱

# main 往回退一格（確認這個 commit 還沒 push！）
git reset --hard HEAD~1

# 切換到新分支繼續工作
git switch 新分支名稱</code></pre>

<h3>情境 B：要搬到已經存在的分支</h3>
<pre><code># 1. 記下要搬的 commit 編號
git log --oneline

# 2. 切到目標分支，把那個 commit「摘」過來
git switch 目標分支
git cherry-pick a1b2c3d

# 3. 回到原分支，把它移除
git switch main
git reset --hard HEAD~1</code></pre>

<p><strong>cherry-pick</strong> 字面是「摘櫻桃」，就是從別的分支挑一個 commit 複製過來。</p>
`,
    quiz: [
      {
        q: "cherry-pick 的作用是？",
        options: ["刪除 commit", "把指定的 commit 複製到目前分支", "合併整個分支"],
        answer: 1,
        explain: "cherry-pick 只挑一個（或幾個）commit 套用到目前分支。",
      },
    ],
  },
  {
    id: "credentials",
    part: "daily",
    title: "記住登入資訊",
    time: 4,
    summary: "用 Git Credential Manager 或 SSH 金鑰，免得每次 push 都要登入。",
    body: `
<p>每次 push 都要輸入帳號很煩。有三種方法讓 Git 記住你：</p>

<h3>1. Git Credential Manager（推薦）</h3>
<p>Windows 版 Git 已經內建。第一次 push 時跳出瀏覽器登入 GitHub，之後就會安全地存在 Windows 認證管理員裡。Mac / Linux 也可以另外安裝。</p>
<pre><code>git config --global credential.helper manager</code></pre>

<h3>2. 用 GitHub CLI 登入</h3>
<pre><code>gh auth login
gh auth setup-git</code></pre>

<h3>3. SSH 金鑰</h3>
<pre><code>ssh-keygen -t ed25519 -C "你的 email"</code></pre>
<p>把產生的公鑰（<code>~/.ssh/id_ed25519.pub</code> 的內容）貼到 GitHub 的 Settings → SSH and GPG keys。之後用 <code>git@github.com:...</code> 格式的網址就不用再輸入密碼。</p>

<div class="warn"><b>不建議：credential.helper store</b>網路上有些教學會用 <code>git config credential.helper store</code>，它會把密碼<strong>用純文字</strong>存在電腦裡，有安全疑慮。也請遵守你學校或公司的資安規定。</div>
`,
    quiz: [
      {
        q: "下列哪一種存放登入資訊的方式最不安全？",
        options: ["Git Credential Manager", "SSH 金鑰", "credential.helper store（純文字存檔）"],
        answer: 2,
        explain: "store 會把憑證用純文字存在硬碟上。",
      },
    ],
  },

  /* ───────────────── 05 進階技巧 ───────────────── */
  {
    id: "why-branches",
    part: "advanced",
    title: "為什麼要用分支？",
    time: 5,
    summary: "分支讓多件事情同時進行、互不干擾，main 永遠保持可用。",
    body: `
<p>你可能會想：只有我一個人，全部在 main 上改不就好了？以下是分支的好處：</p>

<h3>1. main 永遠是「能用的版本」</h3>
<p>做到一半的功能放在分支上，main 隨時都可以拿去展示或上線。</p>

<h3>2. 同時處理好幾件事</h3>
<p>你可以有 <code>feature-login</code>（做登入功能）、<code>fix-typo</code>（修錯字）兩個分支，切來切去，彼此不影響。</p>

<div class="diagram-git">
<pre class="ascii">main          ●────●─────────●──────●
               \\              /      /
feature-login   ●────●────●──┘      /
                 \\                  /
fix-typo          ●────────────────┘</pre>
</div>

<h3>3. 方便審查</h3>
<p>每個分支對應一個 Pull Request，別人可以針對這件事討論、提意見，再決定要不要合併。</p>

<h3>4. 失敗也沒關係</h3>
<p>實驗失敗？直接刪掉分支就好，什麼都不會留下。</p>

<h3>常用分支指令</h3>
<table>
  <tr><th>指令</th><th>作用</th></tr>
  <tr><td><code>git branch</code></td><td>列出所有本機分支（* 是目前所在）</td></tr>
  <tr><td><code>git switch 名稱</code></td><td>切換到已存在的分支</td></tr>
  <tr><td><code>git switch -c 名稱</code></td><td>建立並切換</td></tr>
  <tr><td><code>git merge 名稱</code></td><td>把某分支合併到目前分支</td></tr>
</table>
`,
    quiz: [
      {
        q: "使用分支最主要的好處是？",
        options: ["讓檔案變小", "讓不同工作互不干擾，main 保持穩定", "自動修正錯誤"],
        answer: 1,
        explain: "分支讓實驗和開發與主線隔離。",
      },
    ],
  },
  {
    id: "merge-conflicts",
    part: "advanced",
    title: "解決合併衝突",
    time: 8,
    summary: "兩邊改到同一行時 Git 無法決定，會標出衝突區塊，由你手動選擇後再 commit。",
    body: `
<p><strong>合併衝突（merge conflict）</strong>聽起來很可怕，其實只是 Git 在說：「你們兩個都改了同一行，我不知道要聽誰的，你來決定。」</p>

<h3>什麼時候會發生？</h3>
<p>例如你和小美都改了 <code>Contributors.md</code> 的第 10 行。小美的先被合併了，你的分支要合併時，Git 就會卡住。</p>
<p>如果你們改的是<strong>不同行</strong>，Git 會自動合併，不會有衝突。</p>

<h3>衝突長什麼樣子？</h3>
<p>Git 會在檔案裡插入標記：</p>
<pre><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
- [小明](https://github.com/xiaoming)
=======
- [小美](https://github.com/xiaomei)
&gt;&gt;&gt;&gt;&gt;&gt;&gt; main</code></pre>
<ul>
  <li><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> 到 <code>=======</code>：<strong>你這邊</strong>的版本。</li>
  <li><code>=======</code> 到 <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>：<strong>另一邊</strong>的版本。</li>
</ul>

<h3>解決步驟</h3>
<ol class="steps">
  <li>執行 <code>git status</code>，看哪些檔案有衝突（標示為 both modified）。</li>
  <li>打開檔案，決定要保留哪一邊，或兩邊都保留。<strong>把三行標記符號刪掉</strong>。以這個例子，兩個名字都該留下：
<pre><code>- [小明](https://github.com/xiaoming)
- [小美](https://github.com/xiaomei)</code></pre></li>
  <li>存檔後告訴 Git 已解決：<pre><code>git add Contributors.md</code></pre></li>
  <li>完成合併：<pre><code>git commit</code></pre></li>
</ol>

<div class="tip"><b>VS Code 有按鈕可以按</b>打開有衝突的檔案，VS Code 會在衝突區塊上方顯示「Accept Current Change / Accept Incoming Change / Accept Both Changes」，點一下就好。</div>

<h3>想放棄這次合併？</h3>
<pre><code>git merge --abort</code></pre>
<p>會回到合併之前的狀態，什麼都沒發生。</p>
`,
    quiz: [
      {
        q: "衝突標記中，<<<<<<< HEAD 和 ======= 之間的是？",
        options: ["另一個分支的內容", "你目前分支（HEAD）的內容", "Git 的錯誤訊息"],
        answer: 1,
        explain: "HEAD 代表你目前所在的分支。",
      },
      {
        q: "手動改好衝突檔案後，下一步是？",
        options: ["git push --force", "git add 該檔案，再 git commit", "刪除整個分支"],
        answer: 1,
        explain: "git add 告訴 Git「這個衝突我解決了」，再 commit 完成合併。",
      },
    ],
  },
  {
    id: "rebase-vs-merge",
    part: "advanced",
    title: "Rebase 和 Merge 的差別",
    time: 8,
    summary: "merge 保留真實歷史並產生合併點；rebase 把你的提交搬到最新進度之後，歷史變成一直線。",
    body: `
<p>要把 main 上的新進度帶進你的分支，有兩種做法。</p>

<h3>起始狀況</h3>
<div class="diagram-git">
<pre class="ascii">main      A ── B ── E ── F      （別人新增了 E、F）
               \\
feature         C ── D          （你的修改）</pre>
</div>

<h3>做法一：merge（合併）</h3>
<pre><code>git switch feature
git merge main</code></pre>
<div class="diagram-git">
<pre class="ascii">main      A ── B ── E ── F
               \\            \\
feature         C ── D ───── M   （M 是合併點）</pre>
</div>
<p>✅ 忠實記錄發生過的事，不改寫任何歷史，安全。<br>❌ 合併點多了，歷史圖會像義大利麵。</p>

<h3>做法二：rebase（重新定基）</h3>
<pre><code>git switch feature
git rebase main</code></pre>
<div class="diagram-git">
<pre class="ascii">main      A ── B ── E ── F
                          \\
feature                    C' ── D'   （C、D 被「重播」到 F 之後）</pre>
</div>
<p>✅ 歷史變成一直線，很乾淨。<br>❌ C'、D' 是新的 commit（編號變了），等於改寫歷史。</p>

<h3>比喻</h3>
<p>你和同學各自寫報告的不同章節。</p>
<ul>
  <li><strong>merge</strong>：把兩份釘在一起，再加一張封面寫「這裡合併」。</li>
  <li><strong>rebase</strong>：先拿到同學的最新版，再把你的章節<strong>重新謄寫</strong>接在後面，看起來像一個人一路寫下來的。</li>
</ul>

<h3>什麼時候用哪個？</h3>
<table>
  <tr><th>情況</th><th>建議</th></tr>
  <tr><td>只有你在用的分支，想讓歷史乾淨</td><td>rebase</td></tr>
  <tr><td>別人也在用的共用分支（main、develop）</td><td>merge，<strong>絕對不要 rebase</strong></td></tr>
  <tr><td>不確定</td><td>merge（比較安全）</td></tr>
</table>

<div class="warn"><b>Rebase 黃金守則</b>不要 rebase 已經推送、而且別人也在使用的 commit。rebase 自己 PR 分支後，需要 <code>git push --force-with-lease</code>。</div>

<p>rebase 途中遇到衝突：解決後 <code>git add</code>，再 <code>git rebase --continue</code>；想放棄就 <code>git rebase --abort</code>。</p>
`,
    quiz: [
      {
        q: "下列哪個情況「不」適合用 rebase？",
        options: ["只有自己用的 feature 分支", "很多人共用的 main 分支", "還沒 push 的本機分支"],
        answer: 1,
        explain: "rebase 會改寫歷史，共用分支被改寫會打亂其他人的工作。",
      },
      {
        q: "rebase 之後，你的 commit 編號會？",
        options: ["不變", "變成新的編號", "全部消失"],
        answer: 1,
        explain: "rebase 是把 commit 重新套用一次，所以會產生新的 commit（新編號）。",
      },
    ],
  },
  {
    id: "squash",
    part: "advanced",
    title: "合併多個 commit（squash）",
    time: 7,
    summary: "用 git rebase -i 把好幾個零碎的 commit 壓成一個，讓 PR 更整潔。",
    body: `
<p>你的 PR 有五個 commit：「新增功能」「修錯字」「再修錯字」「忘了存檔」「真的好了」。維護者請你把它們<strong>壓成一個（squash）</strong>。</p>

<h3>步驟</h3>
<p>1. 開啟互動式 rebase，範圍是最近 5 個 commit：</p>
<pre><code>git rebase -i HEAD~5</code></pre>

<p>2. 編輯器會出現類似這樣的清單（<strong>最舊的在最上面</strong>）：</p>
<pre><code>pick a1a1a1a 新增功能
pick b2b2b2b 修錯字
pick c3c3c3c 再修錯字
pick d4d4d4d 忘了存檔
pick e5e5e5e 真的好了</code></pre>

<p>3. 保留第一行的 <code>pick</code>，把其他行改成 <code>squash</code>（或簡寫 <code>s</code>）：</p>
<pre><code>pick a1a1a1a 新增功能
s b2b2b2b 修錯字
s c3c3c3c 再修錯字
s d4d4d4d 忘了存檔
s e5e5e5e 真的好了</code></pre>

<p>4. 存檔關閉。Git 會再打開編輯器，讓你寫合併後的 commit 訊息。寫好後存檔關閉。</p>

<p>5. 因為改寫了歷史，推送時要強制：</p>
<pre><code>git push --force-with-lease</code></pre>

<h3>其他選項</h3>
<table>
  <tr><th>指令</th><th>作用</th></tr>
  <tr><td><code>pick</code></td><td>保留這個 commit</td></tr>
  <tr><td><code>squash</code> / <code>s</code></td><td>併入上一個，並合併訊息</td></tr>
  <tr><td><code>fixup</code> / <code>f</code></td><td>併入上一個，丟掉這個的訊息</td></tr>
  <tr><td><code>reword</code> / <code>r</code></td><td>保留，但修改訊息</td></tr>
  <tr><td><code>drop</code> / <code>d</code></td><td>丟掉這個 commit</td></tr>
</table>

<div class="tip"><b>更簡單的方法</b>很多專案在 GitHub 合併 PR 時會選「Squash and merge」，自動幫你壓成一個，你根本不用自己做。先看看專案的 CONTRIBUTING.md 怎麼規定。</div>
`,
    quiz: [
      {
        q: "git rebase -i 的清單中，哪個 commit 在最上面？",
        options: ["最新的", "最舊的", "隨機"],
        answer: 1,
        explain: "互動式 rebase 清單是由舊到新排列，所以第一行要保持 pick。",
      },
    ],
  },
  {
    id: "gitflow",
    part: "advanced",
    title: "Gitflow 分支策略",
    time: 7,
    summary: "用 main、develop、feature、release、hotfix 五種分支，管理有固定版本發布的專案。",
    body: `
<p>專案大了，大家都隨便開分支會很亂。<strong>Gitflow</strong> 是一套有名的「分支命名與使用規則」。</p>

<h3>五種分支</h3>
<table>
  <tr><th>分支</th><th>用途</th><th>從哪開出</th><th>合併回哪</th></tr>
  <tr><td><code>main</code></td><td>正式上線的版本</td><td>—</td><td>—</td></tr>
  <tr><td><code>develop</code></td><td>開發中的最新進度</td><td>main</td><td>—</td></tr>
  <tr><td><code>feature/*</code></td><td>開發新功能</td><td>develop</td><td>develop</td></tr>
  <tr><td><code>release/*</code></td><td>準備發布、最後修整</td><td>develop</td><td>main 和 develop</td></tr>
  <tr><td><code>hotfix/*</code></td><td>緊急修正線上問題</td><td>main</td><td>main 和 develop</td></tr>
</table>

<h3>流程示意</h3>
<div class="flow vertical">
  <div class="flow-step"><b>feature/login</b>從 develop 開出，做完合併回 develop</div>
  <div class="flow-step"><b>release/1.0</b>功能夠了，從 develop 開出，只修 bug、改版號</div>
  <div class="flow-step"><b>main</b>release 合併進 main，打上標籤 v1.0（也合併回 develop）</div>
  <div class="flow-step"><b>hotfix/1.0.1</b>上線後發現嚴重 bug，從 main 開出修好，合併回 main 和 develop</div>
</div>

<h3>需要這麼複雜嗎？</h3>
<p>不一定。很多團隊（包括大部分 GitHub 上的開源專案）用更簡單的 <strong>GitHub Flow</strong>：</p>
<ol>
  <li>從 main 開分支。</li>
  <li>修改、commit、push。</li>
  <li>發 PR、討論、審查。</li>
  <li>合併回 main，立刻部署。</li>
</ol>
<p>其實這就是你在第 02 單元學的流程。Gitflow 比較適合「有固定版本號、要同時維護多個版本」的軟體。</p>
`,
    quiz: [
      {
        q: "在 Gitflow 中，緊急修正線上 bug 應該從哪個分支開出？",
        options: ["develop", "main", "feature"],
        answer: 1,
        explain: "hotfix 從 main（線上版本）開出，修好後合併回 main 和 develop。",
      },
    ],
  },

  /* ───────────────── 06 程式以外 ───────────────── */
  {
    id: "non-programmer",
    part: "beyond",
    title: "不寫程式也能做的貢獻",
    time: 7,
    summary: "回報問題、整理 issue、寫文件、翻譯、測試、設計，都是有價值的貢獻。",
    body: `
<p>開源不只是寫程式。很多專案最缺的，其實是程式以外的幫忙。</p>

<h3>👂 先學會聆聽</h3>
<p>剛加入一個專案，別急著說「我覺得應該怎樣怎樣」。先花時間了解社群：</p>
<ul>
  <li>追蹤專案的討論區、Discord、郵件群組。</li>
  <li>讀維護者寫的部落格或發布說明（release notes），了解專案方向。</li>
</ul>

<h3>🐞 整理問題回報（issue）</h3>
<ul>
  <li><strong>重現 bug</strong>：有人回報「X 不能用」，你試著找出具體步驟：哪個瀏覽器？哪個版本？每次都會發生嗎？把結果補充在 issue 裡。即使你不會修，這也幫開發者省下大量時間。</li>
  <li><strong>關閉已修好的 issue</strong>：找一年以上的舊 issue，用最新版試試看還有沒有問題，把結果回報上去。</li>
</ul>

<h3>🧪 測試新版本</h3>
<p>專案發布 beta 或候選版本時，在你的電腦、作業系統上試用，回報遇到的問題。不同環境的測試結果對開發者很珍貴。</p>

<h3>📝 文件與翻譯</h3>
<ul>
  <li>修正錯字、不通順的句子。</li>
  <li>補上你自己學的時候「卡住」的地方，下一個新手就不會卡。</li>
  <li>把文件翻譯成中文（像這份課程一樣！）。</li>
</ul>

<h3>🎨 設計與推廣</h3>
<ul>
  <li>設計 logo、改善網站版面、畫說明圖。</li>
  <li>寫一篇使用心得、做一支教學影片。</li>
  <li>在論壇或 Stack Overflow 回答別人的問題。</li>
</ul>

<h3>💻 如果要動到程式</h3>
<p>每個專案收程式碼的方式都不一樣，動手前先讀 CONTRIBUTING.md 或問清楚。也要<strong>遵守專案原本的程式風格</strong>：即使你不喜歡它的縮排方式，送出不一致的程式碼就像在說「我的風格比較好」，並不禮貌。</p>
`,
    quiz: [
      {
        q: "下列哪一項「也是」開源貢獻？",
        options: ["只有寫新功能才算", "重現 bug 並在 issue 裡補充步驟", "只有維護者能做的事"],
        answer: 1,
        explain: "幫忙重現與縮小問題範圍，能大幅節省開發者的時間。",
      },
      {
        q: "剛加入一個社群，最好的第一步是？",
        options: ["馬上提出大改版建議", "先聆聽、了解專案需要什麼", "直接改 main 分支"],
        answer: 1,
        explain: "先了解社群與需求，你的貢獻才會被接受。",
      },
    ],
  },
  {
    id: "resources",
    part: "beyond",
    title: "延伸學習資源",
    time: 3,
    summary: "想繼續深入，可以參考這些網站與互動練習。",
    body: `
<h3>互動練習</h3>
<ul>
  <li><a href="https://learngitbranching.js.org/?locale=zh_TW" target="_blank" rel="noopener">Learn Git Branching</a>：用動畫學分支，有繁體中文介面，非常推薦。</li>
  <li><a href="https://skills.github.com/" target="_blank" rel="noopener">GitHub Skills</a>：GitHub 官方的互動課程。</li>
  <li><a href="https://ohmygit.org/" target="_blank" rel="noopener">Oh My Git!</a>：把 Git 做成遊戲。</li>
</ul>

<h3>參考文件</h3>
<ul>
  <li><a href="https://git-scm.com/book/zh-tw/v2" target="_blank" rel="noopener">Pro Git 中文版</a>：Git 官方的免費電子書。</li>
  <li><a href="https://docs.github.com/zh" target="_blank" rel="noopener">GitHub 文件（中文）</a></li>
  <li><a href="https://ohshitgit.com/" target="_blank" rel="noopener">Oh Shit, Git!?!</a>：各種「糟了」情境的急救法。</li>
  <li><a href="https://github.com/github/gitignore" target="_blank" rel="noopener">github/gitignore</a>：各種語言的 .gitignore 範本。</li>
</ul>

<h3>找專案貢獻</h3>
<ul>
  <li><a href="https://firstcontributions.github.io/" target="_blank" rel="noopener">First Contributions 專案清單</a></li>
  <li><a href="https://github.com/topics/good-first-issue" target="_blank" rel="noopener">GitHub 上的 good-first-issue 主題</a></li>
</ul>

<h3>原始教材</h3>
<p>本課程改寫自 <a href="https://github.com/firstcontributions/first-contributions" target="_blank" rel="noopener">firstcontributions/first-contributions</a>（MIT 授權）。感謝原作者與所有貢獻者。</p>
`,
    quiz: [],
  },
];

/* 指令速查表 */
window.CHEATSHEET = [
  { group: "設定", items: [
    ["git config --global user.name \"名字\"", "設定作者名字"],
    ["git config --global user.email \"信箱\"", "設定作者 Email"],
    ["git config --list", "查看所有設定"],
  ]},
  { group: "開始", items: [
    ["git clone 網址", "下載儲存庫到電腦"],
    ["git init", "把目前資料夾變成 Git 儲存庫"],
    ["git remote -v", "查看遠端網址"],
    ["git remote add upstream 網址", "新增名為 upstream 的遠端"],
  ]},
  { group: "日常", items: [
    ["git status", "查看目前狀態"],
    ["git add 檔名", "放進暫存區"],
    ["git add .", "把所有修改放進暫存區"],
    ["git commit -m \"訊息\"", "建立存檔點"],
    ["git push", "上傳到遠端"],
    ["git pull", "下載並合併遠端的更新"],
    ["git log --oneline", "簡短查看提交紀錄"],
    ["git diff", "查看還沒 add 的修改內容"],
  ]},
  { group: "分支", items: [
    ["git branch", "列出分支"],
    ["git switch -c 名稱", "建立並切換分支"],
    ["git switch 名稱", "切換分支"],
    ["git merge 名稱", "合併分支到目前分支"],
    ["git branch -d 名稱", "刪除已合併的分支"],
    ["git push origin --delete 名稱", "刪除遠端分支"],
  ]},
  { group: "反悔", items: [
    ["git restore 檔名", "放棄檔案尚未 add 的修改"],
    ["git restore --staged 檔名", "把檔案移出暫存區"],
    ["git commit --amend", "修改最後一次 commit"],
    ["git reset HEAD~1", "撤銷最後一次 commit，保留修改"],
    ["git revert 編號", "新增一個 commit 抵銷指定 commit"],
    ["git reflog", "查看 HEAD 移動紀錄（救命用）"],
  ]},
  { group: "暫存", items: [
    ["git stash", "收起目前修改"],
    ["git stash list", "列出暫存"],
    ["git stash pop", "拿出最新暫存"],
  ]},
  { group: "進階", items: [
    ["git rebase main", "把目前分支接到 main 最新進度之後"],
    ["git rebase -i HEAD~3", "互動式整理最近 3 個 commit"],
    ["git cherry-pick 編號", "複製指定 commit 到目前分支"],
    ["git push --force-with-lease", "較安全的強制推送"],
  ]},
];

/* 名詞表 */
window.GLOSSARY = [
  ["儲存庫 Repository", "一個專案資料夾，加上 Git 記錄的完整修改歷史。"],
  ["提交 Commit", "一個存檔點，記錄誰在何時改了什麼。"],
  ["分支 Branch", "一條獨立的修改路線，不影響其他分支。"],
  ["HEAD", "「你目前所在位置」的指標，通常指向目前分支最新的 commit。"],
  ["暫存區 Staging Area", "commit 前的準備區，用 git add 放東西進去。"],
  ["工作目錄 Working Directory", "你在電腦上實際看到、正在編輯的檔案。"],
  ["遠端 Remote", "放在網路上的儲存庫，例如 GitHub 上的那份。"],
  ["origin", "clone 時 Git 自動替來源遠端取的預設名字。"],
  ["upstream", "習慣上指你 fork 來源的原專案。"],
  ["分叉 Fork", "在 GitHub 上把別人的儲存庫複製一份到你的帳號。"],
  ["複製 Clone", "把遠端儲存庫下載到你的電腦。"],
  ["推送 Push", "把本機的 commit 上傳到遠端。"],
  ["拉取 Pull", "從遠端下載更新並合併到本機（= fetch + merge）。"],
  ["抓取 Fetch", "從遠端下載更新，但先不合併。"],
  ["合併 Merge", "把一個分支的修改整合進另一個分支。"],
  ["合併請求 Pull Request（PR）", "請專案維護者把你分支的修改合併進去的請求，也是討論區。"],
  ["合併衝突 Merge Conflict", "兩邊改了同一處，Git 無法自動決定，需要人工處理。"],
  ["重新定基 Rebase", "把你的 commit 重新套用到另一個基準點之後。"],
  ["Squash", "把多個 commit 壓成一個。"],
  ["Stash", "把尚未 commit 的修改暫時收起來。"],
  ["Issue", "GitHub 上回報問題或提出建議的地方。"],
  ["維護者 Maintainer", "負責審核與合併貢獻的專案管理者。"],
];
