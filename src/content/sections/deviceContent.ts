import type { IPPodColorPreset, MainMenuItem, TrackItem } from '../types';

export const SPOTIFY_PLAYLIST_URL =
  'https://open.spotify.com/playlist/25cDn7Ld2gyXB9lteQroO0';

const PLAYLIST_GRADIENT =
  'linear-gradient(135deg, #1ed760 0%, #00b4d8 55%, #0b1a12 100%)';

const playlistTracks: TrackItem[] = [
  {
    id: '0jF4xsiVd8AQoIEUmn7KLt',
    number: '01',
    title: 'Things I Imagined',
    artist: 'Solange',
    album: 'When I Get Home',
    duration: 119,
    y2kGradient: PLAYLIST_GRADIENT,
    coverUrl: 'https://i.scdn.co/image/ab67616d00001e021b0b38318e394f5fb856dc12',
    trackUrl: 'https://open.spotify.com/track/0jF4xsiVd8AQoIEUmn7KLt',
  },
  {
    id: '6b6LmQZz9yeMnFQDFWQa5E',
    number: '02',
    title: 'Can I Hold the Mic (interlude)',
    artist: 'Solange',
    album: 'When I Get Home',
    duration: 21,
    y2kGradient: PLAYLIST_GRADIENT,
    coverUrl: 'https://i.scdn.co/image/ab67616d00001e021b0b38318e394f5fb856dc12',
    trackUrl: 'https://open.spotify.com/track/6b6LmQZz9yeMnFQDFWQa5E',
  },
  {
    id: '6ZDQdAeTYt13V67K7LJXDv',
    number: '03',
    title: 'Jerrod',
    artist: 'Solange',
    album: 'When I Get Home',
    duration: 182,
    y2kGradient: PLAYLIST_GRADIENT,
    coverUrl: 'https://i.scdn.co/image/ab67616d00001e021b0b38318e394f5fb856dc12',
    trackUrl: 'https://open.spotify.com/track/6ZDQdAeTYt13V67K7LJXDv',
  },
  {
    id: '7yvdp8dqmxExSJwT2fn6Xq',
    number: '04',
    title: 'Binz',
    artist: 'Solange',
    album: 'When I Get Home',
    duration: 111,
    y2kGradient: PLAYLIST_GRADIENT,
    coverUrl: 'https://i.scdn.co/image/ab67616d00001e021b0b38318e394f5fb856dc12',
    trackUrl: 'https://open.spotify.com/track/7yvdp8dqmxExSJwT2fn6Xq',
  },
  {
    id: '5hR0wTnydz6lmErOV4c0sp',
    number: '05',
    title: 'Losing You',
    artist: 'Solange',
    album: 'Losing You',
    duration: 260,
    y2kGradient: PLAYLIST_GRADIENT,
    coverUrl: 'https://i.scdn.co/image/ab67616d00001e024c6a71f3fc50ec1fce3f8f28',
    trackUrl: 'https://open.spotify.com/track/5hR0wTnydz6lmErOV4c0sp',
  },
  {
    id: '4bp2wYweUPvsBrQfntdYcr',
    number: '06',
    title: 'Welcome To My Island',
    artist: 'Caroline Polachek',
    album: 'Desire, I Want To Turn Into You',
    duration: 232,
    y2kGradient: PLAYLIST_GRADIENT,
    coverUrl: 'https://i.scdn.co/image/ab67616d00001e02de17893c581b6f4fbeba51e1',
    trackUrl: 'https://open.spotify.com/track/4bp2wYweUPvsBrQfntdYcr',
  },
  {
    id: '4Q5LWPIKCuV6LRdDeqOYM7',
    number: '07',
    title: 'Pretty In Possible',
    artist: 'Caroline Polachek',
    album: 'Desire, I Want To Turn Into You',
    duration: 216,
    y2kGradient: PLAYLIST_GRADIENT,
    coverUrl: 'https://i.scdn.co/image/ab67616d00001e02de17893c581b6f4fbeba51e1',
    trackUrl: 'https://open.spotify.com/track/4Q5LWPIKCuV6LRdDeqOYM7',
  },
  {
    id: '40tRJ8bMkIkXh8vhHKQsoX',
    number: '08',
    title: 'Bunny Is A Rider',
    artist: 'Caroline Polachek',
    album: 'Desire, I Want To Turn Into You',
    duration: 193,
    y2kGradient: PLAYLIST_GRADIENT,
    coverUrl: 'https://i.scdn.co/image/ab67616d00001e02de17893c581b6f4fbeba51e1',
    trackUrl: 'https://open.spotify.com/track/40tRJ8bMkIkXh8vhHKQsoX',
  },
  {
    id: '203bhpOhWluOytYjvwQfl7',
    number: '09',
    title: 'Sunset',
    artist: 'Caroline Polachek',
    album: 'Desire, I Want To Turn Into You',
    duration: 162,
    y2kGradient: PLAYLIST_GRADIENT,
    coverUrl: 'https://i.scdn.co/image/ab67616d00001e02de17893c581b6f4fbeba51e1',
    trackUrl: 'https://open.spotify.com/track/203bhpOhWluOytYjvwQfl7',
  },
];

