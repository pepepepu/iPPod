import type { ProjectAlbum, ProjectItem } from "../types";

export type PortfolioProjectItem = ProjectItem & {
  landingUrl?: string;
  landingLabel?: string;
};

export const projectsContent: PortfolioProjectItem[] = [
  {
    id: "bills",
    trackNumber: "01",
    albumId: "autorais",
    contextLabel: "Projeto autoral · PWA de finanças da casa",
    title: "bills.",
    description:
      "PWA para organizar as contas da casa com rateio proporcional à renda, parcelas, assinaturas, agenda de vencimentos e lembretes por e-mail.",
    tags: ["React", "TypeScript", "Styled Components", "Motion", "PWA"],
    y2kGradient:
      "linear-gradient(135deg, #ff3e9a 0%, #6366f1 52%, #0f172a 100%)",
    discCode: "AUT-01",
    liveUrl: "https://bills-financas.vercel.app",
    liveLabel: "Abrir App",
    landingUrl: "https://bills-landing-page.vercel.app",
    landingLabel: "Landing Page",
    repoUrl: "https://github.com/pepepepu/bills-web",
    apiRepoUrl: "https://github.com/pepepepu/bills-api",
  },
  {
    id: "aura",
    trackNumber: "02",
    albumId: "autorais",
    contextLabel: "Projeto autoral · Leitura visual de músicas",
    title: "aura",
    description:
      "Escolha uma música, duas ou três: o som e as cores da capa viram luz viva, um arquétipo e um cartão para compartilhar.",
    tags: ["React", "TypeScript", "Web Audio", "Canvas 2D", "GSAP"],
    y2kGradient:
      "linear-gradient(135deg, #ff007f 0%, #7928ca 48%, #00f0ff 100%)",
    discCode: "AUT-02",
    liveUrl: "https://aaauraaa.vercel.app",
    liveLabel: "Visitar Site",
    repoUrl: "https://github.com/pepepepu/aura",
  },
  {
    id: "gap",
    trackNumber: "03",
    albumId: "autorais",
    contextLabel: "Projeto autoral · Editor de imagem experimental",
    title: "gap[ ]",
    description:
      "Um editor de fotos que recorta imagens em pedaços e encaixa esses recortes no meio do texto, como numa composição tipográfica.",
    tags: ["React", "TypeScript", "UI/UX", "Canvas API"],
    y2kGradient:
      "linear-gradient(135deg, #39ff14 0%, #3b82f6 48%, #0f172a 100%)",
    discCode: "AUT-03",
    liveUrl: "https://g-a-p.vercel.app/",
    liveLabel: "Visitar Site",
    repoUrl: "https://github.com/pepepepu/gap",
  },
  {
    id: "media",
    trackNumber: "04",
    albumId: "autorais",
    contextLabel: "Projeto autoral · Painel de referências culturais",
    title: "media .",
    description:
      "Conceito de painel que junta música, cinema e referências visuais a partir do que você costuma ouvir.",
    tags: ["Product Design", "UX/UI", "Figma", "Branding"],
    y2kGradient:
      "linear-gradient(135deg, #00f5d4 0%, #00bbf9 50%, #1d3557 100%)",
    discCode: "AUT-04",
    liveUrl:
      "https://www.behance.net/gallery/241873165/media-Cultural-Identity-Hub-Dashboard",
    liveLabel: "Ver no Behance",
  },
  {
    id: "landing-ppage",
    trackNumber: "05",
    albumId: "autorais",
    contextLabel: "Projeto autoral · Landing page",
    title: "landingPPage",
    description:
      "Landing page com animações em GSAP que acompanham a rolagem e um visual enxuto, pensado para converter.",
    tags: ["React", "GSAP", "TypeScript", "UI/UX", "Styled Components"],
    y2kGradient:
      "linear-gradient(135deg, #39ff14 0%, #00b4d8 52%, #03045e 100%)",
    discCode: "AUT-05",
    liveUrl: "https://landing-ppage-model.vercel.app/",
    liveLabel: "Visitar Site",
    repoUrl: "https://github.com/pepepepu/landing-page.git",
  },
  {
    id: "zine",
    trackNumber: "06",
    albumId: "autorais",
    contextLabel: "Projeto autoral · Editor de fanzines",
    title: "Zine",
    description:
      "Editor inspirado nos fanzines dos anos 2000: colagem com cara de xerox e arquivo pronto para imprimir.",
    tags: ["React", "GSAP", "TypeScript", "UI/UX", "PDF"],
    y2kGradient:
      "linear-gradient(135deg, #ffbe0b 0%, #ff006e 52%, #3a0ca3 100%)",
    discCode: "AUT-06",
    liveUrl: "https://make-my-zine.vercel.app/",
    liveLabel: "Visitar Site",
    repoUrl: "https://github.com/pepepepu/zine",
  },
  {
    id: "cafe-com-case-13",
    trackNumber: "01",
    albumId: "campus-sessions",
    contextLabel: "LAWD e UFS · Site de evento",
    title: "Café com Case",
    description:
      "Site da 13ª edição do Café com Case na UFS, feito junto com a LAWD.",
    tags: ["React", "UI/UX Design", "Motion", "LAWD"],
    y2kGradient:
      "linear-gradient(135deg, #fb923c 0%, #db2777 55%, #1f122b 100%)",
    discCode: "UFS-01",
    liveUrl: "https://www.cafecomcase.com.br",
    liveLabel: "Visitar Site",
  },
  {
    id: "sgd-ebserh",
    trackNumber: "02",
    albumId: "campus-sessions",
    contextLabel: "EBSERH, UFS e FAPESE · Sistema web",
    title: "Projeto SGD",
    description:
      "Sistema para organizar demandas, entregas e faturamento de projetos hospitalares e acadêmicos.",
    tags: ["React", "TypeScript", "Faturamento", "UI/UX"],
    y2kGradient:
      "linear-gradient(135deg, #f43f5e 0%, #9333ea 52%, #0f172a 100%)",
    discCode: "UFS-02",
    liveUrl: "https://portalsgd.com.br",
    liveLabel: "Visitar Site",
  },
  {
    id: "portal-do-servidor",
    trackNumber: "01",
    albumId: "expediente",
    contextLabel: "SEAD e ZDoc · Plataforma web",
    title: "Portal do Servidor",
    description:
      "O portal dos servidores públicos de Sergipe: contracheque, requerimentos, benefícios e outros serviços num só lugar.",
    tags: ["React", "TypeScript", "UI/UX", "GovTech"],
    y2kGradient:
      "linear-gradient(135deg, #38bdf8 0%, #1d4ed8 55%, #0f172a 100%)",
    discCode: "EXP-01",
    liveUrl: "https://portaldoservidor.sead.se.gov.br",
    liveLabel: "Visitar Portal",
  },
  {
    id: "servidor-se-mobile",
    trackNumber: "02",
    albumId: "expediente",
    contextLabel: "SEAD e ZDoc · App para iOS e Android",
    title: "Servidor.SE",
    description:
      "A versão para celular do Portal do Servidor, com carteira funcional digital, avisos e atalhos.",
    tags: ["React Native", "TypeScript", "Mobile UI", "iOS & Android"],
    y2kGradient:
      "linear-gradient(135deg, #00f0ff 0%, #3b82f6 50%, #1e1b4b 100%)",
    discCode: "EXP-02",
    liveUrl: "https://apps.apple.com/br/app/servidor-se/id6743541650",
    liveLabel: "Conhecer App",
  },
  {
    id: "agenda-facil",
    trackNumber: "03",
    albumId: "expediente",
    contextLabel: "SEAD e ZDoc · Agendamento para o cidadão",
    title: "AgendaFÁCIL",
    description:
      "Agendamento de atendimento nas unidades do CEAC em Sergipe, feito para ser claro e acessível.",
    tags: ["React", "TypeScript", "UI/UX", "Serviço Público"],
    y2kGradient:
      "linear-gradient(135deg, #4ade80 0%, #0284c7 55%, #0f172a 100%)",
    discCode: "EXP-03",
    liveUrl: "https://agendafacil.se.gov.br",
    liveLabel: "Visitar Site",
  },
  {
    id: "agenda-facil-admin",
    trackNumber: "04",
    albumId: "expediente",
    contextLabel: "SEAD e ZDoc · Painel administrativo",
    title: "AgendaADMIN",
    description:
      "Painel da equipe do CEAC para controlar vagas, guichês, unidades e os números do atendimento.",
    tags: ["React", "TypeScript", "Dashboard", "Front-End"],
    y2kGradient:
      "linear-gradient(135deg, #a855f7 0%, #4f46e5 52%, #090d16 100%)",
    discCode: "EXP-04",
    liveUrl: "https://agendaadmin.se.gov.br",
    liveLabel: "Visitar Site",
  },
];

