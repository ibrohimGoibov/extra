import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Layout from './layout/layout'
import Home from './components/home/home'
import Redux from './components/redux/redux'
import Jotai from './components/jotai/jotai'
import Zustand from './components/zustand/zustand'
import AboutId from './AboutById/aboutId'
const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: 'redux',
          element: <Redux />
        },
        {
          path: 'jotai',
          element: <Jotai />
        },
        {
          path: 'zustand',
          element: <Zustand />
        },
        {
          path: '/:id',
          element: <AboutId />
        }
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App