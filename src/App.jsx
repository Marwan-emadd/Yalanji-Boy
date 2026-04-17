import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import About from './components/About/About' 
import Menu from './components/Menu/Menu'
import Contact from './components/Contact/Contact'
import Notfound from './components/Notfound/Notfound'

let routers = createBrowserRouter([
  {path:'/', element: <Layout/>,children:[
    {index: true , element: <Home/>},
    {path: 'about', element: <About/>},
    {path:'menu', element: <Menu/>},
    {path: 'contact', element: <Contact/>},
    {path:'*', element: <Notfound/>},
  ]}
])

export default function App() {
  return <RouterProvider router={routers}></RouterProvider>
}

