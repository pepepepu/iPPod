export interface AboutTrack {
  id: string;
  label: string;
  meta: string;
  content: string;
  imageSrc?: string;
}

export const aboutContent = {
  title: 'Pedro Paulo',
  subtitle: 'Desenvolvedor front-end e designer de UI/UX',
  y2kGradient:
    'linear-gradient(135deg, #00f0ff 0%, #1d4ed8 52%, #090d16 100%)',
  tracks: [
    {
      id: 'bio-01',
      label: 'Quem sou',
      meta: 'Pepe · Sergipe',
      content:
        'Trabalho entre o código e o design. Gosto de interfaces rápidas, bem acabadas e com um pouco de memória afetiva.',
    },
    {
      id: 'bio-02',
      label: 'Onde trabalho',
      meta: 'SEAD e ZDoc · Analista de sistemas',
      content:
        'Sou analista de sistemas na SEAD, onde desenvolvo plataformas web e mobile do governo de Sergipe usadas por milhares de pessoas.',
    },
    {
      id: 'bio-03',
      label: 'Onde estudo',
      meta: 'UFS · Engenharia de Computação',
      content:
        'Curso Engenharia de Computação na UFS e faço parte da LAWD, a liga acadêmica de desenvolvimento web, onde pesquiso web e processamento de linguagem natural.',
    },
  ] as AboutTrack[],
};
