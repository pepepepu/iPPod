export interface QuickSectionNote {
  anchor: string;
  navLabel: string;
  heading: string;
  lede: string;
  focus: string;
}

export const quickContent = {
  catalog: 'IPPOD-001',
  edition: 'Edição rápida // Lyric book',
  location: 'Sergipe, Brasil',
  availability: 'Disponível para freelas e vagas',
  backPrefix: 'Voltar ao',
  backTarget: 'iPPod 3D',
  ippodHint:
    'Este é o encarte. O aparelho completo, em 3D, liga com a tecla P.',
  legal: 'Todos os direitos reservados. Feito em Sergipe.',
  authorNoteTitle: 'Nota do autor',
  stackTitle: 'Ficha técnica',
  contactTitle: 'Contato direto',
  traySideLabel: 'Faixas & Contato',
  albumOrder: ['expediente', 'autorais', 'campus-sessions'],
  sectionNotes: {
    expediente: {
      anchor: 'expediente',
      navLabel: 'Expediente',
      heading: 'Expediente',
      lede: 'Sistemas do governo de Sergipe que desenvolvo como analista na SEAD, junto com a ZDoc. Produtos usados todos os dias por servidores e cidadãos.',
      focus: 'Serviço público digital',
    },
    autorais: {
      anchor: 'autorais',
      navLabel: 'Autorais',
      heading: 'Autorais',
      lede: 'Projetos meus, do rascunho ao deploy. É onde testo ideias de interação, tipografia e movimento antes de levar para o trabalho.',
      focus: 'Produto, interação e motion',
    },
    'campus-sessions': {
      anchor: 'campus',
      navLabel: 'Campus',
      heading: 'Campus Sessions',
      lede: 'Trabalhos feitos dentro da Universidade Federal de Sergipe, com a LAWD e parceiros como EBSERH e FAPESE.',
      focus: 'Extensão universitária',
    },
  } as Record<string, QuickSectionNote>,
};
