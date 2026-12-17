# Jay 的工程筆記

採用 Next.js Pages Router、TypeScript、原生 CSS。建置時讀取 Markdown，正式頁面只使用 HTML、CSS 和靜態資源。預設部署於網域根目錄。

## 本機開發

安裝 Node.js 22 LTS 後，在專案根目錄執行以下指令。第一次連網安裝後，將 package-lock.json 一併提交。之後可改用 npm ci 還原環境。

```sh
npm install
npm run dev
```

開啟 http://localhost:3000/ 。執行 `npm run build` 會輸出 out/ 並檢查文章、資源與連結。可用 `python -m http.server 8080 --bind 127.0.0.1 --directory out` 預覽正式版。

## 發文

在 content/ 新增 my-first-post.md，檔名用小寫英文、數字和連字號。發布後保留檔名以維持網址。下方日期為示例。

```md
---
title: 我的第一篇筆記
date: 2026-12-17
topic: 開發
summary: 記下今天解決的問題。
---

## 問題

正文可以用 Markdown 表格、清單和程式碼區塊。
```

圖片放在 public/images/，引用方式為 `![說明](/images/example.webp)`。僅提交可信任的文章，Markdown 允許內嵌 HTML。content/ 的所有文章都會發布，未來日期也一樣。草稿放在已忽略的 drafts/，另行備份。請勿將私密內容放入公開倉庫或 public/。

```sh
npm run build
git add content public
git commit -m "Publish a note"
git push
```

## 上線與備份

使用 IKUNlive/ikunlive.github.io，於 Settings → Pages 選 GitHub Actions。首次推送用 `git push -u origin main`。之後 main 更新時自動建置，失敗時到 Actions 查看紀錄。變更帳號時一併修改 pages/_app.tsx 的 GitHub 連結。

保留整個 Git 倉庫和圖片。在專案目錄執行 `git bundle create ../jay-blog.bundle --all` 備份已提交的歷史，並將備份移至另一台裝置。使用 `git clone jay-blog.bundle restored-blog` 還原。可另存 out/ 隨時搬到其他靜態主機根目錄。
