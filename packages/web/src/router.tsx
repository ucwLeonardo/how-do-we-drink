import { createBrowserRouter } from 'react-router';
import { PageLayout } from './components/layout/PageLayout';
import { MenuPage } from './pages/MenuPage';
import { DrinkDetailPage } from './pages/DrinkDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    element: <PageLayout />,
    children: [
      { index: true, element: <MenuPage /> },
      { path: 'drink/:slug', element: <DrinkDetailPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
