import { renderToString } from 'react-dom/server';
import { ServerStyleSheet } from 'styled-components';
import { contactContent } from '../content/sections/contactContent';
import type { QuickLocale } from '../content/sections/quickContent';
import { QuickApp } from './QuickApp';
import { getQuickMeta, quickLocales } from './meta';

function render(locale: QuickLocale) {
  const sheet = new ServerStyleSheet();
  try {
    const html = renderToString(
      sheet.collectStyles(<QuickApp locale={locale} />),
    );
    const styleTags = sheet.getStyleTags();
    return { html, styleTags };
  } finally {
    sheet.seal();
  }
}

function personJsonLd(locale: QuickLocale) {
  const meta = getQuickMeta(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Pedro Paulo',
    alternateName: 'Pepe',
    jobTitle: locale.role,
    url: meta.url,
    image: meta.image,
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'SE',
      addressCountry: 'BR',
    },
    knowsAbout: locale.skills.map((skill) => skill.label),
    sameAs: contactContent.links
      .filter((link) => link.url.startsWith('http'))
      .map((link) => link.url),
  };
}

export const alternates = quickLocales.map((locale) => {
  const { lang, url } = getQuickMeta(locale);
  return { lang, url };
});

export function renderPages() {
  return quickLocales.map((locale) => ({
    ...render(locale),
    meta: getQuickMeta(locale),
    jsonLd: personJsonLd(locale),
  }));
}
