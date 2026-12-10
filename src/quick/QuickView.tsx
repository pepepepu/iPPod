import { useId } from 'react';
import { CoverArt } from '../components/AlbumCover';
import { aboutContent } from '../content/sections/aboutContent';
import { contactContent } from '../content/sections/contactContent';
import {
  getAlbumProjects,
  projectAlbumsContent,
} from '../content/sections/projectsContent';
import { quickContent } from '../content/sections/quickContent';
import { whatIDoContent } from '../content/sections/whatIDoContent';
import { FrontCover } from './FrontCover';
import * as S from './styles';

const albums = projectAlbumsContent.map((album) => ({
  album,
  projects: getAlbumProjects(album),
}));
const allTracks = albums.flatMap(({ projects }) => projects);
// Cor de fundo da página da capa de cada disco (tirada da própria capa).
const ALBUM_PAPER: Record<string, string> = {
  autorais: '#2a0647',
  'campus-sessions': '#100c2a',
  expediente: '#7a4119',
};

const email = contactContent.links.find((link) => link.id === 'cnt-email');
const year = new Date().getFullYear();

// Código de barras decorativo (fixo, para o HTML pré-renderizado bater com o cliente).
const BARS = [2, 1, 1, 3, 1, 2, 2, 1, 1, 1, 3, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 1, 2, 2, 1, 1, 3, 1, 2, 1, 1];

function Barcode() {
  let x = 0;
  return (
    <svg viewBox="0 0 70 34" width="100" height="48" aria-hidden="true">
      {BARS.map((width, index) => {
        const bar =
          index % 2 === 0 ? (
            <rect key={index} x={x} y={0} width={width} height={index % 8 === 0 ? 34 : 30} fill="#111" />
          ) : null;
        x += width;
        return bar;
      })}
    </svg>
  );
}

