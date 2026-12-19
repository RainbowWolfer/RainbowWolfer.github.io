---
title: My Space
year: 2022
kind: app
status: archived
featured: true
order: 3
emoji: 📱
accent: '#3ddc84'
summary:
  en: My university graduation project — a social sharing platform with an Android app (Kotlin), a Go backend server and an admin client. Archived now, with the live server offline.
  zh: 我的大学毕业设计作品 —— 一套包含 Android 客户端（Kotlin）、Go 服务端与管理端的社交分享系统。现已归档不再维护，线上服务器也已停运。
description:
  en: Built as my undergraduate thesis project in 2022. Beyond the Android app (multi-photo posts, comments, reposts, collections, drafts and direct messages), I also wrote the REST & MySQL backend in Go and a companion management client for moderation (private repo). The code remains open-source as an archive, though the backend server is no longer running.
  zh: 2022 年做的本科毕业设计。除了支持多图发帖、评论转发、收藏夹、草稿箱与好友私信的 Android 客户端外，还配套编写了基于 Go + MySQL 的后端服务以及专门的后台管理端（管理端仓库未公开）。项目早已停止维护、服务器也不再运行，源码留作毕设归档纪念。
stack: [Kotlin, Android, Go, MySQL, Room, Protobuf]
repo: https://github.com/RainbowWolfer/My-Space
repoLabel: { en: Android App, zh: 安卓端源码 }
links:
  - label: { en: Go Server, zh: Go 服务端源码 }
    url: https://github.com/RainbowWolfer/MySpaceGoServer
    icon: github
    primary: false
  - label: { en: Release (APK), zh: 历史发布版 (APK) }
    url: https://github.com/RainbowWolfer/My-Space/releases/tag/v1.0.0.0
    icon: download
    primary: false
cover: ../../assets/projects/my-space/showcase.png
coverAlt:
  en: Three screens from My Space showing the photo feed, post comments and new post composer
  zh: My Space 的三个界面：图片动态流、帖子详情与发帖编辑页
---
