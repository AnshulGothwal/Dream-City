import CityEnvironment from './CityEnvironment'
import CityBlock from './CityBlock'
import CityHouse from './CityHouse'
import HomeInterior from './HomeInterior'
import ShopInterior from './ShopInterior'
import Player from './Player'
import homes from '../data/homes'

function WorldScene({
  activeHome,
  lowPowerDevice,
  actionRequest,
  interactRequest,
  touchInput,
  onActionMessage,
  onEnterHome,
  onExitHome,
  onPromptChange,
}) {
  return (
    <>
      <color attach="background" args={[activeHome ? '#f5ead6' : '#0b1428']} />
      <fog attach="fog" args={[activeHome ? '#f5ead6' : '#101a2d', activeHome ? 38 : 68, activeHome ? 78 : 205]} />
      <ambientLight intensity={activeHome ? 1.8 : 0.9} color={activeHome ? '#ffffff' : '#a9c5e8'} />
      <directionalLight
        castShadow={!lowPowerDevice}
        intensity={activeHome ? 1.6 : 0.7}
        color={activeHome ? '#ffffff' : '#a9c8f5'}
        position={[-12, 36, 10]}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-90}
        shadow-camera-right={90}
        shadow-camera-top={90}
        shadow-camera-bottom={-90}
      />

      {activeHome ? (
        activeHome.type === 'shop'
          ? <ShopInterior shop={activeHome} />
          : <HomeInterior home={activeHome} />
      ) : (
        <>
          <CityEnvironment lowPowerDevice={lowPowerDevice} />
          <CityBlock />
          {homes.map((home) => <CityHouse key={home.id} home={home} />)}
        </>
      )}

      <Player
        activeHome={activeHome}
        actionRequest={actionRequest}
        interactRequest={interactRequest}
        touchInput={touchInput}
        onActionMessage={onActionMessage}
        onEnterHome={onEnterHome}
        onExitHome={onExitHome}
        onPromptChange={onPromptChange}
      />
    </>
  )
}

export default WorldScene
