import type { SkillHighlightItem } from '../types';

export const whatIDoContent = {
  title: 'O Que Eu Faço',
  subtitle: 'Design, código e movimento',
  topics: [
    {
      id: 'topic-uiux',
      label: 'UI/UX',
      subtitle: 'Design de interfaces e sistemas visuais',
      tools: 'Figma · Design systems · Protótipos · Direção de arte',
      description:
        'Desenho a interface do começo ao fim: organizo a informação, faço os wireframes e chego em protótipos navegáveis bem próximos do produto final.',
      y2kGradient:
        'linear-gradient(135deg, #ff007f 0%, #7928ca 55%, #111827 100%)',
      level: 96,
      bars: [90, 96, 100, 92, 88, 95, 94, 96],
    },
    {
      id: 'topic-frontend',
      label: 'Front-End',
      subtitle: 'Interfaces para web e mobile',
      tools: 'React · React Native · TypeScript · Vue.js · Angular · Swift',
      description:
        'Transformo layouts em componentes limpos e reaproveitáveis, com tipagem, boa performance e o mesmo cuidado na web, no iOS e no Android.',
      y2kGradient:
        'linear-gradient(135deg, #00f0ff 0%, #0066ff 55%, #0f172a 100%)',
      level: 98,
      bars: [95, 100, 98, 94, 92, 98, 96, 94],
    },
    {
      id: 'topic-backend',
      label: 'Back-End',
      subtitle: 'APIs, bancos de dados e linguagem natural',
      tools: 'Nest.js · Python · PHP e Laravel · PostgreSQL · Docker',
      description:
        'Monto APIs REST, modelo bancos relacionais e uso Python para processar texto quando o projeto pede.',
      y2kGradient:
        'linear-gradient(135deg, #39ff14 0%, #059669 55%, #06281e 100%)',
      level: 88,
      bars: [78, 86, 90, 84, 88, 82, 85, 88],
    },
    {
      id: 'topic-motion',
      label: 'Motion Design',
      subtitle: 'Animação e 3D na web',
      tools: 'GSAP · Three.js · React Three Fiber · Framer Motion',
      description:
        'Coloco movimento nas telas: transições bem sincronizadas, microinterações com peso e cenas em 3D direto no navegador.',
      y2kGradient:
        'linear-gradient(135deg, #ffbe0b 0%, #fb5607 52%, #3a0ca3 100%)',
      level: 94,
      bars: [84, 92, 96, 90, 94, 88, 95, 92],
    },
  ] as SkillHighlightItem[],
};
