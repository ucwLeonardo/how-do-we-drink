import { RouterProvider } from 'react-router';
import { SpriteModeProvider } from './context/SpriteModeContext';
import { router } from './router';

export function App() {
  return (
    <SpriteModeProvider>
      <RouterProvider router={router} />
    </SpriteModeProvider>
  );
}
