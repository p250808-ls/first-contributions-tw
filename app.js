/* 畫面：依網址 hash 顯示首頁、課程、速查表、名詞表 */
(function () {
  const { PARTS, LESSONS, CHEATSHEET, GLOSSARY, Rules } = window;
  const store = Rules.makeStore(window.localStorage);
  let done = store.load();

  const $ = (sel, el = document) => el.querySelector(sel);
  const main = $("#main");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const partOf = (id) => PARTS.find((p) => p.id === id);
  const lessonNo = (l) => LESSONS.filter((x) => x.part === l.part).indexOf(l) + 1;

  /* ── 小提示 ── */
  const toastEl = document.createElement("div");
  toastEl.className = "toast";
  document.body.appendChild(toastEl);
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1600);
  }
  function copy(text) {
    navigator.clipboard.writeText(text).then(() => toast("已複製"), () => toast("複製失敗，請手動選取"));
  }

  /* ── 側邊欄與進度 ── */
  function renderNav() {
    $("#chapterNav").innerHTML = PARTS.map((p) => `
      <div class="nav-group"><span class="no">${p.no}</span>${esc(p.title)}</div>
      <ul>${LESSONS.filter((l) => l.part === p.id).map((l) => `
        <li><a href="#${l.id}" data-id="${l.id}" class="${done.includes(l.id) ? "done" : ""}">
          <span class="num">${done.includes(l.id) ? "✓" : lessonNo(l)}</span>${esc(l.title)}</a></li>`).join("")}
      </ul>`).join("");
  }
  function renderProgress() {
    const p = Rules.progress(done, LESSONS);
    $("#progressFill").style.width = p.percent + "%";
    $("#progressText").textContent = `${p.count} / ${p.total} 課`;
  }
  function highlightNav(id) {
    document.querySelectorAll(".sidebar a").forEach((a) => a.classList.toggle("active", a.dataset.id === id));
    const active = $(".sidebar a.active");
    if (active) active.scrollIntoView({ block: "nearest" });
  }
  function setDone(id, value) {
    done = Rules.toggleDone(done, id, value);
    store.save(done);
    renderNav();
    renderProgress();
  }

  /* ── 程式碼區塊加上複製按鈕 ── */
  function enhanceCode(root) {
    root.querySelectorAll("pre").forEach((pre) => {
      if (pre.classList.contains("ascii")) return;
      const btn = document.createElement("button");
      btn.className = "copy-btn";
      btn.textContent = "複製";
      btn.addEventListener("click", () => copy(pre.querySelector("code").innerText.trim()));
      pre.appendChild(btn);
    });
  }

  /* ── 首頁 ── */
  function renderHome() {
    const p = Rules.progress(done, LESSONS);
    const nextLesson = LESSONS.find((l) => !done.includes(l.id)) || LESSONS[0];
    main.innerHTML = `
      <div class="page">
        <section class="hero">
          <div class="eyebrow">Git × GitHub × 開源 新手入門</div>
          <h1>第一次參與開源</h1>
          <p>從「Git 是什麼」開始，一步步完成你人生第一個 Pull Request。全部用白話中文說明，每課附小測驗，進度自動記錄。</p>
          <div class="actions">
            <a class="btn" href="#${nextLesson.id}">${p.count ? "繼續學習：" + esc(nextLesson.title) : "開始學習 →"}</a>
            <a class="btn ghost" href="#first-overview">直接看六個步驟</a>
          </div>
          <p class="result-line">共 ${LESSONS.length} 課・已完成 ${p.count} 課（${p.percent}%）</p>
        </section>
        <div class="parts">
          ${PARTS.map((part) => {
            const ls = LESSONS.filter((l) => l.part === part.id);
            const c = ls.filter((l) => done.includes(l.id)).length;
            return `<a class="part-card" href="#${ls[0].id}">
              <div class="no">${part.no}</div>
              <h3>${esc(part.title)}</h3>
              <p>${esc(part.desc)}</p>
              <div class="mini-bar"><span style="width:${Math.round((c / ls.length) * 100)}%"></span></div>
              <small>${c} / ${ls.length} 課完成</small>
            </a>`;
          }).join("")}
        </div>
      </div>`;
  }

  /* ── 課程頁 ── */
  function renderLesson(l) {
    const part = partOf(l.part);
    const { prev, next } = Rules.neighbours(LESSONS, l.id);
    const isDone = done.includes(l.id);
    main.innerHTML = `
      <article class="page">
        <div class="eyebrow">單元 ${part.no}・${esc(part.title)}</div>
        <h1>${esc(l.title)}</h1>
        <p class="lead">${esc(l.summary)}</p>
        <div class="meta">⏱ 約 ${l.time} 分鐘${isDone ? '<span class="badge">✓ 已完成</span>' : ""}</div>
        <div class="content">${l.body}</div>
        <section class="quiz" id="quiz"></section>
        <nav class="pager">
          ${prev ? `<a href="#${prev.id}"><small>← 上一課</small>${esc(prev.title)}</a>` : "<span></span>"}
          ${next ? `<a class="next" href="#${next.id}"><small>下一課 →</small>${esc(next.title)}</a>` : `<a class="next" href="#home"><small>全部讀完了！</small>回到首頁 🎉</a>`}
        </nav>
      </article>`;
    enhanceCode(main);
    renderQuiz(l);
  }

  function renderQuiz(l) {
    const box = $("#quiz");
    const quiz = l.quiz || [];
    const answers = quiz.map(() => null);
    let checked = false;

    function draw() {
      const g = Rules.gradeQuiz(quiz, answers);
      const isDone = done.includes(l.id);
      box.innerHTML = `
        <h2>${quiz.length ? "✍️ 小測驗" : "✅ 讀完了嗎？"}</h2>
        ${quiz.length ? `<p class="result-line">共 ${quiz.length} 題，全部答對就能標記完成。</p>` : ""}
        ${quiz.map((item, qi) => `
          <div class="q">
            <div class="q-title">${qi + 1}. ${esc(item.q)}</div>
            ${item.options.map((o, oi) => {
              let cls = "";
              if (checked) {
                if (oi === item.answer && answers[qi] === oi) cls = "right";
                else if (answers[qi] === oi) cls = "wrong";
              } else if (answers[qi] === oi) cls = "picked";
              return `<button class="opt ${cls}" data-q="${qi}" data-o="${oi}" ${checked && g.results[qi].correct ? "disabled" : ""}>${String.fromCharCode(65 + oi)}. ${esc(o)}</button>`;
            }).join("")}
            ${checked ? `<div class="explain ${g.results[qi].correct ? "ok" : "no"}">${g.results[qi].correct ? "✓ 答對了！" : "✗ 再想想看。"}${g.results[qi].correct ? esc(item.explain) : ""}</div>` : ""}
          </div>`).join("")}
        <div class="actions">
          ${quiz.length && !(checked && g.allCorrect) ? `<button class="btn" id="checkBtn" ${g.allAnswered ? "" : "disabled"}>對答案</button>` : ""}
          ${checked && quiz.length ? `<span class="result-line">答對 ${g.correct} / ${g.total} 題${g.allCorrect ? " 🎉" : "，錯的題目可以重選"}</span>` : ""}
          ${!quiz.length || (checked && g.allCorrect) || isDone
            ? `<button class="btn ${isDone ? "ghost" : "ok"}" id="doneBtn">${isDone ? "取消完成標記" : "✓ 標記為已完成"}</button>`
            : ""}
        </div>`;

      box.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => {
        const qi = +b.dataset.q;
        answers[qi] = +b.dataset.o;
        draw();
      }));
      const check = $("#checkBtn", box);
      if (check) check.addEventListener("click", () => { checked = true; draw(); });
      const doneBtn = $("#doneBtn", box);
      if (doneBtn) doneBtn.addEventListener("click", () => {
        const nowDone = !done.includes(l.id);
        setDone(l.id, nowDone);
        toast(nowDone ? "太棒了，已完成這一課！" : "已取消完成標記");
        $(".meta").innerHTML = `⏱ 約 ${l.time} 分鐘${nowDone ? '<span class="badge">✓ 已完成</span>' : ""}`;
        highlightNav(l.id);
        draw();
      });
    }
    draw();
  }

  /* ── 速查表 ── */
  function renderCheatsheet() {
    main.innerHTML = `
      <div class="page">
        <div class="eyebrow">工具</div>
        <h1>📋 指令速查表</h1>
        <p class="lead">常用 Git 指令一頁看完。點一下指令就能複製。</p>
        <input class="filter" id="cheatFilter" placeholder="篩選，例如：分支、stash、刪除" aria-label="篩選指令">
        <div id="cheatList"></div>
      </div>`;
    const list = $("#cheatList");
    function draw(q) {
      q = (q || "").trim().toLowerCase();
      list.innerHTML = CHEATSHEET.map((g) => {
        const items = g.items.filter(([c, d]) => !q || c.toLowerCase().includes(q) || d.toLowerCase().includes(q) || g.group.includes(q));
        if (!items.length) return "";
        return `<div class="cheat-group"><h2>${esc(g.group)}</h2>
          ${items.map(([c, d]) => `<div class="cheat-row"><code title="點一下複製">${esc(c)}</code><span>${esc(d)}</span></div>`).join("")}</div>`;
      }).join("") || `<p class="result-line">找不到符合的指令。</p>`;
      list.querySelectorAll(".cheat-row code").forEach((c) => c.addEventListener("click", () => copy(c.textContent)));
    }
    $("#cheatFilter").addEventListener("input", (e) => draw(e.target.value));
    draw("");
  }

  /* ── 名詞表 ── */
  function renderGlossary() {
    main.innerHTML = `
      <div class="page">
        <div class="eyebrow">工具</div>
        <h1>📖 名詞表</h1>
        <p class="lead">看到不懂的詞，來這裡查。</p>
        <div class="content"><table>
          <tr><th style="width:38%">名詞</th><th>白話解釋</th></tr>
          ${GLOSSARY.map(([t, d]) => `<tr><td><b>${esc(t)}</b></td><td>${esc(d)}</td></tr>`).join("")}
        </table></div>
      </div>`;
  }

  /* ── 路由 ── */
  function route() {
    const id = decodeURIComponent(location.hash.slice(1)) || "home";
    const lesson = LESSONS.find((l) => l.id === id);
    if (lesson) { renderLesson(lesson); document.title = lesson.title + "｜第一次參與開源"; }
    else if (id === "cheatsheet") { renderCheatsheet(); document.title = "指令速查表｜第一次參與開源"; }
    else if (id === "glossary") { renderGlossary(); document.title = "名詞表｜第一次參與開源"; }
    else { renderHome(); document.title = "第一次參與開源：Git 與 GitHub 中文教學"; }
    highlightNav(id);
    document.body.classList.remove("nav-open");
    window.scrollTo(0, 0);
  }

  /* ── 搜尋 ── */
  const input = $("#searchInput");
  const results = $("#searchResults");
  let activeIndex = -1;
  function drawSearch() {
    const hits = Rules.search(LESSONS, input.value);
    activeIndex = -1;
    if (!input.value.trim()) { results.hidden = true; return; }
    results.hidden = false;
    results.innerHTML = hits.length
      ? hits.map((h) => `<a href="#${h.lesson.id}"><b>${esc(h.lesson.title)}</b><small>${esc(h.snippet)}</small></a>`).join("")
      : `<div class="empty">找不到「${esc(input.value)}」，換個關鍵字試試。</div>`;
  }
  input.addEventListener("input", drawSearch);
  input.addEventListener("focus", drawSearch);
  input.addEventListener("keydown", (e) => {
    const links = [...results.querySelectorAll("a")];
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!links.length) return;
      activeIndex = (activeIndex + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
      links.forEach((a, i) => a.classList.toggle("active", i === activeIndex));
    } else if (e.key === "Enter" && links.length) {
      location.hash = links[Math.max(activeIndex, 0)].getAttribute("href");
      closeSearch();
    } else if (e.key === "Escape") closeSearch();
  });
  results.addEventListener("click", (e) => { if (e.target.closest("a")) closeSearch(); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".search")) results.hidden = true; });
  function closeSearch() { results.hidden = true; input.value = ""; input.blur(); }
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement.tagName !== "INPUT") { e.preventDefault(); input.focus(); }
  });

  /* ── 其他按鈕 ── */
  $("#menuBtn").addEventListener("click", () => document.body.classList.toggle("nav-open"));
  $("#backdrop").addEventListener("click", () => document.body.classList.remove("nav-open"));
  const themeBtn = $("#themeBtn");
  function syncThemeIcon() { themeBtn.textContent = document.documentElement.dataset.theme === "dark" ? "☀️" : "🌙"; }
  themeBtn.addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("fc-tw-theme", t); } catch (e) {}
    syncThemeIcon();
  });
  $("#resetBtn").addEventListener("click", () => {
    if (!confirm("確定要清除所有學習進度嗎？")) return;
    done = [];
    store.save(done);
    renderNav();
    renderProgress();
    route();
    toast("進度已清除");
  });

  syncThemeIcon();
  renderNav();
  renderProgress();
  window.addEventListener("hashchange", route);
  route();
})();
