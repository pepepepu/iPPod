import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import {
  BsArrowUpRight,
  BsCheck2,
  BsChevronLeft,
  BsChevronRight,
  BsFiles,
  BsFillPlayFill,
  BsPauseFill,
} from 'react-icons/bs';
import {
  SPOTIFY_PLAYLIST_URL,
  getAlbumIndexForProject,
  getAlbumProjects,
  getHighlightRows,
  getProjectDetailActions,
  highlightLabels,
  homeContent,
  spotifyPlaylistContent,
  type IPPodColorPreset,
  type ScreenId,
} from '../../content/homeContent';
import { mobileMenuContent } from '../../content/sections/mobileMenuContent';
import { tapFeedback } from '../../utils/haptics';
import { JewelCase } from '../AlbumCover';
import type { PowerStatus } from '../ScreenArea';
import * as Lcd from '../ScreenArea/styles';
import { ProjectsScreen } from '../ScreenContent/04-projects';
import * as S from './styles';

export interface MobileScreenProps {
  scrollRef: RefObject<HTMLDivElement | null>;
  powerStatus: PowerStatus;
  currentScreen: ScreenId;
  selectedIndex: number;
  activeProjectIndex: number;
  activeColorId: string;
  statusFeedback: string | null;
  onTurnOn: () => void;
  onSelectColor: (preset: IPPodColorPreset) => void;
  onOpenColors: () => void;
  onMenuBack: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSelect: () => void;
  onSelectIndex: (index: number) => void;
  onNavigateScreen: (screen: ScreenId, index?: number) => void;
  onOpenProjectDetail: (projectIdx: number) => void;
  onExecuteProjectAction: (actionIdx: number) => void;
}

const COVER_FLOW_CAPTION_HEIGHT = 92;
const COVER_FLOW_STAGE_RATIO = 1.34;
const SWIPE_STEP = 52;

function formatDuration(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function getScreenTitle(screen: ScreenId, activeProjectIndex: number) {
  switch (screen) {
    case 'home':
      return homeContent.deviceName;
    case 'about':
      return 'Sobre Mim';
    case 'skills':
      return homeContent.whatIDo.title;
    case 'projects':
      return 'Meus Projetos';
    case 'album':
      return homeContent.albums[getAlbumIndexForProject(activeProjectIndex)]
        .title;
    case 'project-detail':
      return homeContent.projects[activeProjectIndex]?.title ?? 'Projeto';
    case 'playlist':
      return 'Minha Playlist';
    case 'contact':
      return homeContent.contact.title;
    case 'colors':
      return 'Cor do iPod';
  }
}

interface PaneProps {
  scrollRef: RefObject<HTMLDivElement | null>;
  head?: ReactNode;
  children: ReactNode;
}

function Pane({ scrollRef, head, children }: PaneProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  return (
    <S.Pane>
      {head && <S.PaneHead $raised={isScrolled}>{head}</S.PaneHead>}
      <S.PaneBody
        ref={scrollRef}
        onScroll={(event) => setIsScrolled(event.currentTarget.scrollTop > 0)}
      >
        {children}
      </S.PaneBody>
    </S.Pane>
  );
}

function HomePanel({
  scrollRef,
  selectedIndex,
  onNavigateScreen,
  onOpenColors,
}: Pick<
  MobileScreenProps,
  'scrollRef' | 'selectedIndex' | 'onNavigateScreen' | 'onOpenColors'
>) {
  const active = mobileMenuContent[selectedIndex] ?? mobileMenuContent[0];

  return (
    <S.HomeLayout>
      <S.HomeList ref={scrollRef}>
        <ul>
          {mobileMenuContent.map((item, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <S.HomeItem key={item.id} $separated={Boolean(item.href)}>
                {item.href ? (
                  <S.MenuRow
                    as="a"
                    href={item.href}
                    $active={isActive}
                    data-active={isActive}
                  >
                    <span>{item.label}</span>
                    <BsArrowUpRight size={13} aria-hidden="true" />
                  </S.MenuRow>
                ) : (
                  <S.MenuRow
                    type="button"
                    $active={isActive}
                    data-active={isActive}
                    onClick={() => {
                      if (item.screen === 'colors') onOpenColors();
                      else if (item.screen) onNavigateScreen(item.screen, 0);
                    }}
                  >
                    <span>{item.label}</span>
                    <BsChevronRight size={14} aria-hidden="true" />
                  </S.MenuRow>
                )}
              </S.HomeItem>
            );
          })}
        </ul>
      </S.HomeList>
      <S.HomePreview>
        <S.PreviewCover
          coverId={active.id}
          imageUrl={active.imageSrc}
          title={active.label}
          size={76}
        />
        <div>
          <h2>{active.previewTitle}</h2>
          <p>{active.previewSubtitle}</p>
        </div>
      </S.HomePreview>
    </S.HomeLayout>
  );
}

