import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'cookware'
  | 'utensils'
  | 'coffee'
  | 'cup'
  | 'jars'
  | 'sparkles'
  | 'gift'
  | 'flame';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-cookware',
    title: 'سرویس قابلمه',
    icon: 'cookware',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سرویس قابلمه سرامیکی دسته چوبی',
        caption: 'پوشش نچسب باکیفیت و پخش یکنواخت حرارت در رنگ‌های کرم صدفی و سبز مریم‌گلی.',
        accentLabel: 'ظروف پخت‌وپز',
        targetProductId: 'yr-cookware-granite-10p',
        gradientClass: 'from-[#14171a] via-[#1b2b27] to-[#0f3d38]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب ۱۰ پارچه یا ۱۴ پارچه جهیزیه',
        caption: 'امکان بررسی دقیق اقلام هر پکیج و موجودی رنگ‌ها در صفحه محصول.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'yr-cookware-granite-10p',
        gradientClass: 'from-[#181b1e] via-[#1f2937] to-[#115e59]',
      },
    ],
  },
  {
    id: 'story-dinnerware',
    title: 'سرویس غذاخوری',
    icon: 'utensils',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-2-1',
        headline: 'چینی لعاب‌مات مدل آوا',
        caption: 'سرویس ۱۸ و ۳۰ پارچه مناسب استفاده روزمره خانواده و پذیرایی مهمان.',
        accentLabel: 'چیدمان میز',
        targetProductId: 'yr-dinnerware-18p',
        gradientClass: 'from-[#1c1e21] via-[#26322f] to-[#0f3d38]',
      },
    ],
  },
  {
    id: 'story-dowry',
    title: 'ست جهیزیه',
    icon: 'gift',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پکیج هماهنگ جهیزیه عروس',
        caption: 'ست کامل ظروف پخت، غذاخوری و چای‌خوری با پالت رنگی یک‌دست برای زوج‌های جوان.',
        accentLabel: 'ملزومات جهیزیه',
        targetProductId: 'yr-dowry-package-18p',
        gradientClass: 'from-[#14171a] via-[#134e4a] to-[#1c1e21]',
      },
    ],
  },
  {
    id: 'story-tea',
    title: 'ست چای‌خوری',
    icon: 'cup',
    slides: [
      {
        id: 'st-4-1',
        headline: 'قوری پیرکس و فنجان سرامیکی با سینی بامبو',
        caption: 'ترکیبی آرامش‌بخش برای عصرانه‌ها و پذیرایی صمیمی در خانه.',
        accentLabel: 'ظروف پذیرایی',
        targetProductId: 'yr-tea-serving-bamboo',
        gradientClass: 'from-[#1c1917] via-[#292524] to-[#134e4a]',
      },
    ],
  },
  {
    id: 'story-espresso',
    title: 'اسپرسوساز',
    icon: 'coffee',
    slides: [
      {
        id: 'st-5-1',
        headline: 'اسپرسوساز خانگی استیل ۲۰ بار',
        caption: 'طراحی جمع‌وجور و شیک برای کافه‌بار خانگی همراه با نازل بخار.',
        accentLabel: 'لوازم برقی',
        targetProductId: 'yr-espresso-home-barista',
        gradientClass: 'from-[#18181b] via-[#27272a] to-[#0f766e]',
      },
    ],
  },
  {
    id: 'story-pantry',
    title: 'بانکه و ادویه',
    icon: 'jars',
    slides: [
      {
        id: 'st-6-1',
        headline: 'پاسماوری سرامیکی با درب بامبو هوابند',
        caption: 'نظم‌دهی پیشخوان آشپزخانه و حفظ تازگی چای، قهوه، شکر و ادویه.',
        accentLabel: 'سرویس آشپزخانه',
        targetProductId: 'yr-pantry-spice-10p',
        gradientClass: 'from-[#1c1e21] via-[#2b302e] to-[#115e59]',
      },
    ],
  },
  {
    id: 'story-castiron',
    title: 'قابلمه چدن',
    icon: 'flame',
    slides: [
      {
        id: 'st-7-1',
        headline: 'قابلمه چدن لعاب‌دار مناسب اجاق و فر',
        caption: 'پخش یکنواخت حرارت برای پخت آرام خورش‌ها و سرو مستقیم روی میز.',
        accentLabel: 'پخت حرفه‌ای',
        targetProductId: 'yr-cast-iron-pot',
        gradientClass: 'from-[#14171a] via-[#115e59] to-[#1c1e21]',
      },
    ],
  },
  {
    id: 'story-utensils',
    title: 'ابزار آشپزی',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ست کفگیر و ملاقه سیلیکونی دسته چوبی',
        caption: 'محافظت از پوشش ظروف سرامیکی و گرانیتی با طراحی هماهنگ روی کابینت.',
        accentLabel: 'لوازم کاربردی',
        targetProductId: 'yr-utensils-silicone-7p',
        gradientClass: 'from-[#181b1e] via-[#1f2937] to-[#0f3d38]',
      },
    ],
  },
];
