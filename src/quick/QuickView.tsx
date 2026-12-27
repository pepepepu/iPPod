import {
  Fragment,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { contactContent } from '../content/sections/contactContent';
import {
  quickContent,
  type QuickLocale,
} from '../content/sections/quickContent';
import { getHighlightRows } from '../content/sections/projectsContent';
import type { ProjectItem } from '../content/types';
import { useCopyText } from './useCopyText';
import * as S from './styles';

const LocaleContext = createContext<QuickLocale>(quickContent);

interface NumberedTrack {
  project: ProjectItem;
  number: string;
  anchor: string;
  sectionLabel: string;
}

const formatNumber = (value: number) => String(value).padStart(2, '0');

function buildSections(locale: QuickLocale) {
  return locale.sections.map((section, index) => {
    const offset = locale.sections
      .slice(0, index)
      .reduce((total, item) => total + item.projectIds.length, 0);
    const tracks: NumberedTrack[] = section.projectIds
      .map((id) => locale.projects.find((project) => project.id === id))
      .filter((project): project is ProjectItem => Boolean(project))
      .map((project, position) => {
        const number = formatNumber(offset + position + 1);
        return {
          project,
          number,
          anchor: `track-${number}`,
          sectionLabel: section.heading,
        };
      });
    return {
      ...section,
      index: formatNumber(index + 1),
      tracks,
      firstPage: formatNumber(3 + index * 2),
      secondPage: formatNumber(4 + index * 2),
    };
  });
}

const emailLink = contactContent.links.find((link) => link.id === 'cnt-email');
const githubLink = contactContent.links.find(
  (link) => link.id === 'cnt-github',
);
const linkedinLink = contactContent.links.find(
  (link) => link.id === 'cnt-linkedin',
);
const emailAddress = emailLink?.value ?? '';
const year = new Date().getFullYear();

const BARS = [
  2, 1, 1, 3, 1, 2, 2, 1, 1, 1, 3, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 1, 2, 2, 1,
  1, 3, 1, 2, 1, 1, 2, 1, 3, 1, 1, 2, 1, 2,
];

const barcodeRects = BARS.reduce<{ x: number; rects: ReactNode[] }>(
  (acc, width, index) => {
    if (index % 2 === 0) {
      acc.rects.push(
        <rect
          key={index}
          x={acc.x}
          y={0}
          width={width}
          height={index % 10 === 0 ? 40 : 36}
        />,
      );
    }
    acc.x += width;
    return acc;
  },
  { x: 0, rects: [] },
);

function getLiveLabel(project: ProjectItem, ui: QuickLocale['ui']) {
  if (project.liveUrl?.startsWith('https://apps.apple.com/')) {
    return ui.appStore;
  }
  return project.liveLabel ?? ui.openProject;
}

function NewTabHint() {
  const { ui } = useContext(LocaleContext);
  return <S.VisuallyHidden> {ui.newTab}</S.VisuallyHidden>;
}

function ExternalAnchor({
  href,
  children,
  variant = 'inline',
}: {
  href: string;
  children: ReactNode;
  variant?: 'inline' | 'bar';
}) {
  const isMail = href.startsWith('mailto:');
  const Component = variant === 'bar' ? S.BarLink : S.InlineLink;
  return (
    <Component
      href={href}
      {...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {children}
      {!isMail && <NewTabHint />}
    </Component>
  );
}

function CopyEmailButton({ compact = false }: { compact?: boolean }) {
  const { ui } = useContext(LocaleContext);
  const { status, copy } = useCopyText(emailAddress);
  const label =
    status === 'copied'
      ? ui.emailCopied
      : status === 'error'
        ? ui.copyFailed
        : ui.copyEmail;

  return (
    <S.ActionButton
      type="button"
      onClick={copy}
      $compact={compact}
      $done={status === 'copied'}
      aria-live="polite"
    >
      {label}
    </S.ActionButton>
  );
}

function PageFoot({ page, children }: { page: string; children?: ReactNode }) {
  const { ui } = useContext(LocaleContext);
  return (
    <S.PageFoot>
      <span>{children}</span>
      <S.Folio>
        {ui.page} {page}
      </S.Folio>
    </S.PageFoot>
  );
}

export function QuickView({ locale }: { locale: QuickLocale }) {
  const { ui, anchors, alternate } = locale;
  const sections = useMemo(() => buildSections(locale), [locale]);
  const allTracks = sections.flatMap((section) => section.tracks);
  const navItems = [
    { href: `#${anchors.about}`, label: ui.about },
    ...sections.map((section) => ({
      href: `#${section.anchor}`,
      label: section.navLabel,
    })),
    { href: `#${anchors.tracks}`, label: ui.tracksAndContact },
  ];
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  const highlightTrack = (anchor: string) => {
    setHighlighted(anchor);
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(
      () => setHighlighted(null),
      1800,
    );
  };

  useEffect(() => {
    const syncFromHash = () => {
      const anchor = window.location.hash.replace('#', '');
      if (anchor.startsWith('track-')) highlightTrack(anchor);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const handleTrayClick = (anchor: string) => {
    const target = document.getElementById(anchor);
    if (!target) return false;
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    target.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.replaceState(null, '', `#${anchor}`);
    highlightTrack(anchor);
    return true;
  };

  return (
    <LocaleContext value={locale}>
      <S.Desk>
        <S.SkipLink href={`#${anchors.booklet}`}>{ui.skipLink}</S.SkipLink>

        <S.TopBar>
          <S.TopBarInner>
            <S.BackButton href="/">
              <span aria-hidden="true">←</span>
              <span>
                <S.BackPrefix>{ui.backPrefix} </S.BackPrefix>
                {ui.backTarget}
              </span>
            </S.BackButton>

            <S.SectionNav aria-label={ui.sectionsNav}>
              {navItems.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </S.SectionNav>

            <S.QuickLinks aria-label={ui.contactNav}>
              <S.BarLink
                href={alternate.path}
                hrefLang={alternate.lang}
                lang={alternate.lang}
                aria-label={alternate.label}
              >
                {alternate.shortLabel}
              </S.BarLink>
              {githubLink && (
                <ExternalAnchor href={githubLink.url} variant="bar">
                  GitHub <span aria-hidden="true">↗</span>
                </ExternalAnchor>
              )}
              {linkedinLink && (
                <ExternalAnchor href={linkedinLink.url} variant="bar">
                  LinkedIn <span aria-hidden="true">↗</span>
                </ExternalAnchor>
              )}
              {emailLink && (
                <ExternalAnchor href={emailLink.url} variant="bar">
                  {ui.email}
                </ExternalAnchor>
              )}
            </S.QuickLinks>
          </S.TopBarInner>
        </S.TopBar>

        <S.Booklet id={anchors.booklet} tabIndex={-1}>
          <S.Spread id={anchors.about} aria-labelledby="capa-nome">
            <S.Page $side="left">
              <S.CoverTop>
                <S.Mono>CAT. {locale.catalog}</S.Mono>
                <S.CoverMark aria-hidden="true">:P</S.CoverMark>
              </S.CoverTop>

              <S.CoverMain>
                <S.CoverName id="capa-nome">{locale.name}</S.CoverName>
                <S.CoverRole>{locale.role}</S.CoverRole>
                <S.CoverRule aria-hidden="true" />
                <S.CoverStatement>
                  {locale.about[0]?.content}
                </S.CoverStatement>
              </S.CoverMain>

              <S.CoverFoot>
                <S.CoverFootGrid>
                  <div>
                    <S.Label>{ui.location}</S.Label>
                    <span>{locale.location}</span>
                  </div>
                  <div>
                    <S.Label>{ui.year}</S.Label>
                    <S.Mono>{year}</S.Mono>
                  </div>
                  <div>
                    <S.Label>{ui.edition}</S.Label>
                    <S.Mono>{locale.edition}</S.Mono>
                  </div>
                </S.CoverFootGrid>
                <PageFoot page="01" />
              </S.CoverFoot>
            </S.Page>

            <S.Page $side="right">
              <S.PageKicker>{ui.authorNote}</S.PageKicker>
              <S.NoteList>
                {locale.about.slice(1).map((track) => (
                  <S.NoteRow key={track.id}>
                    <S.Label as="dt">{track.label}</S.Label>
                    <dd>
                      <p>{track.content}</p>
                      <S.Meta>{track.meta}</S.Meta>
                    </dd>
                  </S.NoteRow>
                ))}
              </S.NoteList>

              <S.BlockTitle>{ui.stack}</S.BlockTitle>
              <S.CreditsList>
                {locale.skills.map((topic) => (
                  <S.CreditRow key={topic.id}>
                    <dt>{topic.label}</dt>
                    <dd>
                      {topic.tools.split(' · ').map((tool, index, list) => (
                        <Fragment key={tool}>
                          <span>{tool}</span>
                          {index < list.length - 1 ? '\u00a0· ' : ''}
                        </Fragment>
                      ))}
                    </dd>
                  </S.CreditRow>
                ))}
              </S.CreditsList>

              <S.BlockTitle>{ui.directContact}</S.BlockTitle>
              <S.ContactBlock>
                <S.EmailLine>
                  {emailLink && (
                    <S.EmailText href={emailLink.url}>{emailAddress}</S.EmailText>
                  )}
                  <CopyEmailButton compact />
                </S.EmailLine>
                <S.InlineLinks>
                  {githubLink && (
                    <ExternalAnchor href={githubLink.url}>
                      {githubLink.value} <span aria-hidden="true">↗</span>
                    </ExternalAnchor>
                  )}
                  {linkedinLink && (
                    <ExternalAnchor href={linkedinLink.url}>
                      {linkedinLink.value} <span aria-hidden="true">↗</span>
                    </ExternalAnchor>
                  )}
                </S.InlineLinks>
                <S.Meta>{locale.availability}</S.Meta>
              </S.ContactBlock>

              <PageFoot page="02" />
            </S.Page>
          </S.Spread>

          {sections.map((section) => {
            const { anchor, heading } = section;
            const firstTrack = section.tracks[0]?.number ?? '00';
            const lastTrack =
              section.tracks[section.tracks.length - 1]?.number ?? '00';

            return (
              <S.Spread
                key={section.id}
                id={anchor}
                aria-labelledby={`${anchor}-titulo`}
              >
                <S.Page $side="left">
                  <S.SectionOpening>
                    <S.SectionIndex aria-hidden="true">
                      {section.index}
                    </S.SectionIndex>
                    <S.SectionTitle id={`${anchor}-titulo`}>
                      {heading}
                    </S.SectionTitle>
                    <S.SectionLede>
                      {section.lede}
                    </S.SectionLede>
                  </S.SectionOpening>

                  <S.SpecTable>
                    <div>
                      <dt>{ui.tracks}</dt>
                      <dd>
                        {firstTrack} — {lastTrack}
                      </dd>
                    </div>
                    <div>
                      <dt>{ui.projects}</dt>
                      <dd>{formatNumber(section.tracks.length)}</dd>
                    </div>
                    <div>
                      <dt>{ui.session}</dt>
                      <dd>{section.session}</dd>
                    </div>
                    <div>
                      <dt>{ui.focus}</dt>
                      <dd>{section.focus}</dd>
                    </div>
                  </S.SpecTable>

                  <PageFoot page={section.firstPage}>
                    {section.artist}
                  </PageFoot>
                </S.Page>

                <S.Page $side="right">
                  <S.PageKicker>Liner notes</S.PageKicker>
                  <S.TrackList>
                    {section.tracks.map(
                      ({ project, number, anchor: trackAnchor }) => {
                        const [partner, kind] = project.contextLabel
                          .split(' · ')
                          .map((part) => part.trim());
                        const highlights = getHighlightRows(
                          project.highlights,
                          ui,
                        );
                        const liveUrl =
                          project.liveUrl && project.liveUrl !== '#'
                            ? project.liveUrl
                            : null;

                        return (
                          <S.Track
                            key={project.id}
                            id={trackAnchor}
                            $highlighted={highlighted === trackAnchor}
                          >
                            <S.TrackHead>
                              <S.TrackNumber>{number}</S.TrackNumber>
                              <S.TrackTitle>{project.title}</S.TrackTitle>
                              <S.TrackPartner>{partner}</S.TrackPartner>
                            </S.TrackHead>
                            <S.TrackBody>
                              {kind && <S.TrackKind>{kind}</S.TrackKind>}
                              <S.TrackText>{project.description}</S.TrackText>
                              {highlights.length > 0 && (
                                <S.TrackHighlights>
                                  {highlights.map((item) => (
                                    <div key={item.key}>
                                      <dt>{item.label}</dt>
                                      <dd>{item.text}</dd>
                                    </div>
                                  ))}
                                </S.TrackHighlights>
                              )}
                              <S.TrackStack>
                                {project.tags.join(' · ')}
                              </S.TrackStack>
                              {(liveUrl ||
                                project.caseStudyUrl ||
                                project.repoUrl ||
                                project.apiRepoUrl) && (
                                <S.TrackActions>
                                  {liveUrl && (
                                    <S.ActionLink
                                      href={liveUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      {getLiveLabel(project, ui)}
                                      <span aria-hidden="true">↗</span>
                                      <S.VisuallyHidden>
                                        : {project.title}
                                      </S.VisuallyHidden>
                                      <NewTabHint />
                                    </S.ActionLink>
                                  )}
                                  {project.caseStudyUrl && (
                                    <S.ActionLink
                                      href={project.caseStudyUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      {ui.caseStudy}
                                      <span aria-hidden="true">↗</span>
                                      <S.VisuallyHidden>
                                        : {project.title}
                                      </S.VisuallyHidden>
                                      <NewTabHint />
                                    </S.ActionLink>
                                  )}
                                  {project.repoUrl && (
                                    <S.ActionLink
                                      href={project.repoUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      {ui.code}
                                      <span aria-hidden="true">↗</span>
                                      <S.VisuallyHidden>
                                        : {project.title}
                                      </S.VisuallyHidden>
                                      <NewTabHint />
                                    </S.ActionLink>
                                  )}
                                  {project.apiRepoUrl && (
                                    <S.ActionLink
                                      href={project.apiRepoUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      {ui.apiCode}
                                      <span aria-hidden="true">↗</span>
                                      <S.VisuallyHidden>
                                        : {project.title}
                                      </S.VisuallyHidden>
                                      <NewTabHint />
                                    </S.ActionLink>
                                  )}
                                </S.TrackActions>
                              )}
                            </S.TrackBody>
                          </S.Track>
                        );
                      },
                    )}
                  </S.TrackList>
                  <PageFoot page={section.secondPage}>
                    {section.credits}
                  </PageFoot>
                </S.Page>
              </S.Spread>
            );
          })}

          <S.TrayCard id={anchors.tracks} aria-labelledby="faixas-titulo">
            <S.Spine $side="left" aria-hidden="true">
              <span>{locale.catalog}</span>
              <span>iPPod</span>
            </S.Spine>

            <S.TrayBody>
              <S.TrayHeader>
                <S.TrayTitle id="faixas-titulo">{ui.tracks}</S.TrayTitle>
                <S.Mono>
                  {formatNumber(allTracks.length)} {ui.trackUnit} · {locale.catalog}
                </S.Mono>
              </S.TrayHeader>

              <S.TrayColumns>
                <S.TrayTracks aria-label={ui.trackList}>
                  {allTracks.map((track) => (
                    <li key={track.anchor}>
                      <S.TrayTrackLink
                        href={`#${track.anchor}`}
                        onClick={(event) => {
                          if (handleTrayClick(track.anchor)) {
                            event.preventDefault();
                          }
                        }}
                      >
                        <S.TrackNumber as="span">{track.number}</S.TrackNumber>
                        <span className="title">{track.project.title}</span>
                        <span className="section">{track.sectionLabel}</span>
                      </S.TrayTrackLink>
                    </li>
                  ))}
                </S.TrayTracks>

                <S.TrayContact aria-labelledby="contato-titulo">
                  <S.PageKicker as="h3" id="contato-titulo">
                    {ui.contact}
                  </S.PageKicker>
                  <S.TrayMessage>{locale.contactMessage}</S.TrayMessage>
                  {emailLink && (
                    <S.TrayEmail href={emailLink.url}>{emailAddress}</S.TrayEmail>
                  )}
                  <S.TrayActions>
                    <CopyEmailButton />
                    {githubLink && (
                      <S.ActionLink
                        href={githubLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub <span aria-hidden="true">↗</span>
                        <NewTabHint />
                      </S.ActionLink>
                    )}
                    {linkedinLink && (
                      <S.ActionLink
                        href={linkedinLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        LinkedIn <span aria-hidden="true">↗</span>
                        <NewTabHint />
                      </S.ActionLink>
                    )}
                  </S.TrayActions>
                </S.TrayContact>
              </S.TrayColumns>

              <S.TrayFooter>
                <S.Barcode>
                  <svg
                    viewBox={`0 0 ${barcodeRects.x} 40`}
                    width={barcodeRects.x * 2.2}
                    height="44"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    {barcodeRects.rects}
                  </svg>
                  <S.Mono aria-hidden="true">7 891234 00101 6</S.Mono>
                </S.Barcode>

                <S.Legal>
                  <p>{locale.ippodHint}</p>
                  <p>
                    © {year} {locale.name}. {locale.legal}
                  </p>
                </S.Legal>

                <S.BackButton href="/">
                  <span aria-hidden="true">←</span>
                  {ui.backPrefix} {ui.backTarget}
                </S.BackButton>
              </S.TrayFooter>
            </S.TrayBody>

            <S.Spine $side="right" aria-hidden="true">
              <span>{locale.name}</span>
              <span>{locale.catalog}</span>
            </S.Spine>
          </S.TrayCard>
        </S.Booklet>
      </S.Desk>
    </LocaleContext>
  );
}
