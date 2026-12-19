/*
 * 規則：進度、測驗評分、搜尋、上一課／下一課。
 * 這個檔案不碰畫面（不使用 document），方便單獨測試。
 */
(function (root) {
  const KEY = "fc-tw-done";

  function makeStore(storage) {
    return {
      load() {
        try {
          const raw = storage && storage.getItem(KEY);
          const list = raw ? JSON.parse(raw) : [];
          return Array.isArray(list) ? list : [];
        } catch (e) {
          return [];
        }
      },
      save(list) {
        try { storage && storage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* 無痕模式等情況 */ }
      },
    };
  }

  const Rules = {
    KEY,
    makeStore,

    /** 標記或取消完成，回傳新的清單（不改原清單） */
    toggleDone(list, id, done) {
      const set = new Set(list);
      if (done) set.add(id); else set.delete(id);
      return Array.from(set);
    },

    /** 進度百分比（只計算存在的課程，避免舊資料灌水） */
    progress(list, lessons) {
      const ids = new Set(lessons.map((l) => l.id));
      const count = list.filter((id) => ids.has(id)).length;
      return { count, total: lessons.length, percent: lessons.length ? Math.round((count / lessons.length) * 100) : 0 };
    },

    /** 測驗評分：answers 是每題選的索引（未作答為 null） */
    gradeQuiz(quiz, answers) {
      const results = quiz.map((item, i) => ({
        answered: answers[i] !== null && answers[i] !== undefined,
        correct: answers[i] === item.answer,
      }));
      const correct = results.filter((r) => r.correct).length;
      return { results, correct, total: quiz.length, allCorrect: correct === quiz.length, allAnswered: results.every((r) => r.answered) };
    },

    /** 上一課與下一課 */
    neighbours(lessons, id) {
      const i = lessons.findIndex((l) => l.id === id);
      return { prev: i > 0 ? lessons[i - 1] : null, next: i >= 0 && i < lessons.length - 1 ? lessons[i + 1] : null };
    },

    /** 把 HTML 轉成純文字，供搜尋用 */
    plainText(html) {
      return String(html).replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ");
    },

    /** 搜尋：標題命中排前面，內文命中次之，回傳最多 limit 筆 */
    search(lessons, query, limit = 12) {
      const q = String(query || "").trim().toLowerCase();
      if (!q) return [];
      const hits = [];
      for (const l of lessons) {
        const title = l.title.toLowerCase();
        const text = Rules.plainText(l.summary + " " + l.body);
        const lower = text.toLowerCase();
        let score = 0;
        if (title.includes(q)) score += 10;
        const at = lower.indexOf(q);
        if (at >= 0) score += 3;
        if (!score) continue;
        const start = Math.max(0, at - 20);
        const snippet = at >= 0 ? (start > 0 ? "…" : "") + text.slice(start, at + q.length + 40).trim() + "…" : l.summary;
        hits.push({ lesson: l, score, snippet });
      }
      return hits.sort((a, b) => b.score - a.score).slice(0, limit);
    },
  };

  if (typeof module !== "undefined" && module.exports) module.exports = Rules;
  else root.Rules = Rules;
})(typeof window !== "undefined" ? window : globalThis);
