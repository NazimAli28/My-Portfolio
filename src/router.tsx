import { lazy } from 'react'
import { createBrowserRouter } from 'react-router'
import { RootLayout } from '@/layouts/RootLayout'
import Home from '@/pages/Home'

const ProjectDetail = lazy(() => import('@/pages/ProjectDetail'))
const NotFound = lazy(() => import('@/pages/NotFound'))
const Admin = lazy(() => import('@/pages/Admin'))

/** Routes. basename = deploy base ('/' locally, '/My-Portfolio' on GitHub Pages). */
export const router = createBrowserRouter(
  [
    {
      element: <RootLayout />,
      children: [
        { path: '/', element: <Home /> },
        { path: '/projects/:slug', element: <ProjectDetail /> },
        { path: '/admin', element: <Admin /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
)
