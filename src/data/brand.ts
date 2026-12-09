export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  primaryOnDark: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName?: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'yekrangi',
  persianName: 'یک رنگی',
  domainTitle: 'لوازم آشپزخانه، ظروف پخت‌وپز و ملزومات جهیزیه',
  slogan: 'آشپزخانه‌ای هماهنگ، خانه‌ای یک‌رنگ',
  description:
    'پیش‌نمایش فروشگاه اینترنتی یک رنگی برای عرضه انواع ظروف پخت‌وپز، سرویس‌های غذاخوری و پذیرایی، ست‌های آشپزخانه و ملزومات جهیزیه با تمرکز بر زیبایی، کارایی و هماهنگی رنگ در چیدمان منزل.',
  previewNotice: 'پیشنمایش طراحی؛ محصولات، قیمتها و مشخصات این فروشگاه نمونهاند.',
  palette: {
    primary: '#0f766e',
    primaryHover: '#115e59',
    primarySoft: 'rgba(15, 118, 110, 0.1)',
    primaryOnDark: '#2dd4bf',
    secondary: '#15803d',
    background: '#f8fafc',
    surface: '#ffffff',
    surfaceAlt: '#f1f5f9',
    text: '#0f172a',
    muted: '#64748b',
    border: '#e2e8f0',
    dark: '#1c1e21',
    darkElevated: '#272a2e',
  },
  searchKeywords: [
    'سرویس قابلمه گرانیتی',
    'سرویس غذاخوری چینی',
    'پکیج جهیزیه عروس',
    'ست چای‌خوری و قوری',
    'پاسماوری و بانکه ادویه',
    'اسپرسوساز خانگی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-primary-on-dark', palette.primaryOnDark);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