function AboutPanel({ scrollRef }: Pick<MobileScreenProps, 'scrollRef'>) {
  const { title, subtitle, tracks } = homeContent.about;

  return (
    <Pane
      scrollRef={scrollRef}
      head={
        <>
          <JewelCase
            coverId="about"
            title={title}
            size={60}
            reflection={false}
          />
          <div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
        </>
      }
    >
      <S.Article>
        {tracks.map((track) => (
          <S.Entry key={track.id}>
            <h2>{track.label}</h2>
            <S.EntryMeta>{track.meta}</S.EntryMeta>
            <S.EntryText>{track.content}</S.EntryText>
          </S.Entry>
        ))}
      </S.Article>
    </Pane>
  );
}

function SkillsPanel({ scrollRef }: Pick<MobileScreenProps, 'scrollRef'>) {
  return (
    <Pane scrollRef={scrollRef}>
      {homeContent.whatIDo.topics.map((topic) => (
        <section key={topic.id}>
          <S.GroupBar>{topic.label}</S.GroupBar>
          <S.GroupBody>
            <JewelCase
              coverId={topic.id}
              imageUrl={topic.imageSrc}
              title={topic.label}
              size={52}
              reflection={false}
            />
            <h3>{topic.subtitle}</h3>
            <S.EntryText>{topic.description}</S.EntryText>
            <S.EntryMeta>{topic.tools}</S.EntryMeta>
          </S.GroupBody>
        </section>
      ))}
    </Pane>
  );
}

function ColorsPanel({
  scrollRef,
  selectedIndex,
  activeColorId,
  onSelectIndex,
  onSelectColor,
}: Pick<
  MobileScreenProps,
  | 'scrollRef'
  | 'selectedIndex'
  | 'activeColorId'
  | 'onSelectIndex'
  | 'onSelectColor'
>) {
  return (
    <Pane scrollRef={scrollRef}>
      <ul role="radiogroup" aria-label="Cor do iPod">
        {homeContent.colorPresets.map((preset, idx) => {
          const isChosen = preset.id === activeColorId;
          const isActive = idx === selectedIndex;
          return (
            <li key={preset.id} role="presentation">
              <S.MenuRow
                type="button"
                role="radio"
                aria-checked={isChosen}
                $active={isActive}
                data-active={isActive}
                onClick={() => {
                  tapFeedback();
                  onSelectIndex(idx);
                  onSelectColor(preset);
                }}
              >
                <S.ColorDot $hex={preset.swatchHex} aria-hidden="true" />
                <S.ColorName>{preset.name}</S.ColorName>
                {isChosen && <BsCheck2 size={20} aria-hidden="true" />}
              </S.MenuRow>
            </li>
          );
        })}
      </ul>
    </Pane>
  );
}

