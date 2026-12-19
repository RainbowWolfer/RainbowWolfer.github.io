export const languages = {
	en: 'English',
	zh: '中文',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const htmlLang: Record<Lang, string> = {
	en: 'en',
	zh: 'zh-CN',
};

/** A piece of text that exists in every supported language. */
export type Localized<T = string> = Record<Lang, T>;

export function pick<T>(value: Localized<T>, lang: Lang): T {
	return value[lang] ?? value[defaultLang];
}

export function getLangFromUrl(url: URL): Lang {
	const [, first] = url.pathname.split('/');
	return first === 'zh' ? 'zh' : 'en';
}

/** Turns a language-neutral path such as `/projects/` into its localized URL. */
export function localizePath(path: string, lang: Lang): string {
	const clean = path.startsWith('/') ? path : `/${path}`;
	if (lang === defaultLang) {
		return clean;
	}
	return clean === '/' ? '/zh/' : `/zh${clean}`;
}

/** Removes the locale prefix, returning a language-neutral path. */
export function stripLocale(pathname: string): string {
	const stripped = pathname.replace(/^\/zh(?=\/|$)/, '');
	return stripped === '' ? '/' : stripped;
}

export function switchLangPath(url: URL, target: Lang): string {
	return localizePath(stripLocale(url.pathname), target);
}

const en = {
	'meta.tagline': 'Furry dev & desktop app tinkerer',
	'meta.description': 'Hi! I am R.Wolfer (RainbowWolfer), a furry developer who builds cozy Windows desktop apps and tinkers with games. Projects, notes and more.',

	'nav.home': 'Home',
	'nav.projects': 'Projects',
	'nav.blog': 'Blog',
	'nav.about': 'About',
	'nav.menu': 'Menu',
	'nav.skip': 'Skip to content',
	'nav.switchLang': '中文',
	'nav.switchLangLabel': '切换到中文',
	'theme.toggle': 'Toggle light / dark theme',

	'home.hi': 'Hi there!',
	'home.iam': "I'm",
	'home.lead': 'A furry developer who builds Windows desktop apps, handy little tools and the occasional simple Android app — and still dreams of making my own indie games.',
	'home.aka': 'Full name RainbowWolfer — but most people know me as R.Wolfer.',
	'home.pronouns': 'he / him',
	'home.species': 'wolf',
	'home.bi': 'bisexual',
	'home.cta.projects': 'See my projects',
	'home.cta.github': 'GitHub',
	'home.pet': 'psst — click me',
	'home.petLabel': 'Pet the wolf',
	'home.now.label': 'Now',
	'home.now.text': 'Day job by day, side projects by night — desktop apps, small open-source tools and AI agents, built in my free time.',
	'home.now.link': 'See projects',
	'home.featured.title': 'Featured projects',
	'home.featured.subtitle': 'A few apps, tools and experiments from along the way.',
	'home.featured.all': 'All projects',
	'home.bits.title': 'Little bits about me',
	'home.bits.desktop.title': 'Desktop apps',
	'home.bits.desktop.text': 'C#, XAML and lots of WPF. I care about smooth, polished UI and the little details.',
	'home.bits.games.title': 'Game dev at heart',
	'home.bits.games.text': 'Unity, C# and shaders in HLSL. My first projects were all games.',
	'home.bits.ai.title': 'Messing with AI',
	'home.bits.ai.text': 'Building small AI agents for my own use. I already work full time and it is tiring, so free-time coding is mostly vibe coding.',
	'home.bits.langs.title': 'A bit of everything',
	'home.bits.langs.text': 'C# is my main language, supplemented by Go, Python, Kotlin and others — enough to put together simple Android apps or small backend services when needed.',
	'home.bits.vrchat.title': 'Hanging out in VRChat',
	'home.bits.vrchat.text': 'You can often find me in VRChat. Come say hi!',
	'home.bits.vrchat.link': 'My VRChat profile',
	'home.bits.future.title': 'Future me',
	'home.bits.future.text': 'Handy open-source tools people actually use, and one day my own indie game.',
	'home.bits.fuel.title': 'Fuel',
	'home.bits.fuel.text': 'Burgers and pizza, but also noodles, roast duck, dumplings and hot pot. Anything tasty, really.',
	'home.bits.fandom.title': 'Part of the fandom',
	'home.bits.fandom.text': 'Furry art, cozy communities and lots of 🐾. Many of my side projects start from things I want as a fan.',
	'home.posts.title': 'From the blog',
	'home.vrc.title': 'Me & my VRChat friends',
	'home.vrc.subtitle': 'Snapshots from nights hanging out in VRChat.',
	'home.vrc.open': 'Open photo',
	'home.vrc.close': 'Close',
	'home.vrc.prev': 'Previous photo',
	'home.vrc.next': 'Next photo',
	'vrc.credit.before': 'VRChat avatar made by ',
	'vrc.credit.after': " — haven't learned 3D modeling or how to mod avatars yet, so I'm rocking it as-is for now~",
	'home.posts.all': 'All posts',
	'home.posts.empty': 'Nothing here yet — stay tuned!',
	'home.contact.title': 'Say hi!',
	'home.contact.text': 'Questions, ideas, bug reports or just a friendly awoo — my inbox is open.',
	'home.contact.email': 'Email me',

	'projects.title': 'Projects',
	'projects.subtitle': 'Everything I have built, from my very first Minesweeper to the apps I work on today.',
	'projects.legend': 'Status',
	'projects.details': 'Details',
	'projects.source': 'Source',
	'projects.present': 'now',
	'projects.back': 'All projects',
	'projects.highlights': 'Highlights',
	'projects.gallery': 'Gallery',
	'projects.stack': 'Built with',
	'projects.links': 'Links',
	'projects.openImage': 'Open full-size image',

	'status.active': 'Active',
	'status.archived': 'Archived',
	'status.unfinished': 'Unfinished',
	'status.private': 'Not public',
	'status.active.hint': 'Actively developed',
	'status.archived.hint': 'Finished or no longer maintained',
	'status.unfinished.hint': 'Half-finished prototype, shelved mid-way',
	'status.private.hint': 'Source code not published',

	'kind.app': 'App',
	'kind.game': 'Game',
	'kind.tool': 'Tool',

	'blog.title': 'Blog',
	'blog.subtitle': 'Dev notes, project updates and random thoughts.',
	'blog.back': 'All posts',
	'blog.empty': 'No posts yet. Check back soon!',
	'blog.readMore': 'Read post',
	'blog.otherLangOnly': 'This post is only available in Chinese.',

	'about.title': 'About me',
	'about.subtitle': 'The wolf behind the code.',
	'about.p1': "Hi! I'm R.Wolfer — full name RainbowWolfer, but R.Wolfer is what I go by almost everywhere. I'm a furry developer who loves making stuff and messing around with code.",
	'about.p2': 'I started with games in Unity, moved on to UWP apps, and these days I mostly build Windows desktop software with .NET and WPF. I can also put together simple Android apps, often use Go, Python and Kotlin as helpers, and lately enjoy making small AI agents for my own use.',
	'about.p3': 'I already have a full-time job, so side projects happen in my free time — usually as relaxed vibe coding. When I am not coding, you will probably find me in VRChat, looking at furry art or playing games.',
	'about.skills': 'Skills & tools',
	'about.skills.desktop': 'Desktop',
	'about.skills.games': 'Games',
	'about.skills.web': 'Android, Go & web',
	'about.skills.ai': 'AI',
	'about.skills.tools': 'Tools',
	'about.dreams': 'Who I might want to be in the future',
	'about.dream1': 'A maker of handy open-source tools',
	'about.dream2': 'A 3D modeler & animator',
	'about.dream3': 'A full-stack indie game developer',
	'about.contact': 'Get in touch',

	'footer.made': 'Made with 💜 and Astro',
	'footer.top': 'Back to top',

	'notFound.title': 'Lost the trail',
	'notFound.text': 'This page wandered off into the woods. Let us get you back home.',
	'notFound.home': 'Back home',
} as const;

export type UIKey = keyof typeof en;

const zh: Record<UIKey, string> = {
	'meta.tagline': '兽圈开发者 · 桌面应用爱好者',
	'meta.description': '嗨！我是 R.Wolfer（RainbowWolfer），一只爱做 Windows 桌面应用、也爱折腾游戏的兽圈开发者。这里有我的项目、笔记和碎碎念。',

	'nav.home': '首页',
	'nav.projects': '项目',
	'nav.blog': '博客',
	'nav.about': '关于',
	'nav.menu': '菜单',
	'nav.skip': '跳到正文',
	'nav.switchLang': 'EN',
	'nav.switchLangLabel': 'Switch to English',
	'theme.toggle': '切换浅色 / 深色主题',

	'home.hi': '嗨，你好！',
	'home.iam': '我是',
	'home.lead': '一只兽圈开发者，喜欢做 Windows 桌面应用和好用的小工具，偶尔也写点简单的安卓软件，并一直梦想着做出自己的独立游戏。',
	'home.aka': '全名 RainbowWolfer，不过大家更熟悉的是 R.Wolfer。',
	'home.pronouns': 'he / him',
	'home.species': '狼',
	'home.bi': '双性恋',
	'home.cta.projects': '看看我的项目',
	'home.cta.github': 'GitHub',
	'home.pet': '悄悄说：点我一下',
	'home.petLabel': '摸摸狼',
	'home.now.label': '最近',
	'home.now.text': '白天上班，晚上折腾业余项目 —— 桌面应用、开源小工具和 AI 小助手，都在空闲时间慢慢做。',
	'home.now.link': '看看项目',
	'home.featured.title': '代表作',
	'home.featured.subtitle': '一路走来做过的几个应用、小工具与早期尝试。',
	'home.featured.all': '全部项目',
	'home.bits.title': '关于我的小碎片',
	'home.bits.desktop.title': '桌面应用',
	'home.bits.desktop.text': 'C#、XAML，以及大量的 WPF。在意界面的流畅与精致，也在意每一个小细节。',
	'home.bits.games.title': '游戏开发魂',
	'home.bits.games.text': 'Unity、C#，再加一点 HLSL 着色器。我最早做的项目全是游戏。',
	'home.bits.ai.title': '折腾 AI',
	'home.bits.ai.text': '用 AI 做一些自用的简易 AI Agent。平时上班已经够累了，所以业余写代码基本都是 vibe coding。',
	'home.bits.langs.title': '涉猎广泛',
	'home.bits.langs.text': 'C# 是主业，Go、Python、Kotlin 等语言也常拿来辅助，顺手也能做些简单的安卓软件或小服务端。',
	'home.bits.vrchat.title': '活跃在 VRChat',
	'home.bits.vrchat.text': '经常可以在 VRChat 里碰到我，欢迎来打个招呼！',
	'home.bits.vrchat.link': '我的 VRChat 主页',
	'home.bits.future.title': '未来的我',
	'home.bits.future.text': '做出真正有人在用的好用开源小工具，总有一天再做出自己的独立游戏。',
	'home.bits.fuel.title': '能量来源',
	'home.bits.fuel.text': '汉堡披萨照吃不误，面条、烤鸭、饺子和火锅也绝不放过。好吃的都爱。',
	'home.bits.fandom.title': '兽圈一员',
	'home.bits.fandom.text': '兽图、温暖的社区和满屏的 🐾。很多业余项目都源于我作为粉丝自己的需求。',
	'home.posts.title': '博客近况',
	'home.vrc.title': '我和我的 VRChat 朋友们',
	'home.vrc.subtitle': '在 VRChat 里一起闲逛的那些夜晚。',
	'home.vrc.open': '查看照片',
	'home.vrc.close': '关闭',
	'home.vrc.prev': '上一张',
	'home.vrc.next': '下一张',
	'vrc.credit.before': 'VRChat 模型由 ',
	'vrc.credit.after': ' 制作 —— 还没学会建模，也不知道如何改模，暂时就先这样吧~',
	'home.posts.all': '全部文章',
	'home.posts.empty': '还没有文章，敬请期待！',
	'home.contact.title': '打个招呼吧！',
	'home.contact.text': '问题、点子、Bug 反馈，或者只是一声友好的嗷呜 —— 都欢迎来信。',
	'home.contact.email': '给我写信',

	'projects.title': '项目',
	'projects.subtitle': '从第一个扫雷到现在正在做的应用，我做过的东西都在这里。',
	'projects.legend': '状态',
	'projects.details': '详情',
	'projects.source': '源码',
	'projects.present': '至今',
	'projects.back': '全部项目',
	'projects.highlights': '亮点',
	'projects.gallery': '截图',
	'projects.stack': '技术栈',
	'projects.links': '链接',
	'projects.openImage': '查看原图',

	'status.active': '开发中',
	'status.archived': '已归档',
	'status.unfinished': '半途而废',
	'status.private': '未公开',
	'status.active.hint': '仍在积极开发',
	'status.archived.hint': '已完成或不再维护',
	'status.unfinished.hint': '做到一半搁置的早期尝试',
	'status.private.hint': '源码未公开',

	'kind.app': '应用',
	'kind.game': '游戏',
	'kind.tool': '工具',

	'blog.title': '博客',
	'blog.subtitle': '开发笔记、项目进展和随手的碎碎念。',
	'blog.back': '全部文章',
	'blog.empty': '还没有文章，过段时间再来看看吧！',
	'blog.readMore': '阅读全文',
	'blog.otherLangOnly': '这篇文章只有英文版。',

	'about.title': '关于我',
	'about.subtitle': '代码背后的那只狼。',
	'about.p1': '嗨！我是 R.Wolfer，全名 RainbowWolfer，不过在各大平台我几乎都叫 R.Wolfer。一名喜欢动手做东西、爱折腾代码的兽圈开发者。',
	'about.p2': '我从 Unity 游戏起步，后来转向 UWP 应用，现在主要用 .NET 和 WPF 开发 Windows 桌面软件，也能做一些简单的安卓软件。C# 是主业，Go、Python、Kotlin 等语言常拿来辅助，最近则喜欢用 AI 做些自用的小 Agent。',
	'about.p3': '平时已经有一份全职工作，所以业余项目都在空闲时间做，基本是轻松的 vibe coding。不写代码的时候，我多半在 VRChat 里、在看兽图，或者在打游戏。',
	'about.skills': '技能与工具',
	'about.skills.desktop': '桌面',
	'about.skills.games': '游戏',
	'about.skills.web': '安卓、Go 与网页',
	'about.skills.ai': 'AI',
	'about.skills.tools': '工具',
	'about.dreams': '未来也许想成为',
	'about.dream1': '好用开源小工具的作者',
	'about.dream2': '3D 建模师与动画师',
	'about.dream3': '全栈独立游戏开发者',
	'about.contact': '联系我',

	'footer.made': '用 💜 和 Astro 制作',
	'footer.top': '回到顶部',

	'notFound.title': '迷路啦',
	'notFound.text': '这个页面跑进森林里不见了。我们带你回家吧。',
	'notFound.home': '回到首页',
};

const ui: Record<Lang, Record<UIKey, string>> = { en, zh };

export function useTranslations(lang: Lang): (key: UIKey) => string {
	return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

export function formatDate(date: Date, lang: Lang): string {
	return new Intl.DateTimeFormat(htmlLang[lang], { year: 'numeric', month: 'short', day: 'numeric' }).format(date);
}
