import { renderToString } from 'react-dom/server';
import { ServerStyleSheet } from 'styled-components';
import { QuickApp } from './QuickApp';
import { quickMeta } from './meta';
import { aboutContent } from '../content/sections/aboutContent';
import { contactContent } from '../content/sections/contactContent';
import { whatIDoContent } from '../content/sections/whatIDoContent';

export { quickMeta };

export function render() {
  const sheet = new ServerStyleSheet();
  try {
    const html = renderToString(sheet.collectStyles(<QuickApp />));
    const styleTags = sheet.getStyleTags();
    return { html, styleTags };
  } finally {
    sheet.seal();
  }
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Pedro Paulo',
    alternateName: 'Pepe',
    jobTitle: aboutContent.subtitle,
    url: quickMeta.url,
    image: quickMeta.image,
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'SE',
      addressCountry: 'BR',
    },
    knowsAbout: whatIDoContent.topics.map((topic) => topic.label),
    sameAs: contactContent.links
      .filter((link) => link.url.startsWith('http'))
      .map((link) => link.url),
  };
}