function CoverFlowPanel({
  selectedIndex,
  onNext,
  onPrev,
  onSelect,
  onSelectIndex,
}: Pick<
  MobileScreenProps,
  'selectedIndex' | 'onNext' | 'onPrev' | 'onSelect' | 'onSelectIndex'
>) {
  const panelRef = useRef<HTMLDivElement>(null);
  const swipeStartRef = useRef<number | null>(null);
  const hasSwipedRef = useRef(false);
  const [coverSize, setCoverSize] = useState(150);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const byHeight =
        (height - COVER_FLOW_CAPTION_HEIGHT) / COVER_FLOW_STAGE_RATIO;
      setCoverSize(
        Math.round(Math.max(88, Math.min(byHeight, width * 0.56, 230)))
      );
    });
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  const handlePointerDown = (event: ReactPointerEvent) => {
    swipeStartRef.current = event.clientX;
    hasSwipedRef.current = false;
  };

  const handlePointerMove = (event: ReactPointerEvent) => {
    if (swipeStartRef.current === null) return;
    const distance = event.clientX - swipeStartRef.current;
    if (Math.abs(distance) < SWIPE_STEP) return;
    swipeStartRef.current = event.clientX;
    hasSwipedRef.current = true;
    if (distance < 0) onNext();
    else onPrev();
  };

  const handleRelease = () => {
    swipeStartRef.current = null;
  };

  const handleClickCapture = (event: ReactMouseEvent) => {
    if (!hasSwipedRef.current) return;
    hasSwipedRef.current = false;
    event.stopPropagation();
  };

  return (
    <S.CoverFlowPanel
      ref={panelRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handleRelease}
      onPointerCancel={handleRelease}
      onPointerLeave={handleRelease}
      onClickCapture={handleClickCapture}
    >
      <ProjectsScreen
        coverSize={coverSize}
        selectedIndex={selectedIndex}
        onHoverIndex={onSelectIndex}
        onSelect={onSelect}
      />
    </S.CoverFlowPanel>
  );
}

function AlbumPanel({
  scrollRef,
  activeProjectIndex,
  selectedIndex,
  onOpenProjectDetail,
}: Pick<
  MobileScreenProps,
  'scrollRef' | 'activeProjectIndex' | 'selectedIndex' | 'onOpenProjectDetail'
>) {
  const album = homeContent.albums[getAlbumIndexForProject(activeProjectIndex)];

  return (
    <Pane
      scrollRef={scrollRef}
      head={
        <>
          <JewelCase
            coverId={album.id}
            imageUrl={album.imageSrc}
            title={album.title}
            size={60}
            reflection={false}
          />
          <div>
            <h1>{album.title}</h1>
            <p>{album.credits}</p>
          </div>
        </>
      }
    >
      <ul>
        {getAlbumProjects(album).map((track, idx) => (
          <li key={track.id}>
            <S.MediaRow
              type="button"
              $active={idx === selectedIndex}
              data-active={idx === selectedIndex}
              onClick={() =>
                onOpenProjectDetail(
                  homeContent.projects.findIndex(
                    (project) => project.id === track.id
                  )
                )
              }
            >
              <JewelCase
                coverId={track.id}
                title={track.title}
                size={40}
                reflection={false}
              />
              <S.RowText>
                <strong>{track.title}</strong>
                <small>{track.contextLabel.split(' · ').pop()}</small>
              </S.RowText>
              <BsChevronRight size={14} aria-hidden="true" />
            </S.MediaRow>
          </li>
        ))}
      </ul>
    </Pane>
  );
}

