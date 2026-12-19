# 🌱 第一次參與開源：Git 與 GitHub 中文教學

給初學者的繁體中文互動教學網站：從「Git 是什麼」開始，一步步完成第一個 Pull Request。

**網站：** https://p250808-ls.github.io/first-contributions-tw/

## 內容

| 單元 | 主題 |
| --- | --- |
| 01 基礎觀念 | 開源、Git 與 GitHub、安裝、設定 |
| 02 第一次貢獻 | Fork → Clone → Branch → Commit → Push → Pull Request |
| 03 不用指令也行 | GitHub Desktop、VS Code、GitHub CLI |
| 04 日常情境 | log、amend、reset、revert、stash、.gitignore、同步 fork… |
| 05 進階技巧 | 合併衝突、rebase vs merge、squash、Gitflow |
| 06 程式以外 | 不寫程式也能做的貢獻、延伸資源 |

另外有「指令速查表」（點一下就複製）和「名詞表」。

## 功能

- 每課附小測驗，全部答對才能標記完成
- 進度存在瀏覽器（localStorage），頂端有進度條
- 全站搜尋（按 `/` 快速聚焦）
- 深色模式、手機版選單
- 程式碼區塊一鍵複製

## 檔案結構

| 檔案 | 用途 |
| --- | --- |
| `content/lessons.js` | 課程文字資料（只有內容） |
| `rules.js` | 規則：進度、測驗評分、搜尋（不碰畫面） |
| `app.js` | 畫面：顯示頁面與互動 |
| `style.css` | 外觀 |
| `tests/site.test.js` | 自動檢查（`npm test`） |

純 HTML/CSS/JS，不需要建置，GitHub Pages 直接從 `main` 分支發佈。

## 來源與授權

內容改寫自 [firstcontributions/first-contributions](https://github.com/firstcontributions/first-contributions)（MIT 授權），MIT 授權釋出。
