import { AlbumCover } from '../components/AlbumCover';
import { aboutContent } from '../content/sections/aboutContent';
import { contactContent } from '../content/sections/contactContent';
import {
  getAlbumProjects,
  projectAlbumsContent,
} from '../content/sections/projectsContent';
import { quickContent } from '../content/sections/quickContent';
import { whatIDoContent } from '../content/sections/whatIDoContent';
import * as S from './styles';

const email = contactContent.links.find((link) => link.id === 'cnt-email');
const socials = contactContent.links.filter((link) => link.id !== 'cnt-email');

// Barras do código de barras decorativo do rodapé (fixas, para o SSR bater com o cliente).
const BARCODE = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 1, 1, 3, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 1, 2, 2, 1, 1, 3];

function NewTab() {
  return <S.VisuallyHidden> (abre em nova aba)</S.VisuallyHidden>;
}

function Barcode() {
  let x = 0;
  return (
    <svg viewBox="0 0 120 40" width="120" height="40" aria-hidden="true">
      {BARCODE.map((width, index) => {
        const bar = index % 2 === 0 && (
          <rect key={index} x={x} y={0} width={width} height={40} fill="currentColor" />
        );
        x += width + 1;
        return bar;
      })}
    </svg>
  );
}

export function QuickView() {
  return (
    <S.Page>
      <S.SkipLink href="#conteudo">Pular para o conteúdo</S.SkipLink>

      <S.TopStrip>
        <S.BackLink href="/">
          <span aria-hidden="true">←</span> {quickContent.ippodCta}
        </S.BackLink>
        <S.Catalog aria-hidden="true">{quickContent.catalog} · encarte</S.Catalog>
      </S.TopStrip>

      <S.Sheet id="conteudo" tabIndex={-1}>
        {/* Capa */}
        <S.Cover>
          <S.Stamp aria-hidden="true">{quickContent.stamp}</S.Stamp>

          <S.Name>
            {quickContent.name.split(' ').map((part) => (
              <span key={part}>{part}</span>
            ))}
            <S.VisuallyHidden>, {aboutContent.subtitle}</S.VisuallyHidden>
          </S.Name>
          <S.Role aria-hidden="true">
            {quickContent.role} <em>/</em> {quickContent.location}
          </S.Role>

          <S.Notes>
            <S.Hello>{quickContent.linerNotes[0]}</S.Hello>
            {quickContent.linerNotes.slice(1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <S.QuickContact>
              {email && (
                <S.Marker href={email.url}>{email.value}</S.Marker>
              )}
              {socials.map((link) => (
                <S.PlainLink
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label.toLowerCase()}
                  <NewTab />
                </S.PlainLink>
              ))}
            </S.QuickContact>
          </S.Notes>

          <S.Sticker>
            <span aria-hidden="true">{quickContent.sticker}</span>
            <S.VisuallyHidden>{quickContent.availability}</S.VisuallyHidden>
          </S.Sticker>
        </S.Cover>

        {/* Faixas */}
        <S.Block aria-labelledby="faixas">
          <S.BlockTitle id="faixas">{quickContent.sections.tracks}</S.BlockTitle>
          <S.Aside>{quickContent.tracksNote}</S.Aside>

          {projectAlbumsContent.map((album, albumIndex) => (
            <S.Disc key={album.id} aria-labelledby={`disco-${album.id}`}>
              <S.DiscHeader>
                <S.DiscCover $tilt={albumIndex % 2 === 0 ? -4 : 3} aria-hidden="true">
                  <AlbumCover albumId={album.id} />
                </S.DiscCover>
                <div>
                  <S.DiscKicker>
                    disco {albumIndex + 1} · {album.year.toLowerCase()}
                  </S.DiscKicker>
                  <S.DiscTitle id={`disco-${album.id}`}>{album.title}</S.DiscTitle>
                  <S.DiscCredits>{album.credits}</S.DiscCredits>
                </div>
              </S.DiscHeader>

              <S.Tracklist>
                {getAlbumProjects(album).map((project) => {
                  const live = project.liveUrl && project.liveUrl !== '#' ? project.liveUrl : null;
                  return (
                    <S.TrackRow key={project.id}>
                      <S.TrackNo aria-hidden="true">{project.trackNumber}</S.TrackNo>
                      <div>
                        <S.TrackName>{project.title}</S.TrackName>
                        <S.TrackWhere>{(project.contextLabel.split('//')[1] ?? project.contextLabel).trim()}</S.TrackWhere>
                        <S.TrackDesc>{project.description}</S.TrackDesc>
                        <S.TrackTags>{project.tags.join(' · ')}</S.TrackTags>
                      </div>
                      <S.TrackLinks>
                        {live && (
                          <S.PlainLink href={live} target="_blank" rel="noopener noreferrer">
                            {(project.liveLabel ?? 'visitar').toLowerCase()}
                            <S.VisuallyHidden>: {project.title}</S.VisuallyHidden>
                            <NewTab />
                          </S.PlainLink>
                        )}
                        {project.repoUrl && (
                          <S.PlainLink href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                            código
                            <S.VisuallyHidden>: {project.title}</S.VisuallyHidden>
                            <NewTab />
                          </S.PlainLink>
                        )}
                      </S.TrackLinks>
                    </S.TrackRow>
                  );
                })}
              </S.Tracklist>
            </S.Disc>
          ))}
        </S.Block>

        {/* Créditos */}
        <S.CreditsGrid>
          <S.Block aria-labelledby="instrumentos">
            <S.BlockTitle id="instrumentos">{quickContent.sections.credits}</S.BlockTitle>
            <S.CreditsLead>{quickContent.creditsLead}</S.CreditsLead>
            <S.CreditList>
              {whatIDoContent.topics.map((topic) => (
                <li key={topic.id}>
                  <strong>{topic.label.toLowerCase()}</strong>
                  <span>{topic.tools.replace(/ • /g, ', ')}</span>
                </li>
              ))}
            </S.CreditList>
          </S.Block>

          <S.Block aria-labelledby="gravado">
            <S.BlockTitle id="gravado">{quickContent.sections.recorded}</S.BlockTitle>
            <S.CreditList>
              {aboutContent.tracks.slice(1).map((track) => (
                <li key={track.id}>
                  <strong>{track.label.replace(/^\d+\.\s*/, '').replace('//', '/')}</strong>
                  <span>{track.content}</span>
                </li>
              ))}
            </S.CreditList>
          </S.Block>
        </S.CreditsGrid>

        {/* Contato */}
        <S.Block aria-labelledby="contato">
          <S.BlockTitle id="contato">{quickContent.sections.contact}</S.BlockTitle>
          <S.ContactLine>
            {email && <S.BigMail href={email.url}>{email.value}</S.BigMail>}
            <S.Aside as="span">{quickContent.contactNote}</S.Aside>
          </S.ContactLine>
          <S.QuickContact>
            {socials.map((link) => (
              <S.PlainLink key={link.id} href={link.url} target="_blank" rel="noopener noreferrer">
                {link.value}
                <NewTab />
              </S.PlainLink>
            ))}
          </S.QuickContact>
        </S.Block>

        <S.Colophon>
          <S.Barcode>
            <Barcode />
            <span aria-hidden="true">{quickContent.catalog}</span>
          </S.Barcode>
          <div>
            <p>{quickContent.ippodHint}</p>
            <p>
              <S.PlainLink href="/">{quickContent.ippodCta} →</S.PlainLink>
            </p>
            <S.Fine>{quickContent.footer}</S.Fine>
          </div>
        </S.Colophon>
      </S.Sheet>
    </S.Page>
  );
}
