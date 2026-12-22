import type { ScreenId } from '../types';
import { mainMenuContent } from './deviceContent';

export interface MobileMenuItem {
  id: string;
  label: string;
  previewTitle: string;
  previewSubtitle: string;
  imageSrc?: string;
  screen?: ScreenId;
  href?: string;
}

export const mobileMenuContent: MobileMenuItem[] = [
  ...mainMenuContent.map((item) => ({ ...item, screen: item.id })),
  {
    id: 'colors',
    label: 'Cor do iPod',
    previewTitle: 'Cor do iPod',
    previewSubtitle: 'Escolha entre seis cores de alumínio',
    screen: 'colors',
  },
  {
    id: 'quick',
    label: 'Versão Rápida',
    previewTitle: 'Versão Rápida',
    previewSubtitle: 'O portfólio inteiro em uma página',
    href: '/rapido',
  },
];