function NewTab() {
  return <S.VisuallyHidden> (abre em nova aba)</S.VisuallyHidden>;
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  const isMail = href.startsWith('mailto:');
  return (
    <S.PrintLink href={href} {...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
      {children}
      {!isMail && <NewTab />}
    </S.PrintLink>
  );
}

export function QuickView() {
  const uid = useId().replace(/:/g, '');
  let page = 1;
  const nextPage = () => ++page;

  return (
    <S.Table>
      <S.SkipLink href="#encarte">Pular para o encarte</S.SkipLink>

      <S.TopStrip>
        <S.BackLink href="/">
          <span aria-hidden="true">←</span> {quickContent.ippodCta}
        </S.BackLink>
        <S.TopNote aria-hidden="true">
          {quickContent.catalog} · {quickContent.versionLabel}
        </S.TopNote>
      </S.TopStrip>

      {/* Caixa de acrílico + disco */}
      <S.Hero>
        <S.CaseArea>
          <S.Disc aria-hidden="true">
            <S.DiscLabel>
              <span>{quickContent.albumTitle}</span>
              <small>{quickContent.catalog}</small>
            </S.DiscLabel>
          </S.Disc>

          <S.JewelCase>
            <S.Hinge aria-hidden="true" />
            <S.CoverSlot>
              <FrontCover uid={uid} />
            </S.CoverSlot>
            <S.Plastic aria-hidden="true" />
            <S.ShopSticker aria-hidden="true">
              <strong>{quickContent.stickerTop}</strong>
              <span>
                {allTracks.length} {quickContent.stickerBottom}
              </span>
            </S.ShopSticker>
          </S.JewelCase>
        </S.CaseArea>

        <S.ShelfTag>
          <S.ShelfKicker>{quickContent.catalog}</S.ShelfKicker>
          <S.ShelfTitle>
            Pedro Paulo
            <span>{aboutContent.subtitle}</span>
          </S.ShelfTitle>
          <S.ShelfMeta>
            {quickContent.location} · {quickContent.availability}
          </S.ShelfMeta>
          <S.ShelfLinks>
            {contactContent.links.map((link) => (
              <ExternalLink key={link.id} href={link.url}>
                {link.label}
              </ExternalLink>
            ))}
          </S.ShelfLinks>
        </S.ShelfTag>
      </S.Hero>

      <S.Booklet id="encarte" tabIndex={-1} aria-label="Encarte">
        {/* Págs. 2-3: sobre + instrumentos */}
        <S.Spread>
          <S.Page $paper="#f6f3ec">
            <S.PageKicker>notas</S.PageKicker>
            <S.PageTitle>{aboutContent.title}</S.PageTitle>
            {aboutContent.tracks.map((track) => (
              <S.Note key={track.id}>
                <S.NoteLabel>{track.label.replace(/^\d+\.\s*/, '')}</S.NoteLabel>
                {track.content}
              </S.Note>
            ))}
            <S.PageNumber>{nextPage()}</S.PageNumber>
          </S.Page>

          <S.Page $paper="#f6f3ec">
            <S.PageKicker>instrumentos</S.PageKicker>
            <S.PageTitle as="h2">{whatIDoContent.title}</S.PageTitle>
            <S.CreditList>
              {whatIDoContent.topics.map((topic) => (
                <li key={topic.id}>
                  <h3>{topic.label}</h3>
                  <p>{topic.description}</p>
                  <S.Small>{topic.tools}</S.Small>
                </li>
              ))}
            </S.CreditList>
            <S.PageNumber>{nextPage()}</S.PageNumber>
          </S.Page>
        </S.Spread>

        {/* Uma página dupla por álbum */}
        {albums.map(({ album, projects }, albumIndex) => (
          <S.Spread key={album.id} aria-labelledby={`album-${album.id}`}>
            <S.Page $bleed $paper={ALBUM_PAPER[album.id]}>
              <S.PrintedArt>
                <CoverArt coverId={album.id} title={album.title} />
              </S.PrintedArt>
              <S.PageNumber $light>{nextPage()}</S.PageNumber>
            </S.Page>

            <S.Page $paper="#fbfaf7">
              <S.PageKicker>
                disco {albumIndex + 1} · {album.year.toLowerCase()}
              </S.PageKicker>
              <S.PageTitle id={`album-${album.id}`}>{album.title}</S.PageTitle>
              <S.Small as="p">
                {album.artist}. {album.credits}.
              </S.Small>

              <S.TrackList>
                {projects.map((project) => {
                  const live = project.liveUrl && project.liveUrl !== '#' ? project.liveUrl : null;
                  return (
                    <li key={project.id}>
                      <S.TrackHead>
                        <S.TrackNo aria-hidden="true">{Number(project.trackNumber)}.</S.TrackNo>
                        <h3>{project.title}</h3>
                        <S.TrackWhere>{project.contextLabel.split('//')[1]?.trim()}</S.TrackWhere>
                      </S.TrackHead>
                      <S.TrackText>{project.description}</S.TrackText>
                      <S.TrackFoot>
                        <S.Small>{project.tags.join(' / ')}</S.Small>
                        {live && (
                          <ExternalLink href={live}>
                            {(project.liveLabel ?? 'Visitar site').toLowerCase()}
                            <S.VisuallyHidden>: {project.title}</S.VisuallyHidden>
                          </ExternalLink>
                        )}
                        {project.repoUrl && (
                          <ExternalLink href={project.repoUrl}>
                            código
                            <S.VisuallyHidden>: {project.title}</S.VisuallyHidden>
                          </ExternalLink>
                        )}
                      </S.TrackFoot>
                    </li>
                  );
                })}
              </S.TrackList>
              <S.PageNumber>{nextPage()}</S.PageNumber>
            </S.Page>
          </S.Spread>
        ))}

        {/* Contracapa (bandeja) */}
        <S.TrayCard aria-labelledby="contato">
          <S.Spine aria-hidden="true">
            <span>PEDRO PAULO</span>
            <span>{quickContent.albumTitle}</span>
            <span>{quickContent.catalog}</span>
          </S.Spine>

          <S.TrayBody>
            <S.TrayColumns>
              <S.TrayTracks aria-label="Todas as faixas">
                {allTracks.map((project, index) => (
                  <li key={project.id}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    {project.title}
                  </li>
                ))}
              </S.TrayTracks>

              <S.TrayContact>
                <S.PageKicker>{contactContent.subtitle}</S.PageKicker>
                <S.PageTitle id="contato">Contato</S.PageTitle>
                <p>{contactContent.message}</p>
                {email && (
                  <S.MailLink href={email.url}>{email.value}</S.MailLink>
                )}
                <S.ShelfLinks>
                  {contactContent.links
                    .filter((link) => link !== email)
                    .map((link) => (
                      <ExternalLink key={link.id} href={link.url}>
                        {link.value}
                      </ExternalLink>
                    ))}
                </S.ShelfLinks>
              </S.TrayContact>
            </S.TrayColumns>

            <S.TrayFooter>
              <S.BarcodeBox>
                <Barcode />
                <span aria-hidden="true">7 891234 {quickContent.catalog.slice(-3)}01</span>
              </S.BarcodeBox>
              <S.Legal>
                <p>
                  {quickContent.ippodHint}{' '}
                  <S.PrintLink href="/">{quickContent.ippodCta} →</S.PrintLink>
                </p>
                <p>
                  ℗ © {year} Pedro Paulo. {quickContent.legal}
                </p>
              </S.Legal>
            </S.TrayFooter>
          </S.TrayBody>

          <S.Spine aria-hidden="true" $right>
            <span>PEDRO PAULO</span>
            <span>{quickContent.albumTitle}</span>
            <span>{quickContent.catalog}</span>
          </S.Spine>
        </S.TrayCard>
      </S.Booklet>
    </S.Table>
  );
}
