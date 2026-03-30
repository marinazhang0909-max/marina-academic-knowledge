# 学术知识库网站

这是基于 Next.js 构建的学术知识管理网站，支持从 Markdown 文件自动生成课程页面。

## 项目结构

```
marina-academic-knowledge/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 全局布局
│   ├── page.tsx           # 首页（课程列表）
│   └── course/[id]/       # 课程详情页
├── content/               # Markdown 内容文件
│   └── strategy-management.md
├── lib/                   # 工具函数
│   └── courses.ts        # 课程数据处理
├── package.json
├── tsconfig.json
└── next.config.js
```

## 快速开始

### 安装依赖

```bash
cd marina-academic-knowledge
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
```

## 如何添加课程

在 `content/` 目录下创建新的 Markdown 文件，格式如下：

```markdown
---
title: 课程名称
teacher: 授课教师
semester: 2026春季
tags:
  - 标签1
  - 标签2
summary: 课程简介
---

## 课程概述（可选）

课程简介内容...

## 课堂总结

### 某一课的内容

内容...

## 核心概念

### 概念名称

内容...

## 延伸阅读

推荐文献...

## 自我反思

学习收获...
```

## 部署到 Vercel

1. 将代码推送到 GitHub
2. 在 Vercel 导入项目
3. 自动部署完成

## 从飞书同步内容

目前需要手动复制飞书文档内容到 Markdown 文件中。未来可以：

1. 飞书文档 → 导出为 Markdown
2. 脚本自动同步飞书文档到 content 目录
3. Git 提交，Vercel 自动更新

## 下一步

- [ ] 配置 Git 仓库
- [ ] 部署到 Vercel
- [ ] 设置飞书同步脚本
- [ ] 添加更多课程内容
