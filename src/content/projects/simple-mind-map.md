---
title: Simple Mind Map
year: 2022
kind: tool
status: archived
featured: true
order: 3
emoji: 🧠
accent: '#c792ff'
summary:
  en: A lightweight desktop mind-map and diagramming tool built from scratch with WPF — freeform shapes, routed connectors, style presets and a full edit history.
  zh: 一款用 WPF 从零手搓的轻量思维导图与流程图小工具 —— 支持自由图形节点、折线与曲线连线、样式预设以及完整的操作历史。
description:
  en: My first proper WPF desktop tool after moving on from UWP. Building an interactive canvas from the ground up — drag-selection frames, connection routing, property inspectors and undo history — taught me many of the WPF fundamentals I still rely on today.
  zh: 从 UWP 转向 WPF 后做的第一个完整桌面小工具。为了把交互画布从零搭起来 —— 框选缩放、连线路由、属性检查器与操作历史记录 —— 踩遍了早期 WPF 的坑，也打下了我后来写桌面软件的底子。
highlights:
  en:
    - Interactive dot-grid canvas with rulers, multi-select frames and freeform node placement.
    - Shape, text and image nodes (rectangles, capsules, ellipses, polygons) with reusable preset groups.
    - Flexible connectors — orthogonal, curved or dashed paths with inline text labels.
    - Live property inspector for borders, typography and dual drop-shadow effects, plus a step-by-step edit history panel.
    - Published on the Microsoft Store as a standalone Windows desktop app.
  zh:
    - 带标尺的点阵交互画布，支持框选、多选缩放与自由拖拽排布。
    - 支持矩形、胶囊、椭圆、多边形、文本与图片节点，并可管理自定义预设分组。
    - 灵活的节点连线 —— 支持折线、曲线与虚线样式，并可在连线上添加文字标注。
    - 实时属性面板（边框、字体、节点与文字双重阴影调节）以及逐步记录的编辑历史侧栏。
    - 作为独立 Windows 桌面应用上架 Microsoft Store。
stack: [C#, .NET 6, WPF]
repo: https://github.com/RainbowWolfer/SimpleMindMap
links:
  - label: { en: Microsoft Store, zh: Microsoft Store }
    url: https://apps.microsoft.com/detail/9nxsls1jgwcs
    icon: globe
cover: ../../assets/projects/simple-mind-map/editor-canvas.png
coverAlt:
  en: Simple Mind Map editor showing shape nodes, routed green connectors, property sliders and edit history
  zh: Simple Mind Map 编辑器界面：多种形状节点、绿色连线、左侧属性面板与右侧编辑历史
---
