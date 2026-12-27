import type { ProjectItem } from '../types';
import { aboutContent, type AboutTrack } from './aboutContent';
import { contactContent } from './contactContent';
import {
  highlightLabels,
  projectAlbumsContent,
  projectsContent,
} from './projectsContent';
import { whatIDoContent } from './whatIDoContent';

export interface QuickSection {
  id: string;
  anchor: string;
  navLabel: string;
  heading: string;
  lede: string;
  focus: string;
  session: string;
  artist: string;
  credits: string;
  projectIds: string[];
}

export interface QuickLocale {
  lang: string;
  ogLocale: string;
  path: string;
  meta: {
    title: string;
    description: string;
    imageAlt: string;
  };
  alternate: {
    lang: string;
    path: string;
    shortLabel: string;
    label: string;
  };
  anchors: {
    booklet: string;
    about: string;
    tracks: string;
  };
  ui: {
    skipLink: string;
    sectionsNav: string;
    contactNav: string;
    backPrefix: string;
    backTarget: string;
    about: string;
    email: string;
    location: string;
    year: string;
    edition: string;
    page: string;
    authorNote: string;
    stack: string;
    directContact: string;
    tracks: string;
    trackUnit: string;
    trackList: string;
    tracksAndContact: string;
    projects: string;
    session: string;
    focus: string;
    contact: string;
    newTab: string;
    copyEmail: string;
    emailCopied: string;
    copyFailed: string;
    appStore: string;
    openProject: string;
    caseStudy: string;
    code: string;
    apiCode: string;
    part: string;
    decision: string;
    result: string;
  };
  catalog: string;
  edition: string;
  location: string;
  availability: string;
  ippodHint: string;
  legal: string;
  name: string;
  role: string;
  about: AboutTrack[];
  skills: { id: string; label: string; tools: string }[];
  contactMessage: string;
  sections: QuickSection[];
  projects: ProjectItem[];
}

export const featuredProjectIds = [
  'aura',
  'bills',
  'servidor-se-mobile',
  'gap',
];

function getAlbumSection(albumId: string) {
  const album = projectAlbumsContent.find((item) => item.id === albumId)!;
  return {
    id: album.id,
    session: album.year,
    artist: album.artist,
    credits: album.credits,
    projectIds: album.projectIds.filter(
      (id) => !featuredProjectIds.includes(id),
    ),
  };
}

export const quickContent: QuickLocale = {
  lang: 'pt-BR',
  ogLocale: 'pt_BR',
  path: '/rapido',
  meta: {
    title: 'Pedro Paulo — Design Engineer | iPPod (versão rápida)',
    description:
      'Design Engineer de Sergipe. Desenho e construo produtos digitais com identidade própria, da direção de arte ao deploy. Projetos e contato em uma página.',
    imageAlt:
      'iPPod: um iPod com o menu do portfólio de Pedro Paulo, Design Engineer.',
  },
  alternate: {
    lang: 'en',
    path: '/en',
    shortLabel: 'EN',
    label: 'Read this page in English',
  },
  anchors: { booklet: 'encarte', about: 'sobre', tracks: 'faixas' },
  ui: {
    skipLink: 'Pular para o encarte',
    sectionsNav: 'Seções do encarte',
    contactNav: 'Idioma e contato rápido',
    backPrefix: 'Voltar ao',
    backTarget: 'iPPod 3D',
    about: 'Sobre',
    email: 'E-mail',
    location: 'Local',
    year: 'Ano',
    edition: 'Edição',
    page: 'PÁG.',
    authorNote: 'Nota do autor',
    stack: 'Ficha técnica',
    directContact: 'Contato direto',
    tracks: 'Faixas',
    trackUnit: 'faixas',
    trackList: 'Lista de faixas',
    tracksAndContact: 'Faixas & Contato',
    projects: 'Projetos',
    session: 'Sessão',
    focus: 'Foco',
    contact: 'Contato',
    newTab: '(abre em nova aba)',
    copyEmail: 'Copiar e-mail',
    emailCopied: 'E-mail copiado',
    copyFailed: 'Não deu para copiar',
    appStore: 'Ver na App Store',
    openProject: 'Abrir projeto',
    caseStudy: 'Estudo de caso',
    code: 'Código no GitHub',
    apiCode: 'Código da API',
    part: highlightLabels.part,
    decision: highlightLabels.decision,
    result: highlightLabels.result,
  },
  catalog: 'IPPOD-001',
  edition: 'Edição rápida // Lyric book',
  location: 'Sergipe, Brasil',
  availability: 'Disponível para freelas e vagas',
  ippodHint:
    'Este é o encarte. O aparelho completo, em 3D, liga com a tecla P.',
  legal: 'Todos os direitos reservados. Feito em Sergipe.',
  name: aboutContent.title,
  role: aboutContent.subtitle,
  about: aboutContent.tracks,
  skills: whatIDoContent.topics,
  contactMessage: contactContent.message,
  sections: [
    {
      id: 'destaques',
      anchor: 'destaques',
      navLabel: 'Destaques',
      heading: 'Destaques',
      lede: 'Quatro faixas para começar: três projetos autorais e um app do governo de Sergipe.',
      focus: 'Produto, interação e mobile',
      session: 'SINGLES',
      artist: 'Pedro Paulo',
      credits: 'As faixas para ouvir primeiro',
      projectIds: featuredProjectIds,
    },
    {
      ...getAlbumSection('expediente'),
      anchor: 'expediente',
      navLabel: 'Expediente',
      heading: 'Expediente',
      lede: 'Sistemas do governo de Sergipe que desenvolvo como analista na SEAD, junto com a ZDoc.',
      focus: 'Serviço público digital',
    },
    {
      ...getAlbumSection('autorais'),
      anchor: 'autorais',
      navLabel: 'Autorais',
      heading: 'Autorais',
      lede: 'Projetos meus, do rascunho ao deploy. É onde testo ideias de interação, tipografia e movimento antes de levar para o trabalho.',
      focus: 'Produto, interação e motion',
    },
    {
      ...getAlbumSection('campus-sessions'),
      anchor: 'campus',
      navLabel: 'Campus',
      heading: 'Campus Sessions',
      lede: 'Trabalhos feitos dentro da Universidade Federal de Sergipe, com a LAWD e parceiros como EBSERH e FAPESE.',
      focus: 'Extensão universitária',
    },
  ],
  projects: projectsContent,
};
