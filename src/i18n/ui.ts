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
	'meta.description': 'Hi! I am RainbowWolfer, a furry developer who builds cozy Windows desktop apps and tinkers with games. Projects, notes and more.',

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
	'home.lead': 'A furry developer who builds cozy, keyboard-friendly Windows desktop apps — and still dreams of making my own indie games.',
	'home.pronouns': 'he / they',
	'home.species': 'wolf',
	'home.pride': 'proud',
	'home.cta.projects': 'See my projects',
	'home.cta.github': 'GitHub',
	'home.pet': 'psst — click me',
	'home.petLabel': 'Pet the wolf',
	'home.now.label': 'Now',
	'home.now.text': 'Building Yiff Browser — a fast, keyboard-first desktop browser for furry art, made with .NET 10 & WPF.',
	'home.now.link': 'Take a look',
	'home.featured.title': 'Featured projects',
	'home.featured.subtitle': 'The things I am most proud of (so far).',
	'home.featured.all': 'All projects',
	'home.bits.title': 'Little bits about me',
	'home.bits.desktop.title': 'Desktop apps',
	'home.bits.desktop.text': 'C#, XAML and a lot of WPF. I care about smooth UI and every keyboard shortcut.',
	'home.bits.games.title': 'Game dev at heart',
	'home.bits.games.text': 'Unity, C# and shaders in HLSL. My first projects were all games.',
	'home.bits.future.title': 'Future me',
	'home.bits.future.text': '3D modeler, animator, and a full-stack indie game dev. One day!',
	'home.bits.fuel.title': 'Fuel',
	'home.bits.fuel.text': 'Burgers, fries, hot dogs, popcorn and pizza. Strictly balanced diet.',
	'home.bits.fandom.title': 'Part of the fandom',
	'home.bits.fandom.text': 'Furry art, cozy communities and lots of 🐾. Many of my apps start from what I want as a fan.',
	'home.posts.title': 'From the blog',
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
	'status.private': 'Not public',
	'status.active.hint': 'Actively developed',
	'status.archived.hint': 'Finished or no longer maintained',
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
	'about.p1': "Hi! I'm RainbowWolfer — a furry developer and a proud member of the LGBTQ+ community. I love making stuff and messing around with code.",
	'about.p2': 'I started with games in Unity, moved on to UWP apps, and these days I mostly build Windows desktop software with .NET and WPF. I care a lot about the details: smooth animations, sensible defaults and keyboard shortcuts for everything.',
	'about.p3': 'When I am not coding, I am probably looking at furry art, playing games or thinking about the next thing I want to build.',
	'about.skills': 'Skills & tools',
	'about.skills.desktop': 'Desktop',
	'about.skills.games': 'Games',
	'about.skills.web': 'Web',
	'about.skills.tools': 'Tools',
	'about.dreams': 'Who I might want to be in the future',
	'about.dream1': 'A 3D modeler',
	'about.dream2': 'An animator',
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
	'meta.description': '嗨！我是 RainbowWolfer，一只爱做 Windows 桌面应用、也爱折腾游戏的兽圈开发者。这里有我的项目、笔记和碎碎念。',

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
	'home.lead': '一只兽圈开发者，喜欢做舒服顺手、全键盘友好的 Windows 桌面应用，也一直梦想着做出自己的独立游戏。',
	'home.pronouns': 'he / they',
	'home.species': '狼',
	'home.pride': '骄傲',
	'home.cta.projects': '看看我的项目',
	'home.cta.github': 'GitHub',
	'home.pet': '悄悄说：点我一下',
	'home.petLabel': '摸摸狼',
	'home.now.label': '最近',
	'home.now.text': '正在开发 Yiff Browser —— 一款基于 .NET 10 与 WPF、主打全键盘操作的快速兽图桌面浏览器。',
	'home.now.link': '去看看',
	'home.featured.title': '代表作',
	'home.featured.subtitle': '目前为止最让我骄傲的几个作品。',
	'home.featured.all': '全部项目',
	'home.bits.title': '关于我的小碎片',
	'home.bits.desktop.title': '桌面应用',
	'home.bits.desktop.text': 'C#、XAML，以及大量的 WPF。在意界面的流畅，也在意每一个快捷键。',
	'home.bits.games.title': '游戏开发魂',
	'home.bits.games.text': 'Unity、C#，再加一点 HLSL 着色器。我最早做的项目全是游戏。',
	'home.bits.future.title': '未来的我',
	'home.bits.future.text': '3D 建模师、动画师，以及全栈独立游戏开发者。总有一天！',
	'home.bits.fuel.title': '能量来源',
	'home.bits.fuel.text': '汉堡、薯条、热狗、爆米花和披萨。营养非常均衡。',
	'home.bits.fandom.title': '兽圈一员',
	'home.bits.fandom.text': '兽图、温暖的社区和满屏的 🐾。很多应用都源于我作为粉丝自己的需求。',
	'home.posts.title': '博客近况',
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
	'status.private': '未公开',
	'status.active.hint': '仍在积极开发',
	'status.archived.hint': '已完成或不再维护',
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
	'about.p1': '嗨！我是 RainbowWolfer —— 一名兽圈开发者，也是骄傲的 LGBTQ+ 群体一员。我喜欢动手做东西，喜欢折腾代码。',
	'about.p2': '我从 Unity 游戏起步，后来转向 UWP 应用，现在主要用 .NET 和 WPF 开发 Windows 桌面软件。我很在意细节：流畅的动画、合理的默认设置，以及为一切操作配上快捷键。',
	'about.p3': '不写代码的时候，我大概在看兽图、打游戏，或者琢磨下一个想做的东西。',
	'about.skills': '技能与工具',
	'about.skills.desktop': '桌面',
	'about.skills.games': '游戏',
	'about.skills.web': '网页',
	'about.skills.tools': '工具',
	'about.dreams': '未来也许想成为',
	'about.dream1': '3D 建模师',
	'about.dream2': '动画师',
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
