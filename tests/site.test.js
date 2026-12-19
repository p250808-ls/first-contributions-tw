// 執行方式：node --test tests/
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const Rules = require("../rules.js");

// 載入課程資料
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../content/lessons.js"), "utf8"), ctx);
const { PARTS, LESSONS, CHEATSHEET, GLOSSARY } = ctx.window;

test("每一課都有必要欄位，而且 id 不重複", () => {
  const ids = new Set();
  for (const l of LESSONS) {
    for (const k of ["id", "part", "title", "summary", "body"]) assert.ok(l[k], `${l.id} 缺少 ${k}`);
    assert.ok(!ids.has(l.id), `id 重複：${l.id}`);
    ids.add(l.id);
    assert.ok(PARTS.some((p) => p.id === l.part), `${l.id} 的單元不存在`);
  }
  assert.ok(!ids.has("home") && !ids.has("cheatsheet") && !ids.has("glossary"), "課程 id 不可和系統頁面同名");
});

test("每個單元至少有一課", () => {
  for (const p of PARTS) assert.ok(LESSONS.some((l) => l.part === p.id), `${p.title} 沒有課程`);
});

test("測驗的正確答案都在選項範圍內", () => {
  for (const l of LESSONS) {
    for (const q of l.quiz || []) {
      assert.ok(q.options.length >= 2, `${l.id}：選項太少`);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${l.id}：答案超出範圍「${q.q}」`);
      assert.ok(q.explain, `${l.id}：缺少解說`);
    }
  }
});

test("課程內的站內連結都指向存在的頁面", () => {
  const ok = new Set([...LESSONS.map((l) => l.id), "home", "cheatsheet", "glossary"]);
  for (const l of LESSONS) {
    for (const m of l.body.matchAll(/href="#([^"]+)"/g)) assert.ok(ok.has(m[1]), `${l.id} 連到不存在的 #${m[1]}`);
  }
});

test("速查表與名詞表有內容", () => {
  assert.ok(CHEATSHEET.length > 0 && CHEATSHEET.every((g) => g.items.length > 0));
  assert.ok(GLOSSARY.length > 0);
});

test("測驗評分：全對、部分對、未作答", () => {
  const quiz = [{ answer: 1 }, { answer: 0 }];
  assert.deepStrictEqual(
    [Rules.gradeQuiz(quiz, [1, 0]).allCorrect, Rules.gradeQuiz(quiz, [1, 0]).correct],
    [true, 2]
  );
  const partial = Rules.gradeQuiz(quiz, [1, 1]);
  assert.strictEqual(partial.correct, 1);
  assert.strictEqual(partial.allCorrect, false);
  assert.strictEqual(Rules.gradeQuiz(quiz, [1, null]).allAnswered, false);
});

test("進度：標記完成、取消、忽略已不存在的課", () => {
  let list = Rules.toggleDone([], "a", true);
  list = Rules.toggleDone(list, "a", true);
  assert.deepStrictEqual(list, ["a"]);
  assert.deepStrictEqual(Rules.toggleDone(list, "a", false), []);
  const p = Rules.progress(["a", "ghost"], [{ id: "a" }, { id: "b" }]);
  assert.deepStrictEqual(p, { count: 1, total: 2, percent: 50 });
});

test("進度存取：壞掉的資料不會讓網站壞掉", () => {
  const fake = { data: { [Rules.KEY]: "{壞掉" }, getItem(k) { return this.data[k]; }, setItem(k, v) { this.data[k] = v; } };
  const store = Rules.makeStore(fake);
  assert.deepStrictEqual(store.load(), []);
  store.save(["x"]);
  assert.deepStrictEqual(store.load(), ["x"]);
});

test("上一課／下一課", () => {
  const n = Rules.neighbours(LESSONS, LESSONS[0].id);
  assert.strictEqual(n.prev, null);
  assert.strictEqual(n.next.id, LESSONS[1].id);
  assert.strictEqual(Rules.neighbours(LESSONS, LESSONS.at(-1).id).next, null);
});

test("搜尋：中文關鍵字找得到，標題命中排前面", () => {
  const hits = Rules.search(LESSONS, "衝突");
  assert.ok(hits.length > 0);
  assert.strictEqual(hits[0].lesson.id, "merge-conflicts");
  assert.strictEqual(Rules.search(LESSONS, "stash")[0].lesson.id, "stash");
  assert.deepStrictEqual(Rules.search(LESSONS, "   "), []);
});
