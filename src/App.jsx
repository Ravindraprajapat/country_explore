import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Country from './pages/Country'
import AppLayout from './components/Layout/AppLayout'
import ErrorPage from './pages/ErrorPage'
import CountryDetails from './components/Layout/CountryDetails'

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,   // Layout hamesha render hoga
      errorElement:<ErrorPage/>,
      children: [
        {
          index: true,    // ✅ default route
          element: <Home />
        },
        {
          path: 'about',
          element: <About />
        },
        {
          path: 'contact',
          element: <Contact />
        },
        {
          path: 'country/:id',
          element: <CountryDetails />
        },
         {
          path: 'country',
          element: <Country />
        }

      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App
