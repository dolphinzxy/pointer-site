# Pointer 的个人网站

使用 Astro 构建的个人学习网站，记录课程笔记、学习经历和项目实践。

## 本地运行

```powershell
npm install
npm run dev
```

开发服务器默认地址为 `http://localhost:4321/`。

## 添加课程笔记

在 `src/content/notes/` 中新建 Markdown 文件，例如
`src/content/notes/data-structures.md`，并添加以下 frontmatter：

```yaml
---
title: 数据结构期末复习
description: 课程知识结构与复习提纲
pubDate: 2026-12-08
course: 数据结构
tags:
  - 数据结构
  - 期末复习
---
```

保存后会自动生成 `/notes/data-structures/` 页面，并出现在首页和课程笔记列表中。

## 构建

```powershell
npm run build
npm run preview
```

构建产物位于 `dist/`。部署前请把 `astro.config.mjs` 中的 `site` 改为最终的网站域名。

更完整的修改说明见 [使用说明.md](./使用说明.md)。

## 部署到 Cloudflare Pages

项目已连接 Cloudflare Pages 项目 `pointer-site`。修改内容后执行：

```powershell
npm run deploy
```

生产地址：

```text
https://pointer-site-7di.pages.dev
```
