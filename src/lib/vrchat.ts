import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n/ui';
import sunsetFox from '../assets/vrchat/2024-02-sunset-fox.jpg';
import rooftopCat from '../assets/vrchat/2024-10-rooftop-cat.jpg';
import gooseAndFriend from '../assets/vrchat/2024-10-goose-and-friend.jpg';
import glowsticks from '../assets/vrchat/2025-05-glowsticks.jpg';
import bucketHat from '../assets/vrchat/2025-06-bucket-hat.jpg';
import seaside from '../assets/vrchat/2025-10-seaside.jpg';
import spaceshipCrew from '../assets/vrchat/2026-06-spaceship-crew.jpg';

export interface VrchatShot {
	src: ImageMetadata;
	date: string;
	caption: Localized;
}

/** Newest first. Add a photo: drop a JPG into src/assets/vrchat/ and list it here. */
export const vrchatShots: VrchatShot[] = [
	{ src: spaceshipCrew, date: '2026-06', caption: { en: 'The crew, ready for launch', zh: '全员就位，准备起飞' } },
	{ src: seaside, date: '2025-10', caption: { en: 'Selfie by the sea', zh: '海边自拍' } },
	{ src: bucketHat, date: '2025-06', caption: { en: 'Fashion.', zh: '时尚单品。' } },
	{ src: glowsticks, date: '2025-05', caption: { en: 'Glow-stick night at sunset', zh: '日落时分的荧光棒之夜' } },
	{ src: gooseAndFriend, date: '2024-10', caption: { en: 'A goose, a cat and me', zh: '一只鹅、一只猫和我' } },
	{ src: rooftopCat, date: '2024-10', caption: { en: 'Photobombed by a rooftop cat', zh: '被屋顶上的猫抢镜了' } },
	{ src: sunsetFox, date: '2024-02', caption: { en: 'Watching the sunset with a friend', zh: '和朋友一起看海边日落' } },
];
