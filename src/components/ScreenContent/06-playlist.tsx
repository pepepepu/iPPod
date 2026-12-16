import { BsBoxArrowUpRight } from 'react-icons/bs';
import {
  spotifyPlaylistContent,
  type HeadphonesState,
} from '../../content/homeContent';
import { JewelCase } from '../AlbumCover';
import * as S from './styles';

export interface PlaylistScreenProps {
  isMobile?: boolean;
  headphonesState: HeadphonesState;
  statusFeedback: string | null;
  onOpenPlaylist: () => void;
}

const formatDuration = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

const statusLine: Record<HeadphonesState, string> = {
  idle: 'Conecte o fone para ouvir.',
  plugging: 'Conectando o fone na entrada P2…',
  plugged: 'Fone conectado. Bora ouvir?',
};

export function PlaylistScreen({
  isMobile = false,
  headphonesState,
  statusFeedback,
  onOpenPlaylist,
}: PlaylistScreenProps) {
  const { name, owner, tracks, totalDuration } = spotifyPlaylistContent;
  const totalMinutes = Math.round(totalDuration / 60);
  const status = statusFeedback
    ? 'Toque em Abrir no Spotify para continuar.'
    : isMobile
      ? statusLine.plugged
      : statusLine[headphonesState];

  return (
    <S.FullScreenBody>
      <S.PlaylistHeader>
        <JewelCase
          coverId="playlist"
          title={name}
          size={96}
          mobileSize={64}
          reflection={false}
        />
        <S.PlaylistMeta>
          <h2>{name}</h2>
          <p>
            {owner} · {tracks.length} músicas · {totalMinutes} min
          </p>
          <p className="muted" role="status">
            {status}
          </p>
          <S.ActionBar style={{ marginTop: 4 }}>
            <S.AquaButton
              type="button"
              $primary
              onClick={onOpenPlaylist}
              title="Abrir playlist no Spotify"
            >
              <BsBoxArrowUpRight size={9} />
              Abrir no Spotify
            </S.AquaButton>
          </S.ActionBar>
        </S.PlaylistMeta>
      </S.PlaylistHeader>

      <S.TrackTable>
        <S.TrackTableHeader aria-hidden="true">
          <span>Nº</span>
          <span />
          <span>Música</span>
          <span>Tempo</span>
        </S.TrackTableHeader>
        <S.TrackList>
          {tracks.map((track) => (
            <li key={track.id}>
              <S.TrackRow
                href={track.trackUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`${track.title} · ${track.artist}`}
              >
                <span className="num">{track.number}</span>
                <img src={track.coverUrl} alt="" loading="lazy" />
                <span className="title">
                  <strong>{track.title}</strong>
                  <small>{track.artist}</small>
                </span>
                <span className="time">{formatDuration(track.duration)}</span>
              </S.TrackRow>
            </li>
          ))}
        </S.TrackList>
      </S.TrackTable>
    </S.FullScreenBody>
  );
}
