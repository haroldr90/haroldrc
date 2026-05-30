import { RouterProvider } from 'react-router';
import { CursorFollower } from '@/app/components/CursorFollower';
import { DarkModeProvider } from '@/app/contexts/DarkModeContext';
import { FaviconUpdater } from '@/app/components/FaviconUpdater';
import { MusicPlayer } from '@/app/components/MusicPlayer';
import { router } from '@/app/routes';

export default function App() {
  return (
    <DarkModeProvider>
      <FaviconUpdater />
      <CursorFollower />
      <MusicPlayer />
      <RouterProvider router={router} />
    </DarkModeProvider>
  );
}