function ProjectPanel({
  scrollRef,
  activeProjectIndex,
  selectedIndex,
  statusFeedback,
  onSelectIndex,
  onExecuteProjectAction,
}: Pick<
  MobileScreenProps,
  | 'scrollRef'
  | 'activeProjectIndex'
  | 'selectedIndex'
  | 'statusFeedback'
  | 'onSelectIndex'
  | 'onExecuteProjectAction'
>) {
  const project =
    homeContent.projects[activeProjectIndex] ?? homeContent.projects[0];
  const highlights = getHighlightRows(project.highlights, highlightLabels);

  return (
    <Pane
      scrollRef={scrollRef}
      head={
        <>
          <JewelCase
            coverId={project.id}
            title={project.title}
            size={72}
            reflection={false}
          />
          <div>
            <h1>{project.title}</h1>
            <p>{project.contextLabel}</p>
          </div>
        </>
      }
    >
      <S.Article>
        <S.EntryText>{project.description}</S.EntryText>
        <S.EntryMeta>{project.tags.join(' · ')}</S.EntryMeta>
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
      </S.Article>
      <S.ActionList>
        {getProjectDetailActions(project).map((action, idx) => {
          const isActive = idx === selectedIndex;
          return (
            <li key={action.label}>
              {action.url ? (
                <S.MenuRow
                  as="a"
                  href={action.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  $active={isActive}
                  data-active={isActive}
                  onClick={() => onSelectIndex(idx)}
                >
                  <span>{action.label}</span>
                  <BsArrowUpRight size={13} aria-hidden="true" />
                </S.MenuRow>
              ) : (
                <S.MenuRow
                  type="button"
                  $active={isActive}
                  data-active={isActive}
                  onClick={() => onExecuteProjectAction(idx)}
                >
                  <span>{action.label}</span>
                  <BsChevronRight size={14} aria-hidden="true" />
                </S.MenuRow>
              )}
            </li>
          );
        })}
      </S.ActionList>
      <S.StatusNote role="status">
        {statusFeedback ? 'Aberto em nova aba.' : ''}
      </S.StatusNote>
    </Pane>
  );
}

function PlaylistPanel({
  scrollRef,
  statusFeedback,
}: Pick<MobileScreenProps, 'scrollRef' | 'statusFeedback'>) {
  const { name, owner, tracks, totalDuration, imageSrc } =
    spotifyPlaylistContent;

  return (
    <Pane
      scrollRef={scrollRef}
      head={
        <>
          <JewelCase
            coverId="playlist"
            imageUrl={imageSrc}
            title={name}
            size={76}
            reflection={false}
          />
          <div>
            <h1>{name}</h1>
            <S.PlaylistMeta>
              {owner} · {tracks.length} músicas ·{' '}
              {Math.round(totalDuration / 60)} min
            </S.PlaylistMeta>
            <S.AquaButton
              href={SPOTIFY_PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir no Spotify
              <BsArrowUpRight size={10} aria-hidden="true" />
            </S.AquaButton>
          </div>
        </>
      }
    >
      {statusFeedback && (
        <S.StatusNote role="status">
          Toque em Abrir no Spotify para continuar.
        </S.StatusNote>
      )}
      <ol>
        {tracks.map((track) => (
          <li key={track.id}>
            <S.TrackRow
              href={track.trackUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <S.TrackNumber>{Number(track.number)}</S.TrackNumber>
              <S.RowText>
                <strong>{track.title}</strong>
                <small>{track.artist}</small>
              </S.RowText>
              <S.TrackTime>{formatDuration(track.duration)}</S.TrackTime>
            </S.TrackRow>
          </li>
        ))}
      </ol>
    </Pane>
  );
}

function ContactPanel({
  scrollRef,
  selectedIndex,
  onSelectIndex,
}: Pick<MobileScreenProps, 'scrollRef' | 'selectedIndex' | 'onSelectIndex'>) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!copiedId) return;
    const timer = window.setTimeout(() => setCopiedId(null), 1600);
    return () => window.clearTimeout(timer);
  }, [copiedId]);

  const handleCopy = async (id: string, value: string) => {
    tapFeedback();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <Pane
      scrollRef={scrollRef}
      head={
        <>
          <JewelCase
            coverId="contact"
            title={homeContent.contact.title}
            size={60}
            reflection={false}
          />
          <div>
            <h1>Pedro Paulo</h1>
            <p>{homeContent.contact.subtitle}</p>
          </div>
        </>
      }
    >
      <ul>
        {homeContent.contact.links.map((contact, idx) => {
          const isActive = idx === selectedIndex;
          const isCopied = copiedId === contact.id;
          return (
            <S.ContactItem
              key={contact.id}
              $active={isActive}
              data-active={isActive}
            >
              <a
                href={contact.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onSelectIndex(idx)}
              >
                <S.RowText>
                  <strong>{contact.label}</strong>
                  <small>{contact.value}</small>
                </S.RowText>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(contact.id, contact.value)}
                aria-label={isCopied ? 'Copiado' : `Copiar ${contact.label}`}
              >
                {isCopied ? <BsCheck2 size={20} /> : <BsFiles size={16} />}
              </button>
            </S.ContactItem>
          );
        })}
      </ul>
      <S.Article>
        <S.EntryText>{homeContent.contact.message}</S.EntryText>
      </S.Article>
    </Pane>
  );
}

