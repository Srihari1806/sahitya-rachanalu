import React from 'react';
import { useHouse } from './context/HouseContext.jsx';
import Header from './components/Header.jsx';
import AuthModal from './components/AuthModal.jsx';
import MessagingDrawer from './components/MessagingDrawer.jsx';

import Home from './pages/Home.jsx';
import Typewriter from './pages/Typewriter.jsx';
import PhotoBooth from './pages/PhotoBooth.jsx';
import JournalTemplates from './pages/JournalTemplates.jsx';
import ListeningRoom from './pages/ListeningRoom.jsx';
import OpenWhenLetters from './pages/OpenWhenLetters.jsx';
import Scrapbook from './pages/Scrapbook.jsx';
import ScribblePortraits from './pages/ScribblePortraits.jsx';
import MemoryDrawer from './pages/MemoryDrawer.jsx';
import MidnightCafe from './pages/MidnightCafe.jsx';
import TimeCapsule from './pages/TimeCapsule.jsx';
import PostOffice from './pages/PostOffice.jsx';
import StoryAtlas from './pages/StoryAtlas.jsx';
import FilmArchive from './pages/FilmArchive.jsx';
import VinylRoom from './pages/VinylRoom.jsx';
import LibraryOfSouls from './pages/LibraryOfSouls.jsx';
import DreamBoard from './pages/DreamBoard.jsx';
import InkWorkshop from './pages/InkWorkshop.jsx';
import UnwrittenRoom from './pages/UnwrittenRoom.jsx';
import Intro from './pages/Intro.jsx';
import DialogueRoom from './pages/DialogueRoom.jsx';
import ThePlatform from './pages/ThePlatform.jsx';
import TheAttic from './pages/TheAttic.jsx';
import MyRoom from './pages/MyRoom.jsx';
import Connections from './pages/Connections.jsx';
import UserProfile from './pages/UserProfile.jsx';
import AdminPanel from './pages/AdminPanel.jsx';

const PAGES = {
  intro: Intro,
  home: Home,
  myroom: MyRoom,
  connections: Connections,
  profile: UserProfile,
  admin: AdminPanel,
  type: Typewriter,
  booth: PhotoBooth,
  journal: JournalTemplates,
  audio: ListeningRoom,
  letters: OpenWhenLetters,
  scrap: Scrapbook,
  scribble: ScribblePortraits,
  drawer: MemoryDrawer,
  cafe: MidnightCafe,
  capsule: TimeCapsule,
  post: PostOffice,
  atlas: StoryAtlas,
  film: FilmArchive,
  vinyl: VinylRoom,
  library: LibraryOfSouls,
  dream: DreamBoard,
  ink: InkWorkshop,
  secret: UnwrittenRoom,
  dialogue: DialogueRoom,
  platform: ThePlatform,
  attic: TheAttic
};

export default function App() {
  const { state, closeAuth, toggleMessaging } = useHouse();
  const Page = PAGES[state.page] || Home;
  const isIntro = state.page === 'intro';

  return (
    <div className="house">
      <div className="grain-overlay" />
      <div className="night-overlay" style={{ opacity: state.night ? 1 : 0 }} />
      {!isIntro && <Header />}
      <Page />
      <AuthModal isOpen={state.authModalOpen} onClose={closeAuth} />
      <MessagingDrawer isOpen={state.messagingOpen} onClose={toggleMessaging} />
    </div>
  );
}