export const projectAlbumsContent: ProjectAlbum[] = [
  {
    id: "autorais",
    title: "Autorais",
    artist: "Pedro Paulo",
    credits: "Faixas autorais, do rascunho ao deploy",
    year: "LADO A",
    projectIds: ["bills", "aura", "gap", "media", "landing-ppage", "zine"],
  },
  {
    id: "campus-sessions",
    title: "Campus Sessions",
    artist: "Pedro Paulo feat. UFS",
    credits: "Projetos gravados ao vivo na Universidade Federal de Sergipe",
    year: "AO VIVO",
    projectIds: ["cafe-com-case-13", "sgd-ebserh"],
  },
  {
    id: "expediente",
    title: "Expediente",
    artist: "Pedro Paulo feat. SEAD / ZDoc",
    credits:
      "Sistemas do serviço público de Sergipe, feitos em horário comercial",
    year: "9 ÀS 18",
    projectIds: [
      "portal-do-servidor",
      "servidor-se-mobile",
      "agenda-facil",
      "agenda-facil-admin",
    ],
  },
];

export function getAlbumProjects(album: ProjectAlbum) {
  return album.projectIds
    .map((id) => projectsContent.find((project) => project.id === id))
    .filter((project): project is PortfolioProjectItem => Boolean(project));
}

export function getAlbumIndexForProject(projectIndex: number) {
  const project = projectsContent[projectIndex];
  const albumIndex = projectAlbumsContent.findIndex(
    (album) => album.id === project?.albumId,
  );
  return albumIndex >= 0 ? albumIndex : 0;
}

export function getProjectDetailActions(project: PortfolioProjectItem) {
  const actions: {
    label: string;
    type: "live" | "repo" | "back";
    url?: string;
  }[] = [];

  if (project.liveUrl && project.liveUrl !== "#") {
    actions.push({
      label: project.liveLabel || "Visitar Site",
      type: "live",
      url: project.liveUrl,
    });
  }

  if (project.landingUrl && project.landingUrl !== "#") {
    actions.push({
      label: project.landingLabel || "Landing Page",
      type: "live",
      url: project.landingUrl,
    });
  }

  if (project.repoUrl) {
    actions.push({
      label: "Repositório GitHub",
      type: "repo",
      url: project.repoUrl,
    });
  }

  if (project.apiRepoUrl) {
    actions.push({
      label: "Repositório da API",
      type: "repo",
      url: project.apiRepoUrl,
    });
  }

  actions.push({
    label: "Voltar para o álbum",
    type: "back",
  });

  return actions;
}
