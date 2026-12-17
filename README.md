# Jay 的个人博客

[首页](https://ikunlive.github.io/) · [文章归档](https://ikunlive.github.io/archive/) · [关于我](https://ikunlive.github.io/about/) · [RSS 订阅](https://ikunlive.github.io/rss.xml)

我在这里记录人工智能、软件开发和机器人实验中的问题与思考。写下这些笔记，方便日后回头看，也让遇到相同问题的人有个起点。

## 从这里读起

[从预测语言到预测世界](https://ikunlive.github.io/posts/from-language-to-world-models/)

预测下一个词，和预测机械臂碰到水杯后会发生什么，有多大区别？这篇文章从黑白棋讲起，讨论语言模型、JEPA 与世界模型如何帮助机器理解环境、规划行动。

## 发布文章

1. 在 [content](./content/) 目录选择 **Add file → Create new file**，或直接打开已有文章进行编辑。
2. 新文章使用小写英文、数字和连字符命名，例如 `robot-notes.md`。复制下方模板，修改日期并写入正文。
3. 选择 **Commit changes**，提交到 `main`。[GitHub Actions](https://github.com/IKUNlive/ikunlive.github.io/actions) 会自动构建和发布。部署成功后，在[归档](https://ikunlive.github.io/archive/)查看文章。

```markdown
---
title: "机械臂抓取实验笔记"
description: "记录一次抓取失败的原因和调整过程。"
pubDate: 2026-12-17
tags: ["机器人", "实验笔记"]
draft: false
---

## 实验目标

在这里写正文。
```

- **网址**由文件名决定。例如 `robot-notes.md` 对应 `/posts/robot-notes/`。改标题时保留文件名，旧链接就能继续使用。
- **图片**放在 `public/images/`，正文用 `![机械臂抓取位置](/images/grasp.webp)` 引用。
- **草稿**设置 `draft: true` 后不会出现在网站和 RSS 中。仓库公开，私人草稿请放在本地已被 Git 忽略的 `drafts/`，并另外备份。
- **日期**用于排序。填写未来日期不会延迟发布。

## 本地开发

本站使用 Next.js、TypeScript 和原生 CSS。Markdown 和代码高亮在构建时处理，阅读正文无需 JavaScript、数据库或独立后端。

使用 Node.js 22.18 或更新的 LTS 版本。首次运行以下命令，随后打开 [localhost:3000](http://localhost:3000/)。

```sh
git clone https://github.com/IKUNlive/ikunlive.github.io.git
cd ikunlive.github.io
npm install
npm run dev
```

本地写作前先用 `git pull --ff-only` 同步网页端的修改。预览完成后停止开发服务器，按实际文件名提交文章和配图。

```sh
npm run build
git add content/robot-notes.md
git commit -m "发布机械臂抓取实验笔记"
git push
```

## 维护与备份

| 任务 | 位置或命令 |
| --- | --- |
| 修改页面与排版 | [pages](./pages/) · [styles/site.css](./styles/site.css) |
| 检查文章解析规则 | [lib/posts.ts](./lib/posts.ts) |
| 更新 RSS、站点地图和 robots.txt | `npm run feeds`，正式构建时自动执行 |
| 修改域名 | [lib/site.ts](./lib/site.ts) |
| 查看部署流程 | [pages.yml](./.github/workflows/pages.yml) |

`npm run build` 会检查站内链接和订阅内容，并将静态网站输出到 `out/`。迁移时，把该目录的内容放到新主机的网站根目录。

在仓库中运行 `git bundle create ../jay-blog.bundle --all` 可备份已提交的 Git 历史。将备份另存到其他设备，恢复时运行 `git clone jay-blog.bundle restored-blog`。
