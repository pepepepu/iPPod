import {
  quickContent,
  type QuickLocale,
} from '../content/sections/quickContent';
import { quickContentEn } from '../content/sections/quickContentEn';

export const SITE_URL = 'https://ippod.vercel.app';

export const quickLocales: QuickLocale[] = [quickContent, quickContentEn];

export function getQuickMeta(locale: QuickLocale) {
  return {
    ...locale.meta,
    lang: locale.lang,
    ogLocale: locale.ogLocale,
    path: locale.path,
    url: `${SITE_URL}${locale.path}`,
    image: `${SITE_URL}/og/ippod-og.jpg`,
  };
}
