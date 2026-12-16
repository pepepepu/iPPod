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
    name: 'Cinza Espacial',
    bodyColor: '#4d5259',
    backplateColor: '#4d5259',
    wheelColor: '#1b1d21',
    centerButtonColor: '#50555c',
    swatchHex: '#4d5259',
    finishCode: 'GRAPHITE',
  },
  {
    id: 'silver-classic',
    name: 'Prata Clássico',
    bodyColor: '#cfd5df',
    backplateColor: '#cfd5df',
    wheelColor: '#ffffff',
    centerButtonColor: '#cfd5df',
    swatchHex: '#cfd5df',
    finishCode: 'SILVER',
  },
  {
    id: 'midnight-blue',
    name: 'Azul Metálico',
    bodyColor: '#1f3a60',
    backplateColor: '#1f3a60',
    wheelColor: '#111c2d',
    centerButtonColor: '#2d5082',
    swatchHex: '#1f3a60',
    finishCode: 'COBALT',
  },
  {
    id: 'y2k-lime',
    name: 'Verde Y2K',
    bodyColor: '#4d7c0f',
    backplateColor: '#4d7c0f',
    wheelColor: '#1a2e05',
    centerButtonColor: '#65a30d',
    swatchHex: '#65a30d',
    finishCode: 'LIME',
  },
  {
    id: 'cyber-pink',
    name: 'Rosa Cyber',
    bodyColor: '#9d174d',
    backplateColor: '#9d174d',
    wheelColor: '#2e0716',
    centerButtonColor: '#be185d',
    swatchHex: '#be185d',
    finishCode: 'ROSE',
  },
  {
    id: 'crimson-red',
    name: 'Vermelho Special',
    bodyColor: '#991b1b',
    backplateColor: '#991b1b',
    wheelColor: '#1f0808',
    centerButtonColor: '#b91c1c',
    swatchHex: '#b91c1c',
    finishCode: 'RED',
  },
];

export const mainMenuContent: MainMenuItem[] = [
  {
    id: 'about',
    label: 'Sobre Mim',
    previewTitle: 'Pedro Paulo // Pepe',
    previewSubtitle: 'Firmware de Engenharia Front-End & Direção de UI/UX',
    y2kGradient:
      'linear-gradient(135deg, #00f0ff 0%, #0066ff 50%, #0a1128 100%)',
    badge: 'SYS • BIO',
  },
  {
    id: 'skills',
    label: 'O Que Eu Faço',
    previewTitle: 'Audio & Code Equalizer',
    previewSubtitle: 'UI/UX • Front-End • Back-End • Motion Design',
    y2kGradient:
      'linear-gradient(135deg, #39ff14 0%, #00b4d8 52%, #1e1b4b 100%)',
    badge: '4 CANAIS',
  },
  {
    id: 'projects',
    label: 'Meus Projetos',
    previewTitle: 'Discografia',
    previewSubtitle: 'Faixas autorais & sistemas de alta rotação em campo',
    y2kGradient:
      'linear-gradient(135deg, #ff007f 0%, #7928ca 50%, #0f172a 100%)',
    badge: '3 ÁLBUNS',
  },
  {
    id: 'playlist',
    label: 'Minha Playlist',
    previewTitle: 'Spotify // Minha Playlist',
    previewSubtitle: 'Pluga o fone e ouve o que anda tocando por aqui',
    y2kGradient:
      'linear-gradient(135deg, #1ed760 0%, #00b4d8 55%, #0b1a12 100%)',
    badge: 'P2 • 3.5MM',
  },
  {
    id: 'contact',
    label: 'Contato',
    previewTitle: '30-Pin Sync Dock',
    previewSubtitle: 'Conecte o cabo para projetos, freelas e ideias',
    y2kGradient:
      'linear-gradient(135deg, #00f5d4 0%, #7b2cbf 55%, #090d16 100%)',
    badge: 'USB 2.0',
  },
];