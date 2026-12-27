import { BsChevronRight, BsLink45Deg } from 'react-icons/bs';
import {
  getHighlightRows,
  getProjectDetailActions,
  highlightLabels,
  homeContent,
} from '../../content/homeContent';
import { JewelCase } from '../AlbumCover';
import * as S from './styles';

export interface ProjectDetailScreenProps {
  activeProjectIndex: number;
  selectedIndex: number;
  statusFeedback: string | null;
  onHoverIndex: (index: number) => void;
  onExecuteProjectAction: (actionIdx: number) => void;
}

export function ProjectDetailScreen({
  activeProjectIndex,
  selectedIndex,
  statusFeedback,
  onHoverIndex,
  onExecuteProjectAction,
}: ProjectDetailScreenProps) {
  const proj =
    homeContent.projects[activeProjectIndex] || homeContent.projects[0];
  const actions = getProjectDetailActions(proj);
  const highlights = getHighlightRows(proj.highlights, highlightLabels);

  return (
    <S.FullScreenBody>
      <S.DetailHeader>
        <JewelCase
          coverId={proj.id}
          title={proj.title}
          size={64}
          reflection={false}
        />
        <S.InfoTitleBlock>
          <h2>{proj.title}</h2>
          <p>
            {proj.trackNumber} · {proj.contextLabel}
            {statusFeedback ? ` · ${statusFeedback.toLowerCase()}` : ''}
          </p>
        </S.InfoTitleBlock>
      </S.DetailHeader>

      <S.InfoRule />
      <S.InfoMetaLine>{proj.tags.join(' · ')}</S.InfoMetaLine>
      <S.InfoRule />
      <S.InfoBody>{proj.description}</S.InfoBody>

      {highlights.length > 0 && (
        <S.HighlightList>
          {highlights.map((item) => (
            <div key={item.key}>
              <dt>{item.label}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </S.HighlightList>
      )}

      <S.ActionButtonsList>
        {actions.map((act, idx) => (
          <S.MenuItemRow
            key={act.label}
            $active={idx === selectedIndex}
            onMouseEnter={() => onHoverIndex(idx)}
            onClick={() => {
              onHoverIndex(idx);
              onExecuteProjectAction(idx);
            }}
          >
            <span className="truncate">{act.label}</span>
            {act.type === 'back' ? (
              <BsChevronRight size={13} />
            ) : (
              <BsLink45Deg size={16} />
            )}
          </S.MenuItemRow>
        ))}
      </S.ActionButtonsList>
    </S.FullScreenBody>
  );
}
