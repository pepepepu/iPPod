import { Suspense, lazy, useCallback, useState } from 'react';
import { StageLoader } from '../../components/StageLoader';
import { useHome } from '../../hooks/useHome';
import { MobileView } from '../Views/mobileView';
import * as S from './styles';

const loadWebView = () => import('../Views/webView');

if (window.innerWidth > 768) void loadWebView();

const WebView = lazy(() =>
  loadWebView().then((module) => ({ default: module.WebView }))
);

export function Home() {
  const [isStageReady, setIsStageReady] = useState(false);
  const handleStageReady = useCallback(() => setIsStageReady(true), []);
  const {
    controlsRef,
    isMobile,
    powerStatus,
    isDeviceActive,
    isInspectMode,
    colorPreset,
    placedStickers,
    pendingDrop,
    currentScreen,
    selectedIndex,
    setSelectedIndex,
    activeProjectIndex,
    headphonesState,
    volume,
    showVolumeHud,
    statusFeedback,
    handleSelectColor,
    handlePlaceSticker,
    handleDropSticker,
    handleConsumeDrop,
    handleTurnOnOnly,
    handleTogglePower,
    handleVolumeUp,
    handleVolumeDown,
    openPlaylist,
    openColors,
    handleHeadphonesPlugged,
    navigateToScreen,
    handleOpenProjectDetail,
    executeProjectAction,
    handleNext,
    handlePrev,
    handleSelect,
    handleMenuBack,
    handlePlayPause,
  } = useHome();

  if (isMobile) {
    return (
      <MobileView
        powerStatus={powerStatus}
        colorPreset={colorPreset}
        currentScreen={currentScreen}
        selectedIndex={selectedIndex}
        activeProjectIndex={activeProjectIndex}
        statusFeedback={statusFeedback}
        onSelectColor={handleSelectColor}
        onOpenColors={openColors}
        onTurnOn={handleTurnOnOnly}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelect={handleSelect}
        onMenuBack={handleMenuBack}
        onPlayPause={handlePlayPause}
        onSelectIndex={setSelectedIndex}
        onNavigateScreen={navigateToScreen}
        onOpenProjectDetail={handleOpenProjectDetail}
        onExecuteProjectAction={executeProjectAction}
      />
    );
  }

  return (
    <>
      <Suspense fallback={<S.ViewportContainer />}>
        <WebView
          controlsRef={controlsRef}
          isStageReady={isStageReady}
          isDeviceActive={isDeviceActive}
          isInspectMode={isInspectMode}
          powerStatus={powerStatus}
          colorPreset={colorPreset}
          placedStickers={placedStickers}
          pendingDrop={pendingDrop}
          currentScreen={currentScreen}
          selectedIndex={selectedIndex}
          activeProjectIndex={activeProjectIndex}
          headphonesState={headphonesState}
          volume={volume}
          showVolumeHud={showVolumeHud}
          statusFeedback={statusFeedback}
          onSelectColor={handleSelectColor}
          onDropSticker={handleDropSticker}
          onPlaceSticker={handlePlaceSticker}
          onConsumeDrop={handleConsumeDrop}
          onTogglePower={handleTogglePower}
          onVolumeUp={handleVolumeUp}
          onVolumeDown={handleVolumeDown}
          onNext={handleNext}
          onPrev={handlePrev}
          onSelect={handleSelect}
          onMenuBack={handleMenuBack}
          onPlayPause={handlePlayPause}
          onOpenPlaylist={openPlaylist}
          onHeadphonesPlugged={handleHeadphonesPlugged}
          onHoverIndex={setSelectedIndex}
          onNavigateScreen={navigateToScreen}
          onOpenProjectDetail={handleOpenProjectDetail}
          onExecuteProjectAction={executeProjectAction}
          onStageReady={handleStageReady}
        />
      </Suspense>
      <StageLoader isReady={isStageReady} />
    </>
  );
}
