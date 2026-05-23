import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import HomePage from './HomePage.jsx';
import ProfilesPage from './ProfilesPage.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import ProfilePage from './ProfilePage.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
    errorElement: <NotFoundPage />,
    children: [{
      path: '/profiles',
      element: <ProfilesPage />,
      children: [{
        path: '/profiles/:profileId',
        element: <ProfilePage />,
      }]
    }],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
