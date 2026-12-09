import type { CategoryId } from './categories';

import cookwareSetImg from '../assets/images/product_cookware_set_1796822196616.jpg';
import dinnerwareSetImg from '../assets/images/product_dinnerware_set_1796822196418.jpg';
import espressoMakerImg from '../assets/images/product_espresso_maker_1796822198671.jpg';
import teaServingSetImg from '../assets/images/product_tea_serving_set_1796822199058.jpg';
import spiceJarSetImg from '../assets/images/product_spice_jar_set_1796822197539.jpg';
import kettleSvg from '../assets/images/kitchen_kettle.svg';
import castIronPotSvg from '../assets/images/kitchen_cast_iron_pot.svg';
import utensilsSetSvg from '../assets/images/kitchen_utensils_set.svg';
import servingPlatterSvg from '../assets/images/kitchen_serving_platter.svg';
import dowryBundleSvg from '../assets/images/kitchen_dowry_bundle.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'yr-cookware-granite-10p',
    title: 'سرویس قابلمه و تابه سرامیکی دسته چوبی ۱۰ پارچه یک رنگی',
    englishModel: 'مدل نمونه پخت‌وپز · کد YK-101',
    brandName: 'یک رنگی',
    categoryId: 'cookware',
    categoryLabel: 'ظروف پخت‌وپز',
    image: cookwareSetImg,
    gallery: [cookwareSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'سرویس پخت‌وپز با پوشش سرامیکی نچسب، درب شیشه‌ای سوپاپ‌دار و دسته‌های ارگونومیک چوبی.',
    fullDescription:
      'این سرویس نمونه برای نمایش انتخاب رنگ و تعداد پارچه در فروشگاه یک رنگی طراحی شده است. بدنه آلومینیومی با پخش حرارت یکنواخت، پوشش داخلی نچسب و دسته‌های عایق حرارت طرح چوب، پخت روزانه را برای خانواده‌ها و زوج‌های جوان ساده و لذت‌بخش می‌کند.',
    variants: [
      {
        id: 'yk101-cream-10p',
        label: 'کرم صدفی · ۱۰ پارچه',
        colorName: 'کرم صدفی',
        colorHex: '#ede7dc',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: 'سرویس ۱۰ پارچه کامل',
        price: 7850000,
        originalPrice: 8900000,
        stock: 9,
        image: cookwareSetImg,
      },
      {
        id: 'yk101-sage-10p',
        label: 'سبز مریم‌گلی · ۱۰ پارچه',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#4f6d5a',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: 'سرویس ۱۰ پارچه کامل',
        price: 8100000,
        originalPrice: 8900000,
        stock: 5,
        image: cookwareSetImg,
      },
      {
        id: 'yk101-charcoal-14p',
        label: 'ذغالی مات · ۱۴ پارچه',
        colorName: 'ذغالی مات',
        colorHex: '#334155',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: 'سرویس ۱۴ پارچه جهیزیه',
        price: 10900000,
        stock: 0,
        image: cookwareSetImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه و پوشش', value: 'آلومینیوم دایکست با پوشش سرامیک نچسب (اطلاعات نمونه)' },
      { label: 'اقلام سرویس ۱۰ پارچه', value: '۳ عدد قابلمه در سایزهای ۲۰، ۲۴، ۲۸ + تابه ۲۶ + شیرجوش' },
      { label: 'جنس دستگیره', value: 'عایق حرارت با روکش طرح چوب راش' },
      { label: 'سازگاری با اجاق', value: 'گازی، برقی و سرامیکی' },
      { label: 'شرایط شستشو', value: 'شستشوی دستی با اسفنج نرم جهت ماندگاری بیشتر پوشش' },
    ],
    faqs: [
      {
        question: 'تفاوت سرویس ۱۰ پارچه و ۱۴ پارچه در چیست؟',
        answer: 'در نسخه نمونه ۱۴ پارچه، علاوه بر قابلمه‌های اصلی، تابه رژیمی دوطرفه و ابزار کفگیر و ملاقه هماهنگ نیز همراه مجموعه قرار دارد.',
      },
      {
        question: 'آیا دسته‌های چوبی هنگام پخت‌وپز داغ می‌شوند؟',
        answer: 'دسته‌ها با روکش عایق حرارت طراحی شده‌اند اما توصیه می‌شود شعله از کف قابلمه بیرون نزند.',
      },
    ],
  },
  {
    id: 'yr-dinnerware-18p',
    title: 'سرویس غذاخوری چینی مات ۱۸ پارچه مدل آوا یک رنگی',
    englishModel: 'ست غذاخوری ۶ نفره · کد YK-204',
    brandName: 'یک رنگی',
    categoryId: 'tableware',
    categoryLabel: 'ظروف غذاخوری و پذیرایی',
    image: dinnerwareSetImg,
    gallery: [dinnerwareSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'سرویس غذاخوری لعاب‌مات با حاشیه لطیف سبز یشمی و عاجی، مناسب استفاده روزمره و مهمانی.',
    fullDescription:
      'سرویس ۱۸ پارچه مدل آوا با الهام از ظروف سرامیکی دست‌ساز، چیدمان میز غذاخوری را آرام و یک‌دست می‌کند. ترکیب بشقاب پلوخوری، خورشت‌خوری، پیش‌دستی، کاسه سوپ و دیس سرو، این مجموعه را به گزینه‌ای محبوب برای جهیزیه و خانواده‌ها تبدیل کرده است.',
    variants: [
      {
        id: 'yk204-sage-18p',
        label: 'عاجی و سبز یشمی · ۶ نفره (۱۸ پارچه)',
        colorName: 'عاجی و سبز یشمی',
        colorHex: '#6b8e7b',
        optionGroupLabel: 'ظرفیت سرویس',
        optionValue: '۶ نفره · ۱۸ پارچه',
        price: 5450000,
        originalPrice: 6200000,
        stock: 12,
        image: dinnerwareSetImg,
      },
      {
        id: 'yk204-ivory-30p',
        label: 'عاجی یک‌دست · ۱۲ نفره (۳۰ پارچه)',
        colorName: 'عاجی یک‌دست',
        colorHex: '#e7e5e4',
        optionGroupLabel: 'ظرفیت سرویس',
        optionValue: '۱۲ نفره · ۳۰ پارچه',
        price: 9600000,
        stock: 4,
        image: dinnerwareSetImg,
      },
    ],
    specs: [
      { label: 'جنس ظروف', value: 'چینی استون‌ور با لعاب نیمه‌مات مقاوم (اطلاعات نمونه)' },
      { label: 'اقلام ۶ نفره', value: '۶ پلوخوری، ۶ خورشت‌خوری، ۶ کاسه + ۱ دیس سرو' },
      { label: 'استفاده در مایکروویو', value: 'بله، فاقد حاشیه فلزی و قابل استفاده در مایکروویو' },
      { label: 'ماشین ظرفشویی', value: 'قابل شستشو با برنامه ملایم ماشین ظرفشویی' },
    ],
    faqs: [
      {
        question: 'آیا رنگ لعاب در شستشوی مداوم تغییر می‌کند؟',
        answer: 'در ظروف استون‌ور با لعاب پخته‌شده در دمای بالا، رنگ حاشیه ثابت می‌ماند؛ استفاده از شوینده بدون سفیدکننده توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'yr-espresso-home-barista',
    title: 'اسپرسوساز خانگی تمام‌استیل با فشار ۲۰ بار و نازل بخار',
    englishModel: 'لوازم برقی رومیزی · کد YK-305',
    brandName: 'یک رنگی',
    categoryId: 'appliances',
    categoryLabel: 'لوازم برقی آشپزخانه',
    image: espressoMakerImg,
    gallery: [espressoMakerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'دستگاه اسپرسوساز نیمه‌حرفه‌ای با بدنه استیل برس‌خورده، فشارسنج عقربه‌ای و دسته پرتافیلتر چوبی.',
    fullDescription:
      'اسپرسوساز نمونه یک رنگی با ابعاد مناسب برای روی کابینت آشپزخانه، امکان تهیه اسپرسو، کاپوچینو و لاته با فوم شیر یکدست را در خانه فراهم می‌کند. طراحی بدنه استیل و مشکی مات به‌راحتی با سایر لوازم آشپزخانه ست می‌شود.',
    variants: [
      {
        id: 'yk305-steel-single',
        label: 'استیل و ذغالی · مخزن ۱.۸ لیتر',
        colorName: 'استیل و ذغالی',
        colorHex: '#475569',
        optionGroupLabel: 'پکیج دستگاه',
        optionValue: 'دستگاه + پرتافیلتر دو بسکت',
        price: 14800000,
        originalPrice: 16500000,
        stock: 7,
        image: espressoMakerImg,
      },
      {
        id: 'yk305-cream-pro',
        label: 'استیل و کرم · همراه ۲ فنجان سرامیکی',
        colorName: 'استیل و کرم',
        colorHex: '#d6d3d1',
        optionGroupLabel: 'پکیج دستگاه',
        optionValue: 'دستگاه + ۲ فنجان سرامیکی + تمپر',
        price: 16200000,
        stock: 4,
        image: espressoMakerImg,
      },
    ],
    specs: [
      { label: 'فشار بخار پمپ', value: '۲۰ بار (مشخصات نمونه)' },
      { label: 'توان مصرفی', value: '۱۳۵۰ وات با سیستم گرمایش سریع ترموبلاک' },
      { label: 'ظرفیت مخزن آب', value: '۱.۸ لیتر قابل جداسازی' },
      { label: 'جنس بدنه', value: 'استیل ضدزنگ با دستگیره چوبی پرتافیلتر' },
    ],
    faqs: [
      {
        question: 'چه اقلامی داخل جعبه نمونه قرار دارد؟',
        answer: 'بسکت تک و دوبل استیل، قاشق تمپر و دفترچه راهنمای راه‌اندازی اولیه در بسته‌بندی نمونه تعریف شده است.',
      },
    ],
  },
  {
    id: 'yr-tea-serving-bamboo',
    title: 'ست قوری پیرکس، چهار فنجان سرامیکی و سینی بامبو یک رنگی',
    englishModel: 'ست پذیرایی چای و دمنوش · کد YK-209',
    brandName: 'یک رنگی',
    categoryId: 'tableware',
    categoryLabel: 'ظروف غذاخوری و پذیرایی',
    image: teaServingSetImg,
    gallery: [teaServingSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'قوری شیشه‌ای بوروسیلیکات با صافی داخلی، درب سرامیکی خال‌دار و ۴ فنجان با زیرلیوانی بامبو.',
    fullDescription:
      'برای عصرانه‌های خانوادگی و پذیرایی صمیمی، این ست ۵ پارچه با ترکیب شیشه شفاف، سرامیک خال‌دار و سینی طبیعی بامبو جلوه‌ای گرم و منظم روی میز پذیرایی ایجاد می‌کند.',
    variants: [
      {
        id: 'yk209-sand-4cup',
        label: 'سرامیک شنی خال‌دار · ۴ فنجان + قوری ۹۰۰ میلی‌لیتر',
        colorName: 'شنی خال‌دار',
        colorHex: '#d6ccc2',
        optionGroupLabel: 'تعداد فنجان',
        optionValue: 'ست ۴ فنجان + قوری + سینی بامبو',
        price: 2350000,
        originalPrice: 2790000,
        stock: 15,
        image: teaServingSetImg,
      },
      {
        id: 'yk209-teal-6cup',
        label: 'سبز فیروزه‌ای · ۶ فنجان + قوری ۱.۲ لیتر',
        colorName: 'سبز فیروزه‌ای',
        colorHex: '#0f766e',
        optionGroupLabel: 'تعداد فنجان',
        optionValue: 'ست ۶ فنجان + قوری + سینی بامبو',
        price: 2950000,
        stock: 8,
        image: teaServingSetImg,
      },
    ],
    specs: [
      { label: 'جنس قوری', value: 'شیشه مقاوم بوروسیلیکات با صافی قابل جداشدن' },
      { label: 'گنجایش قوری', value: '۹۰۰ میلی‌لیتر یا ۱.۲ لیتر بسته به نسخه' },
      { label: 'جنس سینی و زیرلیوانی', value: 'چوب بامبوی طبیعی پرداخت‌شده' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان قوری پیرکس را روی وارمر شمعی قرار داد؟',
        answer: 'بله، شیشه بوروسیلیکات تحمل دمای وارمر شمعی و آب جوش را دارد.',
      },
    ],
  },
  {
    id: 'yr-pantry-spice-10p',
    title: 'سرویس پاسماوری و بانکه ادویه سرامیکی درب بامبو ۱۰ پارچه',
    englishModel: 'ست نظم‌دهنده کابینت · کد YK-402',
    brandName: 'یک رنگی',
    categoryId: 'kitchen-sets',
    categoryLabel: 'سرویس‌های آشپزخانه',
    image: spiceJarSetImg,
    gallery: [spiceJarSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      '۴ عدد بانکه سایز بزرگ (آرد، شکر، قهوه، چای) همراه با ۶ عدد جاادویه کوچک با واشر سیلیکونی هوابند.',
    fullDescription:
      'سرویس پاسماوری ۱۰ پارچه برای ایجاد نظم و یک‌دستی روی پیشخوان و داخل کابینت طراحی شده است. واشر سیلیکونی زیر درب‌های بامبو از ورود رطوبت جلوگیری کرده و عطر ادویه، چای و قهوه را تازه نگه می‌دارد.',
    variants: [
      {
        id: 'yk402-oat-10p',
        label: 'نباتی مات · ۱۰ پارچه کامل',
        colorName: 'نباتی مات',
        colorHex: '#e5dfd3',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: '۴ بانکه بزرگ + ۶ جاادویه',
        price: 3450000,
        originalPrice: 3980000,
        stock: 14,
        image: spiceJarSetImg,
      },
      {
        id: 'yk402-sage-6p',
        label: 'سبز ملایم · ۶ پارچه ادویه',
        colorName: 'سبز ملایم',
        colorHex: '#6b8e7b',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: 'ست ۶ عددی جاادویه و استند',
        price: 1850000,
        stock: 10,
        image: spiceJarSetImg,
      },
    ],
    specs: [
      { label: 'تعداد اقلام', value: '۴ بانکه در ارتفاع‌های ۱۴ تا ۲۰ سانتی‌متر + ۶ جاادویه' },
      { label: 'نوع درب', value: 'بامبوی طبیعی مجهز به واشر سیلیکونی هوابند' },
      { label: 'جنس بدنه', value: 'سرامیک مات قابل شستشو' },
      { label: 'کاربرد', value: 'نگهداری حبوبات، چای، قهوه، شکر و ادویه‌جات' },
    ],
    faqs: [
      {
        question: 'برچسب روی بانکه‌ها قابل تعویض یا تمیزکردن است؟',
        answer: 'برچسب‌ها در برابر رطوبت و دستمال مرطوب مقاوم‌اند و به‌صورت مرتب روی بدنه نصب می‌شوند.',
      },
    ],
  },
  {
    id: 'yr-cast-iron-pot',
    title: 'قابلمه چدن لعاب‌دار گرد ۲۶ سانتی‌متر مدل دمی یک رنگی',
    englishModel: 'ظرف پخت آهسته · کد YK-108',
    brandName: 'یک رنگی',
    categoryId: 'cookware',
    categoryLabel: 'ظروف پخت‌وپز',
    image: castIronPotSvg,
    gallery: [castIronPotSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'قابلمه چدنی سنگین با لعاب چندلایه، دستگیره یکپارچه و قپه برنجی مناسب فر و اجاق.',
    fullDescription:
      'قابلمه چدن لعاب‌دار برای پخت آرام خورش‌ها، سوپ و نان خانگی ایده‌آل است و به دلیل حفظ حرارت بالا می‌توان آن را مستقیماً از اجاق یا فر روی میز غذا آورد.',
    variants: [
      {
        id: 'yk108-teal-26',
        label: 'سبز یشمی · قطر ۲۶ سانتی‌متر',
        colorName: 'سبز یشمی',
        colorHex: '#0f766e',
        optionGroupLabel: 'سایز دهانه',
        optionValue: '۲۶ سانتی‌متر (۵.۲ لیتر)',
        price: 4650000,
        originalPrice: 5200000,
        stock: 6,
        image: castIronPotSvg,
      },
      {
        id: 'yk108-cream-22',
        label: 'کرم وانیلی · قطر ۲۲ سانتی‌متر',
        colorName: 'کرم وانیلی',
        colorHex: '#ede7dc',
        optionGroupLabel: 'سایز دهانه',
        optionValue: '۲۲ سانتی‌متر (۳.۳ لیتر)',
        price: 3890000,
        stock: 9,
        image: castIronPotSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'چدن ضخیم با پوشش لعاب براق مقاوم در برابر خش' },
      { label: 'تحمل حرارت در فر', value: 'تا ۲۴۰ درجه سانتی‌گراد (اطلاعات نمونه)' },
      { label: 'نوع اجاق', value: 'مناسب اجاق گازی، برقی، القایی و داخل فر' },
    ],
    faqs: [
      {
        question: 'آیا برای سرویس جهیزیه وزن این قابلمه مناسب است؟',
        answer: 'سایز ۲۲ و ۲۶ سانتی‌متر جزو کاربردی‌ترین اندازه‌ها برای استفاده روزانه زوج‌های جوان و مهمانی‌های کوچک است.',
      },
    ],
  },
  {
    id: 'yr-kettle-steel-wood',
    title: 'کتری برقی استیل ۱.۷ لیتری با دسته طرح چوب و قطع‌کن خودکار',
    englishModel: 'لوازم برقی نوشیدنی · کد YK-312',
    brandName: 'یک رنگی',
    categoryId: 'appliances',
    categoryLabel: 'لوازم برقی آشپزخانه',
    image: kettleSvg,
    gallery: [kettleSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'کتری برقی بدنه استیل ۳۰۴ با پایه ۳۶۰ درجه، نشانگر میزان آب و جوش‌آوری سریع در چند دقیقه.',
    fullDescription:
      'کتری برقی یک رنگی با ترکیب استیل مات و دسته گرم طرح چوب، علاوه بر جوش‌آوردن سریع آب برای چای و دمنوش، نمای مرتبی روی صفحه کابینت دارد.',
    variants: [
      {
        id: 'yk312-steel-std',
        label: 'استیل نقره‌ای · ۱.۷ لیتر',
        colorName: 'استیل نقره‌ای',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'گنجایش و توان',
        optionValue: '۱.۷ لیتر · ۲۲۰۰ وات',
        price: 2480000,
        originalPrice: 2850000,
        stock: 18,
        image: kettleSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه داخلی', value: 'استیل ۳۰۴ ضدزنگ بهداشتی' },
      { label: 'ظرفیت', value: '۱.۷ لیتر با نشانگر شفاف سطح آب' },
      { label: 'ایمنی', value: 'قطع‌کن خودکار پس از جوش‌آمدن و محافظت در برابر بی‌آبی' },
    ],
    faqs: [
      {
        question: 'آیا فیلتر رسوب‌گیر دارد؟',
        answer: 'بله، در دهانه خروجی کتری فیلتر مشبک قابل شستشو تعبیه شده است.',
      },
    ],
  },
  {
    id: 'yr-utensils-silicone-7p',
    title: 'ست کفگیر، ملاقه و ابزار آشپزی سیلیکونی با پایه استوانه‌ای ۷ پارچه',
    englishModel: 'ابزار پخت نچسب · کد YK-415',
    brandName: 'یک رنگی',
    categoryId: 'kitchen-sets',
    categoryLabel: 'سرویس‌های آشپزخانه',
    image: utensilsSetSvg,
    gallery: [utensilsSetSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'مجموعه کامل ابزار آشپزی با سری سیلیکونی نسوز ضدخط برای قابلمه‌های سرامیکی و گرانیتی.',
    fullDescription:
      'برای محافظت از پوشش ظروف نچسب، استفاده از ابزار سیلیکونی با دسته چوبی ضروری است. این ست ۷ پارچه همراه با استند سرامیکی روی کابینت تمام ابزارهای روزمره پخت را یک‌جا نگه می‌دارد.',
    variants: [
      {
        id: 'yk415-teal-7p',
        label: 'سبز یشمی و چوب · ۷ پارچه',
        colorName: 'سبز یشمی',
        colorHex: '#0f766e',
        optionGroupLabel: 'تعداد اقلام',
        optionValue: '۶ ابزار پخت + ۱ استند رومیزی',
        price: 1390000,
        stock: 22,
        image: utensilsSetSvg,
      },
      {
        id: 'yk415-charcoal-7p',
        label: 'ذغالی و چوب · ۷ پارچه',
        colorName: 'ذغالی',
        colorHex: '#334155',
        optionGroupLabel: 'تعداد اقلام',
        optionValue: '۶ ابزار پخت + ۱ استند رومیزی',
        price: 1390000,
        stock: 13,
        image: utensilsSetSvg,
      },
    ],
    specs: [
      { label: 'جنس سری ابزارها', value: 'سیلیکون گرید غذایی مقاوم تا ۲۲۰ درجه سانتی‌گراد' },
      { label: 'جنس دسته', value: 'چوب بامبو پرداخت‌شده' },
      { label: 'اقلام مجموعه', value: 'ملاقه، کفگیر شیاردار، قاشق سرو، لیسک، همزن و انبر' },
    ],
    faqs: [
      {
        question: 'آیا روی قابلمه سرامیکی خط می‌اندازد؟',
        answer: 'خیر، سری‌های انعطاف‌پذیر سیلیکونی کاملاً برای ظروف نچسب، سرامیکی و گرانیتی ایمن هستند.',
      },
    ],
  },
  {
    id: 'yr-appetizer-serving-set',
    title: 'سرویس اردو‌خوری و پیاله پذیرایی سرامیکی با سینی چوبی ۴ پارچه',
    englishModel: 'ظروف سرو و مهمانی · کد YK-218',
    brandName: 'یک رنگی',
    categoryId: 'tableware',
    categoryLabel: 'ظروف غذاخوری و پذیرایی',
    image: servingPlatterSvg,
    gallery: [servingPlatterSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'سه پیاله سرامیکی سفید مات روی سینی بامبوی دسته‌دار، مناسب سرو تنقلات، پیش‌غذا و صبحانه.',
    fullDescription:
      'چیدمان صبحانه و پذیرایی عصرانه با ست اردو‌خوری ۴ پارچه بسیار منظم‌تر می‌شود. پیاله‌ها به‌صورت مجزا قابل شستشو هستند و سینی بامبو جای مخصوص قرارگیری آن‌ها را دارد.',
    variants: [
      {
        id: 'yk218-white-bamboo',
        label: 'سفید مات و بامبو · ۴ پارچه',
        colorName: 'سفید و چوب بامبو',
        colorHex: '#f1f5f9',
        optionGroupLabel: 'ساختار ست',
        optionValue: '۳ پیاله سرامیکی + ۱ سینی بامبو',
        price: 1180000,
        originalPrice: 1420000,
        stock: 19,
        image: servingPlatterSvg,
      },
    ],
    specs: [
      { label: 'ابعاد سینی', value: '۳۲ × ۱۱ سانتی‌متر از چوب بامبو' },
      { label: 'تعداد پیاله‌ها', value: '۳ پیاله سرامیکی لعاب‌دار مجزا' },
      { label: 'شستشو', value: 'پیاله‌ها قابل شستشو در ماشین ظرفشویی، سینی با دستمال مرطوب' },
    ],
    faqs: [],
  },
  {
    id: 'yr-dowry-package-18p',
    title: 'پکیج جهیزیه هماهنگ عروس یک رنگی (سرویس پخت + غذاخوری + پذیرایی)',
    englishModel: 'ست جامع جهیزیه · کد YK-500',
    brandName: 'یک رنگی',
    categoryId: 'dowry',
    categoryLabel: 'ملزومات جهیزیه',
    image: dowryBundleSvg,
    gallery: [dowryBundleSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پکیج جهیزیه',
    shortDescription:
      'مجموعه برگزیده و هم‌رنگ برای چیدمان یک‌دست آشپزخانه نوعروس شامل سرویس قابلمه، غذاخوری و ست چای.',
    fullDescription:
      'پکیج هماهنگ جهیزیه یک رنگی مخصوص زوج‌های جوان و خریداران جهیزیه گردآوری شده تا بدون دغدغه ست‌کردن رنگ‌ها، اقلام اصلی پخت‌وپز و پذیرایی را در یک هارمونی زیبا تهیه کنند.',
    variants: [
      {
        id: 'yk500-jade-pearl',
        label: 'ست سبز یشمی و عاجی · پکیج کامل عروس',
        colorName: 'سبز یشمی و عاجی',
        colorHex: '#0f766e',
        optionGroupLabel: 'سطح پکیج',
        optionValue: 'سرویس پخت + غذاخوری ۶ نفره + ست چای',
        price: 14900000,
        originalPrice: 17200000,
        stock: 5,
        image: dowryBundleSvg,
      },
      {
        id: 'yk500-ivory-gold',
        label: 'ست کرم صدفی و طلایی · پکیج کامل عروس',
        colorName: 'کرم صدفی و طلایی',
        colorHex: '#e7dcc8',
        optionGroupLabel: 'سطح پکیج',
        optionValue: 'سرویس پخت + غذاخوری ۱۲ نفره + ست چای',
        price: 19500000,
        stock: 3,
        image: dowryBundleSvg,
      },
    ],
    specs: [
      { label: 'اجزای پکیج نمونه', value: 'سرویس قابلمه ۱۰ پارچه + غذاخوری ۱۸/۳۰ پارچه + ست پذیرایی چای' },
      { label: 'هماهنگی بصری', value: 'طراحی شده در یک پالت رنگی یکپارچه مخصوص جهیزیه' },
      { label: 'بسته‌بندی', value: 'جعبه‌های مجزای محافظه‌دار مناسب هدیه و چیدمان' },
    ],
    faqs: [
      {
        question: 'آیا امکان انتخاب رنگ هماهنگ در همه اقلام پکیج وجود دارد؟',
        answer: 'بله، هر دو نسخه سبز یشمی/عاجی و کرم صدفی با رنگ‌بندی هماهنگ برای آشپزخانه طراحی شده‌اند.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
