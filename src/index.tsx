import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routes } from './router.tsx';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './queryClient.ts';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import AuthProvider from './auth/AuthProvider.tsx';
// import 'dotenv/config'

async function enableMocking() {
  // if (process.env.NODE_ENV !== 'development') {
  //   return
  // }

  const { worker } = await import('./mocks/browser.ts')

  // Start the worker and wait for it to be ready
  return worker.start({
    onUnhandledRequest: 'warn', // Warns about requests not mocked
  })
}

enableMocking().then(() => {
  const rootElement = document.getElementById('root');

  if (!rootElement) {
    throw new Error('Failed to find the root element');
  }

  const router = createBrowserRouter(routes);
  const root = ReactDOM.createRoot(rootElement);

  root.render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <RouterProvider router={router} />
          <ReactQueryDevtools initialIsOpen={false} />
        </AuthProvider>
      </QueryClientProvider>
    </React.StrictMode>
  );
})


