import { useEffect, useState, type RefObject } from 'react';
import { BsBoxArrowUpRight, BsFiles, BsLink45Deg } from 'react-icons/bs';
import { homeContent } from '../../content/homeContent';
import { JewelCase } from '../AlbumCover';
import * as S from './styles';

export interface ContactScreenProps {
  selectedIndex: number;
  statusFeedback: string | null;
  listContainerRef: RefObject<HTMLUListElement | null>;
  onHoverIndex: (index: number) => void;
}

const openContact = (url: string) => {
  window.open(url, '_blank', 'noopener,noreferrer');
};

export function ContactScreen({
  selectedIndex,
  statusFeedback,
  listContainerRef,
  onHoverIndex,
}: ContactScreenProps) {
  const activeContact =
    homeContent.contact.links[selectedIndex] || homeContent.contact.links[0];
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!copiedId) return;
    const timer = window.setTimeout(() => setCopiedId(null), 1600);
    return () => window.clearTimeout(timer);
  }, [copiedId]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeContact.value);
      setCopiedId(activeContact.id);
    } catch {
      setCopiedId(null);
    }
  };

  const status =
    copiedId === activeContact.id
      ? 'Copiado.'
      : statusFeedback
        ? 'Abrindo em nova aba…'
        : 'Pronto para sincronizar.';

  return (
    <S.SplitBody>
      <S.LeftPane>
        <S.MenuList ref={listContainerRef}>
          {homeContent.contact.links.map((cnt, idx) => (
            <S.MenuItemRow
              key={cnt.id}
              $active={idx === selectedIndex}
              onMouseEnter={() => onHoverIndex(idx)}
              onClick={() => {
                onHoverIndex(idx);
                openContact(cnt.url);
              }}
            >
              <span className="truncate">{cnt.label}</span>
              <BsLink45Deg size={16} />
            </S.MenuItemRow>
          ))}
        </S.MenuList>
      </S.LeftPane>

      <S.RightPane>
        <S.InfoSheet>
          <S.InfoHead>
            <JewelCase
              coverId={activeContact.id}
              title={activeContact.label}
              size={78}
              mobileSize={56}
            />
            <S.InfoTitleBlock>
              <h2>Pedro Paulo</h2>
              <p>{homeContent.contact.subtitle}</p>
            </S.InfoTitleBlock>
          </S.InfoHead>

          <S.InfoList>
            <S.InfoRow>
              <dt>{activeContact.label}</dt>
              <dd>{activeContact.value}</dd>
            </S.InfoRow>
            <S.InfoRow>
              <dt>Protocolo</dt>
              <dd>{activeContact.protocol}</dd>
            </S.InfoRow>
          </S.InfoList>

          <S.ActionBar>
            <S.AquaButton
              type="button"
              $primary
              onClick={() => openContact(activeContact.url)}
            >
              <BsBoxArrowUpRight size={9} />
              Abrir
            </S.AquaButton>
            <S.AquaButton type="button" onClick={handleCopy}>
              <BsFiles size={9} />
              Copiar
            </S.AquaButton>
            <S.ActionStatus role="status">{status}</S.ActionStatus>
          </S.ActionBar>

          <S.InfoBody>{homeContent.contact.message}</S.InfoBody>
        </S.InfoSheet>
      </S.RightPane>
    </S.SplitBody>
  );
}