function ActivePanel(props: MobileScreenProps) {
  switch (props.currentScreen) {
    case 'home':
      return <HomePanel {...props} />;
    case 'about':
      return <AboutPanel {...props} />;
    case 'skills':
      return <SkillsPanel {...props} />;
    case 'projects':
      return <CoverFlowPanel {...props} />;
    case 'album':
      return <AlbumPanel {...props} />;
    case 'project-detail':
      return <ProjectPanel {...props} />;
    case 'playlist':
      return <PlaylistPanel {...props} />;
    case 'contact':
      return <ContactPanel {...props} />;
    case 'colors':
      return <ColorsPanel {...props} />;
  }
}

export function MobileScreen(props: MobileScreenProps) {
  const {
    scrollRef,
    powerStatus,
    currentScreen,
    selectedIndex,
    activeProjectIndex,
    onTurnOn,
    onMenuBack,
  } = props;

  const previousScreenRef = useRef(currentScreen);

  useEffect(() => {
    const hasChangedScreen = previousScreenRef.current !== currentScreen;
    previousScreenRef.current = currentScreen;
    if (hasChangedScreen && currentScreen === 'project-detail') return;

    scrollRef.current
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({
        block: 'nearest',
        behavior: hasChangedScreen ? 'auto' : 'smooth',
      });
  }, [scrollRef, currentScreen, selectedIndex]);

  if (powerStatus === 'off') {
    return (
      <S.Visor>
        <S.Glass>
          <S.OffGlass type="button" onClick={onTurnOn}>
            <span>
              Pressione{' '}
              <S.PlayGlyph role="img" aria-label="play">
                <BsFillPlayFill />
                <BsPauseFill />
              </S.PlayGlyph>{' '}
              ou toque na tela para ligar
            </span>
          </S.OffGlass>
          <S.OffReflection aria-hidden="true" />
        </S.Glass>
      </S.Visor>
    );
  }

  if (powerStatus === 'booting') {
    return (
      <S.Visor>
        <S.Glass>
          <Lcd.BootScreen role="status" aria-label="Ligando o iPPod">
            <Lcd.BootBacklight>
              <Lcd.BootLogo aria-hidden="true">:P</Lcd.BootLogo>
              <Lcd.BootProgressTrack aria-hidden="true">
                <Lcd.BootProgressFill />
              </Lcd.BootProgressTrack>
            </Lcd.BootBacklight>
          </Lcd.BootScreen>
          <Lcd.GlassOverlay aria-hidden="true" />
        </S.Glass>
      </S.Visor>
    );
  }

  const isHome = currentScreen === 'home';
  const title = getScreenTitle(currentScreen, activeProjectIndex);

  return (
    <S.Visor>
      <S.Glass>
        <S.StatusBar>
          {isHome ? (
            <S.StatusTitle>{title}</S.StatusTitle>
          ) : (
            <S.BackButton
              type="button"
              onClick={onMenuBack}
              aria-label={`Voltar de ${title}`}
            >
              <BsChevronLeft size={15} aria-hidden="true" />
              <S.StatusTitle>{title}</S.StatusTitle>
            </S.BackButton>
          )}
          <Lcd.BatteryIcon role="img" aria-label="Bateria">
            <Lcd.BatteryFill />
          </Lcd.BatteryIcon>
        </S.StatusBar>

        <S.Content key={currentScreen}>
          <ActivePanel {...props} />
        </S.Content>

        <Lcd.BootVeil aria-hidden="true" />
        <Lcd.GlassOverlay aria-hidden="true" />
      </S.Glass>
    </S.Visor>
  );
}
