import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout'
import Home from './Components/Home'
import About from './Components/About'
import Portfolio from './Components/Portfolio'
import Contact from './Components/Contact'
import NotFound from './Components/NotFound'


  const routers = createBrowserRouter([
    {path: "" , element: <Layout/> , children:[
      {index: true , element: <Home/>},
      {path: "about" , element: <About/>},
      {path: "portfolio" , element: <Portfolio/>},
      {path: "contact" , element: <Contact/>},
      {path: "*" , element: <NotFound/>},
    ]}
  ])

export default function App() {

  return <>
    <RouterProvider router={routers}></RouterProvider>
  </>
}