export const spotifyPlaylistContent = {
  name: 'criatividade',
  owner: 'Pedro Paulo',
  imageSrc: undefined as string | undefined,
  url: SPOTIFY_PLAYLIST_URL,
  tracks: playlistTracks,
  totalDuration: playlistTracks.reduce((sum, track) => sum + track.duration, 0),
};

export const deviceInfoContent = {
  deviceName: 'iPPod',
  storageInfo: '127GB',
};

export const colorPresetsContent: IPPodColorPreset[] = [
  {
    id: 'space-gray',
    name: 'Grafite',
    bodyColor: '#4d5259',
    backplateColor: '#4d5259',
    wheelColor: '#1b1d21',
    centerButtonColor: '#50555c',
    swatchHex: '#4d5259',
    anodized: { light: '#b9bdc4', mid: '#959aa3', shade: '#767b84' },
  },
  {
    id: 'silver-classic',
    name: 'Prata',
    bodyColor: '#cfd5df',
    backplateColor: '#cfd5df',
    wheelColor: '#ffffff',
    centerButtonColor: '#cfd5df',
    swatchHex: '#cfd5df',
    anodized: { light: '#f3f4f6', mid: '#dde0e5', shade: '#bcc1c9' },
  },
  {
    id: 'midnight-blue',
    name: 'Azul',
    bodyColor: '#1f3a60',
    backplateColor: '#1f3a60',
    wheelColor: '#111c2d',
    centerButtonColor: '#2d5082',
    swatchHex: '#1f3a60',
    anodized: { light: '#a9c3e8', mid: '#7499cc', shade: '#55789f' },
  },
  {
    id: 'y2k-lime',
    name: 'Verde',
    bodyColor: '#4d7c0f',
    backplateColor: '#4d7c0f',
    wheelColor: '#1a2e05',
    centerButtonColor: '#65a30d',
    swatchHex: '#65a30d',
    anodized: { light: '#c6e59a', mid: '#9ccb5c', shade: '#77a33e' },
  },
  {
    id: 'cyber-pink',
    name: 'Rosa',
    bodyColor: '#9d174d',
    backplateColor: '#9d174d',
    wheelColor: '#2e0716',
    centerButtonColor: '#be185d',
    swatchHex: '#be185d',
    anodized: { light: '#f6b8d3', mid: '#e584ad', shade: '#c4628c' },
  },
  {
    id: 'crimson-red',
    name: 'Vermelho',
    bodyColor: '#991b1b',
    backplateColor: '#991b1b',
    wheelColor: '#1f0808',
    centerButtonColor: '#b91c1c',
    swatchHex: '#b91c1c',
    anodized: { light: '#f4b3ae', mid: '#e17f78', shade: '#bf5e58' },
  },
];

export const mainMenuContent: MainMenuItem[] = [
  {
    id: 'about',
    label: 'Sobre Mim',
    previewTitle: 'Pedro Paulo',
    previewSubtitle: 'Desenvolvedor front-end e designer de UI/UX em Sergipe',
    y2kGradient:
      'linear-gradient(135deg, #00f0ff 0%, #0066ff 50%, #0a1128 100%)',
  },
  {
    id: 'skills',
    label: 'O Que Eu Faço',
    previewTitle: 'O que eu faço',
    previewSubtitle: 'Design de interface, front-end, back-end e animação',
    y2kGradient:
      'linear-gradient(135deg, #39ff14 0%, #00b4d8 52%, #1e1b4b 100%)',
  },
  {
    id: 'projects',
    label: 'Meus Projetos',
    previewTitle: 'Discografia',
    previewSubtitle: 'Três álbuns: projetos autorais, da faculdade e do trabalho',
    y2kGradient:
      'linear-gradient(135deg, #ff007f 0%, #7928ca 50%, #0f172a 100%)',
  },
  {
    id: 'playlist',
    label: 'Minha Playlist',
    previewTitle: 'criatividade',
    previewSubtitle: 'Pluga o fone e ouve o que anda tocando por aqui',
    y2kGradient:
      'linear-gradient(135deg, #1ed760 0%, #00b4d8 55%, #0b1a12 100%)',
  },
  {
    id: 'contact',
    label: 'Contato',
    previewTitle: 'Contato',
    previewSubtitle: 'E-mail, GitHub e LinkedIn para projetos, freelas e ideias',
    y2kGradient:
      'linear-gradient(135deg, #00f5d4 0%, #7b2cbf 55%, #090d16 100%)',
  },
];
