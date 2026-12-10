import { AlbumCover, CoverArt } from '../components/AlbumCover';
import { aboutContent } from '../content/sections/aboutContent';
import { contactContent } from '../content/sections/contactContent';
import {
  getAlbumProjects,
  projectAlbumsContent,
} from '../content/sections/projectsContent';
import { quickContent } from '../content/sections/quickContent';
import { whatIDoContent } from '../content/sections/whatIDoContent';
import * as S from './styles';

const NAV = [
  { id: 'servicos', label: quickContent.sections.services },
  { id: 'projetos', label: quickContent.sections.projects },
  { id: 'trajetoria', label: quickContent.sections.path },
  { id: 'contato', label: quickContent.sections.contact },
];

const emailLink = contactContent.links.find((link) => link.id === 'cnt-email');

function NewTabHint() {
  return <S.VisuallyHidden> (abre em nova aba)</S.VisuallyHidden>;
}

function ExternalLink({
  href,
  children,
  ...rest
}: React.ComponentProps<typeof S.TrackLink> & { href: string }) {
  const isMail = href.startsWith('mailto:');
  return (
    <S.TrackLink
      href={href}
      {...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      {...rest}
    >
      {children}
      {!isMail && <NewTabHint />}
    </S.TrackLink>
  );
}

export function QuickView() {
  return (
    <S.Page>
      <S.SkipLink href="#conteudo">Pular para o conteúdo</S.SkipLink>

      <S.TopBar>
        <S.TopBarInner>
          <S.Brand href="/" aria-label="iPPod: voltar para a experiência completa">
            iPPod
            <S.BrandStatus>{quickContent.statusLabel}</S.BrandStatus>
          </S.Brand>

          <S.Nav aria-label="Seções">
            {NAV.map((item) => (
              <S.NavLink key={item.id} href={`#${item.id}`}>
                {item.label}
              </S.NavLink>
            ))}
          </S.Nav>

          <S.TopBarRight>
            <S.Battery aria-hidden="true">
              <span />
            </S.Battery>
            <S.PowerLink href="/">
              {quickContent.ippodCta}
              <span aria-hidden="true">▸</span>
            </S.PowerLink>
          </S.TopBarRight>
        </S.TopBarInner>
      </S.TopBar>

      <S.Main id="conteudo" tabIndex={-1}>
        <S.Hero aria-labelledby="hero-title">
          <S.LcdScreen>
            <S.HeroText>
              <S.Tag>{quickContent.heroTag}</S.Tag>
              <S.HeroTitle id="hero-title">
                {quickContent.name}
                <S.HeroRole>{aboutContent.subtitle}</S.HeroRole>
              </S.HeroTitle>
              <S.HeroLocation>
                <S.LiveDot aria-hidden="true" />
                <span>
                  {quickContent.location} • {quickContent.availability}
                </span>
              </S.HeroLocation>
              <S.Lead>{aboutContent.tracks[0].content}</S.Lead>
              <S.Lead>{quickContent.pitch}</S.Lead>

              <S.CtaRow>
                {emailLink && (
                  <S.PrimaryButton href={emailLink.url}>
                    Falar comigo
                  </S.PrimaryButton>
                )}
                {contactContent.links
                  .filter((link) => link.id !== 'cnt-email')
                  .map((link) => (
                    <S.SecondaryButton
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                      <NewTabHint />
                    </S.SecondaryButton>
                  ))}
              </S.CtaRow>
            </S.HeroText>

            <S.HeroCover aria-hidden="true">
              <S.CoverFrame>
                <CoverArt coverId="about" />
              </S.CoverFrame>
              <S.NowPlaying>
                <S.NowPlayingLabel>TOCANDO AGORA</S.NowPlayingLabel>
                <span>Portfólio // Lado A</span>
              </S.NowPlaying>
            </S.HeroCover>
          </S.LcdScreen>

          <S.FactList aria-label="Resumo">
            {quickContent.quickFacts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </S.FactList>
        </S.Hero>

        <S.Section id="servicos" aria-labelledby="servicos-title">
          <S.SectionHeader>
            <S.SectionNumber aria-hidden="true">01</S.SectionNumber>
            <S.SectionTitle id="servicos-title">
              {quickContent.sections.services}
            </S.SectionTitle>
          </S.SectionHeader>

          <S.ServiceGrid>
            {whatIDoContent.topics.map((topic) => (
              <S.ServiceCard key={topic.id} $gradient={topic.y2kGradient}>
                <S.ServiceTop>
                  <S.ServiceTitle>{topic.label}</S.ServiceTitle>
                  <S.Equalizer aria-hidden="true">
                    {topic.bars.map((bar, index) => (
                      <span key={index} style={{ height: `${bar}%` }} />
                    ))}
                  </S.Equalizer>
                </S.ServiceTop>
                <S.ServiceSubtitle>{topic.subtitle}</S.ServiceSubtitle>
                <S.ServiceText>{topic.description}</S.ServiceText>
                <S.ServiceTools>{topic.tools}</S.ServiceTools>
              </S.ServiceCard>
            ))}
          </S.ServiceGrid>
        </S.Section>

        <S.Section id="projetos" aria-labelledby="projetos-title">
          <S.SectionHeader>
            <S.SectionNumber aria-hidden="true">02</S.SectionNumber>
            <S.SectionTitle id="projetos-title">
              {quickContent.sections.projects}
            </S.SectionTitle>
          </S.SectionHeader>
          <S.SectionIntro>{quickContent.projectsIntro}</S.SectionIntro>

          {projectAlbumsContent.map((album) => (
            <S.Album key={album.id} aria-labelledby={`album-${album.id}`}>
              <S.AlbumHeader>
                <S.AlbumCoverBox aria-hidden="true">
                  <AlbumCover albumId={album.id} />
                </S.AlbumCoverBox>
                <div>
                  <S.AlbumYear>{album.year}</S.AlbumYear>
                  <S.AlbumTitle id={`album-${album.id}`}>
                    {album.title}
                  </S.AlbumTitle>
                  <S.AlbumMeta>{album.artist}</S.AlbumMeta>
                  <S.AlbumMeta>{album.credits}</S.AlbumMeta>
                </div>
              </S.AlbumHeader>

              <S.TrackGrid>
                {getAlbumProjects(album).map((project) => (
                  <S.Track key={project.id} $gradient={project.y2kGradient}>
                    <S.TrackContext>
                      <span aria-hidden="true">{project.trackNumber}</span>
                      {project.contextLabel}
                    </S.TrackContext>
                    <S.TrackTitle>{project.title}</S.TrackTitle>
                    <S.TrackText>{project.description}</S.TrackText>
                    <S.TagList aria-label="Tecnologias">
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </S.TagList>
                    <S.TrackLinks>
                      {project.liveUrl && project.liveUrl !== '#' && (
                        <ExternalLink
                          href={project.liveUrl}
                          aria-label={`${project.liveLabel ?? 'Visitar site'}: ${project.title}`}
                        >
                          {project.liveLabel ?? 'Visitar site'} ↗
                        </ExternalLink>
                      )}
                      {project.repoUrl && (
                        <ExternalLink
                          href={project.repoUrl}
                          aria-label={`Código no GitHub: ${project.title}`}
                        >
                          Código ↗
                        </ExternalLink>
                      )}
                    </S.TrackLinks>
                  </S.Track>
                ))}
              </S.TrackGrid>
            </S.Album>
          ))}
        </S.Section>

        <S.Section id="trajetoria" aria-labelledby="trajetoria-title">
          <S.SectionHeader>
            <S.SectionNumber aria-hidden="true">03</S.SectionNumber>
            <S.SectionTitle id="trajetoria-title">
              {quickContent.sections.path}
            </S.SectionTitle>
          </S.SectionHeader>

          <S.PathList>
            {aboutContent.tracks.slice(1).map((track) => (
              <li key={track.id}>
                <S.Tag as="p">{track.tag}</S.Tag>
                <S.PathTitle>{track.label.replace(/^\d+\.\s*/, '')}</S.PathTitle>
                <S.ServiceText>{track.content}</S.ServiceText>
              </li>
            ))}
          </S.PathList>
        </S.Section>

        <S.Section id="contato" aria-labelledby="contato-title">
          <S.ContactPanel>
            <S.SectionHeader>
              <S.SectionNumber aria-hidden="true">04</S.SectionNumber>
              <S.SectionTitle id="contato-title">
                {quickContent.sections.contact}
              </S.SectionTitle>
            </S.SectionHeader>
            <S.Lead>{contactContent.message}</S.Lead>

            <S.ContactList>
              {contactContent.links.map((link) => {
                const isMail = link.url.startsWith('mailto:');
                return (
                  <li key={link.id}>
                    <S.ContactLink
                      href={link.url}
                      $gradient={link.y2kGradient}
                      {...(isMail
                        ? {}
                        : { target: '_blank', rel: 'noopener noreferrer' })}
                    >
                      <S.ContactProtocol>{link.protocol}</S.ContactProtocol>
                      <S.ContactLabel>{link.label}</S.ContactLabel>
                      <S.ContactValue>{link.value}</S.ContactValue>
                      {!isMail && <NewTabHint />}
                    </S.ContactLink>
                  </li>
                );
              })}
            </S.ContactList>
          </S.ContactPanel>
        </S.Section>
      </S.Main>

      <S.Footer>
        <S.FooterInner>
          <S.LegendLink href="/">
            <S.Key aria-hidden="true">MENU</S.Key>
            {quickContent.ippodCta}
          </S.LegendLink>
          <S.FooterText>{quickContent.ippodHint}</S.FooterText>
        </S.FooterInner>
      </S.Footer>
    </S.Page>
  );
}
