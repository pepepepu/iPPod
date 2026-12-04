import { BsBoxArrowUpRight, BsHeadphones } from 'react-icons/bs';
import type { HeadphonesState } from '../../content/homeContent';
import * as S from './styles';

export interface PlaylistScreenProps {
  isMobile?: boolean;
  headphonesState: HeadphonesState;
  onOpenPlaylist: () => void;
}

const statusLabel: Record<HeadphonesState, string> = {
  idle: 'FONE DESCONECTADO',
  plugging: 'CONECTANDO FONE…',
  plugged: 'FONE CONECTADO',
};

export function PlaylistScreen({
  isMobile = false,
  headphonesState,
  onOpenPlaylist,
}: PlaylistScreenProps) {
  const isConnected = isMobile || headphonesState === 'plugged';

  return (
    <S.FullScreenBody>
      <S.NowPlayingGrid>
        <S.Y2KGradientCover
          $gradient="linear-gradient(135deg, #1ed760 0%, #00b4d8 55%, #0b1a12 100%)"
          $size={isMobile ? 86 : 138}
          onClick={onOpenPlaylist}
          style={{ cursor: 'pointer', justifyContent: 'center' }}
        >
          <BsHeadphones
            size={isMobile ? 32 : 58}
            color="#ffffff"
            style={{
              position: 'relative',
              zIndex: 2,
              filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.45))',
            }}
          />
        </S.Y2KGradientCover>

        <S.TrackMeta>
          {!isMobile && (
            <S.LiveStatusPill $isLive={isConnected}>
              <S.LivePulseDot $isLive={isConnected} />
              {statusLabel[headphonesState]}
            </S.LiveStatusPill>
          )}
          <h2>Minha Playlist</h2>
          <p className="artist">Pedro Paulo • Spotify</p>
          <p className="album">
            {isConnected
              ? 'Fone plugado. Bora ouvir?'
              : 'Plugando o fone na entrada P2…'}
          </p>

          <div style={{ display: 'flex', marginTop: 6 }}>
            <S.InScreenPlayerBtn
              type="button"
              $primary
              onClick={onOpenPlaylist}
              title="Abrir playlist no Spotify"
            >
              <BsBoxArrowUpRight size={10} />
              <span>ABRIR NO SPOTIFY</span>
            </S.InScreenPlayerBtn>
          </div>
        </S.TrackMeta>
      </S.NowPlayingGrid>
    </S.FullScreenBody>
  );
}
