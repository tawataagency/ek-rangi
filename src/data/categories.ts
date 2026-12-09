export type CategoryId =
  | 'all'
  | 'cookware'
  | 'tableware'
  | 'appliances'
  | 'kitchen-sets'
  | 'dowry';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کالاهای منتخب خانه و آشپزخانه در فروشگاه نمونه یک رنگی',
  },
  {
    id: 'cookware',
    title: 'ظروف پخت‌وپز',
    shortTitle: 'پخت‌وپز',
    description: 'سرویس قابلمه گرانیتی، قابلمه چدن لعاب‌دار و تابه‌های نچسب دسته چوبی',
  },
  {
    id: 'tableware',
    title: 'ظروف غذاخوری و پذیرایی',
    shortTitle: 'غذاخوری',
    description: 'سرویس‌های چینی و سرامیکی، ست چای‌خوری، فنجان و ظروف سرو مهمانی',
  },
  {
    id: 'appliances',
    title: 'لوازم برقی آشپزخانه',
    shortTitle: 'برقی',
    description: 'اسپرسوساز خانگی، کتری برقی بدنه استیل و دستگاه‌های کاربردی روی کابینت',
  },
  {
    id: 'kitchen-sets',
    title: 'سرویس‌های آشپزخانه',
    shortTitle: 'سرویس‌ها',
    description: 'ست پاسماوری و بانکه ادویه، نظم‌دهنده‌ها و ابزار آشپزی سیلیکونی',
  },
  {
    id: 'dowry',
    title: 'ملزومات جهیزیه',
    shortTitle: 'جهیزیه',
    description: 'پکیج‌های هماهنگ و یک‌دست ویژه زوج‌های جوان و خریداران جهیزیه',
  },
];
