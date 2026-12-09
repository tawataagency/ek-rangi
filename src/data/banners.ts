import type { CategoryId } from './categories';

import heroKitchenImg from '../assets/images/hero_kitchen_showcase_1796822196064.jpg';
import cookwareSetImg from '../assets/images/product_cookware_set_1796822196616.jpg';
import dinnerwareSetImg from '../assets/images/product_dinnerware_set_1796822196418.jpg';
import espressoMakerImg from '../assets/images/product_espresso_maker_1796822198671.jpg';
import teaServingSetImg from '../assets/images/product_tea_serving_set_1796822199058.jpg';
import spiceJarSetImg from '../assets/images/product_spice_jar_set_1796822197539.jpg';
import dowryBundleSvg from '../assets/images/kitchen_dowry_bundle.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-kitchen-harmony',
    eyebrow: 'کلکسیون خانه و آشپزخانه یک رنگی',
    title: 'چیدمان یک‌دست و زیبا برای آشپزخانه',
    subtitle: 'سرویس‌های هماهنگ ظروف پخت‌وپز، غذاخوری سرامیکی و ملزومات جهیزیه — آشپزخانه‌ای هماهنگ، خانه‌ای یک‌رنگ',
    ctaLabel: 'مشاهده سرویس پخت‌وپز',
    targetProductId: 'yr-cookware-granite-10p',
    image: heroKitchenImg,
    gradientBg: 'from-[#121619] via-[#1c2321] to-[#0f3d38]',
  },
  {
    id: 'slide-tableware',
    eyebrow: 'سرویس‌های غذاخوری و پذیرایی',
    title: 'طراحی لطیف برای میزهای مهمانی',
    subtitle: 'ظروف چینی و استون‌ور لعاب‌مات همراه با ست چای‌خوری و سینی بامبو برای لحظه‌های گرم خانواده',
    ctaLabel: 'بررسی سرویس غذاخوری',
    targetProductId: 'yr-dinnerware-18p',
    image: dinnerwareSetImg,
    gradientBg: 'from-[#181b1e] via-[#212b28] to-[#134e4a]',
  },
  {
    id: 'slide-dowry-pantry',
    eyebrow: 'انتخاب ویژه زوج‌های جوان و جهیزیه',
    title: 'نظم و زیبایی روی پیشخوان آشپزخانه',
    subtitle: 'از بانکه‌های ادویه درب بامبو تا اسپرسوساز خانگی و پکیج‌های کامل عروس در یک ترکیب رنگی',
    ctaLabel: 'مشاهده ملزومات جهیزیه',
    targetCategory: 'dowry',
    image: spiceJarSetImg,
    gradientBg: 'from-[#14171a] via-[#1f2933] to-[#115e59]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-cookware',
    tag: 'پخت‌وپز روزمره',
    title: 'سرویس قابلمه و تابه',
    subtitle: 'پوشش سرامیکی و دسته چوبی',
    categoryId: 'cookware',
    image: cookwareSetImg,
    surfaceGradient: 'from-zinc-900 via-stone-800 to-teal-950',
  },
  {
    id: 'quad-tableware',
    tag: 'میز و مهمانی',
    title: 'ظروف غذاخوری و چای‌خوری',
    subtitle: 'لعاب مات و طراحی مدرن',
    categoryId: 'tableware',
    image: teaServingSetImg,
    surfaceGradient: 'from-slate-900 via-zinc-800 to-emerald-950',
  },
  {
    id: 'quad-appliances',
    tag: 'تجهیزات برقی',
    title: 'اسپرسوساز و کتری برقی',
    subtitle: 'کاربردی و هماهنگ با دکور',
    categoryId: 'appliances',
    image: espressoMakerImg,
    surfaceGradient: 'from-neutral-900 via-slate-800 to-teal-950',
  },
  {
    id: 'quad-kitchen-sets',
    tag: 'نظم‌دهی و جهیزیه',
    title: 'سرویس آشپزخانه و بانکه',
    subtitle: 'ست‌های یک‌دست و کاربردی',
    categoryId: 'kitchen-sets',
    image: spiceJarSetImg,
    surfaceGradient: 'from-stone-900 via-neutral-800 to-teal-900',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'k-zarin', name: 'چینی و سرامیک', subtitle: 'سرویس‌های غذاخوری مات و براق' },
  { id: 'k-granite', name: 'ظروف گرانیتی', subtitle: 'پوشش نچسب و پخش یکنواخت حرارت' },
  { id: 'k-castiron', name: 'چدن لعاب‌دار', subtitle: 'مناسب پخت آرام و سرو روی میز' },
  { id: 'k-bamboo', name: 'چوب و بامبو', subtitle: 'سینی، تخته کار و درب‌های هوابند' },
  { id: 'k-borosilicate', name: 'پیرکس و شیشه', subtitle: 'قوری و ظروف مقاوم به حرارت' },
  { id: 'k-steel', name: 'استیل ۳۰۴', subtitle: 'کتری برقی و لوازم بادوام آشپزخانه' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'k-dowry', name: 'ست‌های جهیزیه', subtitle: 'چیدمان هم‌رنگ ویژه زوج‌های جوان' },
  { id: 'k-pantry', name: 'نظم‌دهنده کابینت', subtitle: 'بانکه، پاسماوری و جاادویه' },
  { id: 'k-coffee', name: 'کافه‌بار خانگی', subtitle: 'اسپرسوساز، فنجان و لوازم سرو قهوه' },
  { id: 'k-silicone', name: 'ابزار پخت نسوز', subtitle: 'کفگیر و ملاقه ایمن برای ظروف نچسب' },
  { id: 'k-serving', name: 'ظروف پذیرایی', subtitle: 'اردو‌خوری، دیس و ست عصرانه' },
  { id: 'k-minimal', name: 'چیدمان مینیمال', subtitle: 'رنگ‌های خنثی و سبز یشمی آرامش‌بخش' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-cookware',
    title: 'ظروف پخت‌وپز و چدن لعاب‌دار',
    subtitle: 'سرویس‌های سرامیکی دسته چوبی و قابلمه‌های بادوام روزمره',
    categoryId: 'cookware',
    image: cookwareSetImg,
  },
  {
    id: 'spot-dowry',
    title: 'پکیج‌ها و ملزومات جهیزیه',
    subtitle: 'ست‌های یکپارچه برای آشپزخانه و میز پذیرایی نوعروس',
    categoryId: 'dowry',
    image: dowryBundleSvg,
  },
];
