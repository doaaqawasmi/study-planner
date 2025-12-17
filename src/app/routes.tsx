import { createBrowserRouter } from 'react-router';
import { ReactNode } from 'react';

import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import AddSubject from './pages/AddSubject';
import { Header } from './components/Header';
import { StudyProvider } from './context/StudyContext';

function RootLayout({ children }: { children: ReactNode }) {
  return (
    <StudyProvider>
      <Header />
      {children}
    </StudyProvider>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <RootLayout>
        <Landing />
      </RootLayout>
    ),
  },
  {
    path: '/dashboard',
    element: (
      <RootLayout>
        <Dashboard />
      </RootLayout>
    ),
  },
  {
    path: '/dashboard/progress',
    element: (
      <RootLayout>
        <Dashboard />
      </RootLayout>
    ),
  },
  {
    path: '/dashboard/add',
    element: (
      <RootLayout>
        <AddSubject />
      </RootLayout>
    ),
  },
]);
