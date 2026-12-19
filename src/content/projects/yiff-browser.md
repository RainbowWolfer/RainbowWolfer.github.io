---
title: Yiff Browser
year: 2024
ongoing: true
kind: app
status: active
featured: true
order: 1
emoji: 🌈
accent: '#5c9dff'
summary:
  en: A fast, keyboard-first Windows desktop browser for furry art and animation sites — the spiritual successor of my UWP app, rebuilt from scratch with .NET 10 and WPF.
  zh: 一款快速、全键盘优先的 Windows 兽图与动画站点桌面浏览器 —— 我那款 UWP 应用的精神续作，用 .NET 10 和 WPF 从零重写。
description:
  en: I wanted a browser that feels as snappy as a native app and can be driven with one hand on the keyboard. Yiff Browser runs several art sites side by side, each in its own window with persistent tabs, tag rules and local collections.
  zh: 我想要一个像原生应用一样跟手、单手就能用键盘操控的浏览器。Yiff Browser 可以同时打开多个图站，每个站点都有独立的窗口、持久化的标签页、标签规则和本地收藏。
highlights:
  en:
    - One-handed keyboard control (WASD + E / Q / F) with a live, rebindable shortcut cheat sheet.
    - Browser-grade tabs — colored groups, hover previews, Ctrl+Tab recent switcher and a bird's-eye overview.
    - Boolean tag engine (AND / OR / NOT / parentheses) for blacklists and highlight badges, with cloud sync.
    - Hardware-accelerated video player powered by bundled FFmpeg, plus a two-tier RAM and disk cache.
    - Multi-window browsing across five supported sites, each with its own accent theme.
    - Self-contained installer and portable build — no runtime to install.
  zh:
    - 单手全键盘操作（WASD + E / Q / F），附可实时改键的快捷键速查面板。
    - 浏览器级标签页 —— 彩色分组、悬停预览、Ctrl+Tab 最近切换和鸟瞰总览。
    - 支持与 / 或 / 非 / 括号的布尔标签引擎，用于黑名单与高亮徽章，并支持云端同步。
    - 内置 FFmpeg 的硬件加速视频播放器，以及内存 + 磁盘两级缓存。
    - 五个站点多窗口同时浏览，每个站点有独立的主题色。
    - 自包含安装包与便携版，无需额外安装运行库。
stack: [C#, .NET 10, WPF, HandyControl, FFmpeg]
repo: https://github.com/RainbowWolfer/YiffBrowser
links:
  - label: { en: Download, zh: 下载 }
    url: https://github.com/RainbowWolfer/YiffBrowser/releases/latest
    icon: download
cover: ../../assets/projects/yiff-browser/posts-grid.png
coverAlt:
  en: Yiff Browser showing a multi-tab grid of artwork with colored tab groups
  zh: Yiff Browser 的多标签作品网格与彩色标签分组
gallery:
  - src: ../../assets/projects/yiff-browser/posts-grid.png
    caption:
      en: Browser-style tabbed workspace with colored, collapsible tab groups.
      zh: 浏览器式多标签工作区，支持彩色可折叠的标签分组。
  - src: ../../assets/projects/yiff-browser/post-detail.png
    caption:
      en: Three-column detail view with a thumbnail filmstrip, color-coded tags and an extracted color palette.
      zh: 三栏详情视图：顶部缩略图胶片条、分类着色的标签和自动提取的调色板。
  - src: ../../assets/projects/yiff-browser/shortcut-cheatsheet.png
    caption:
      en: Press F1 anytime for the live shortcut cheat sheet.
      zh: 随时按 F1 打开实时快捷键速查面板。
---
