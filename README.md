# Jay 的个人博客

Next.js、TypeScript、原生 CSS，静态导出到 GitHub Pages。线上阅读无需 JavaScript。
首页显示最近 12 篇，归档按年份列出全部文章。文章链接保持 /posts/文件名/。

## 写文章

在 content/ 下创建 my-first-post.md。文件名使用小写英文、数字和连字符，发布后保持不变。

```markdown
---
title: "第一篇笔记"
description: "用一段话概括这篇文章。"
pubDate: 2026-12-17
tags: ["技术", "学习"]
draft: false
---

## 起点

正文使用标准 Markdown，代码块标明语言即可高亮。
```

旧格式 date、summary、topic 仍然可用。繁体文章可加 lang: zh-Hant。
图片保存到 public/images/，写作 `![图片说明](/images/example.webp)`。
只提交可信内容，Markdown 支持原始 HTML。draft: true 会排除网页和订阅输出，但公开仓库仍能看到文件。私人草稿放在 drafts/ 并另外备份。日期不用于定时发布。

## 预览与发布

使用 Node.js 22.18 或更新的 LTS 版本。首次从 GitHub 克隆项目并安装依赖。

```sh
git clone https://github.com/IKUNlive/ikunlive.github.io.git
cd ikunlive.github.io
npm install
npm run dev
```

打开 http://localhost:3000/ 。开发期间修改内容后可用 npm run feeds 刷新订阅。
停止开发服务器，再运行以下命令。替换成实际文件名。

```sh
npm run build
git add content/my-first-post.md
git commit -m "Publish note"
git push
```

有图片时一并提交。main 更新后由 GitHub Actions 自动构建并发布。也可直接在 GitHub 编辑 content/ 中的文件。
构建时自动生成 RSS、sitemap 和 robots.txt，检查站内链接、规范网址和脚本。可运行
`python -m http.server 8080 --bind 127.0.0.1 --directory out` 检查静态成品。

## 迁移与备份

修改域名时同步更新 lib/site.ts，静态主机根目录使用 out/ 的内容。
执行 `git bundle create ../jay-blog.bundle --all` 备份已提交历史，另存到其他设备。
恢复使用 `git clone jay-blog.bundle restored-blog`。
