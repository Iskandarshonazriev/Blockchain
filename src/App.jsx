
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Layout from './components/Layout'
import NFTCrud from './page/NFTCrud'
import User from './page/User'
import Privacy from './page/Privacy'
import Create from './page/Create'

function App() {
  const route = createBrowserRouter(
    [
      {
        path: "/",
        element: <Layout />,
        children:[
          {
            index:true,
            element: <Home />,
          },
          {
            path: "/nft-crud",
            element: <NFTCrud />,
          },
          {
            path: "/user",
            element: <User />,
          },
          {
            path: "/privacy",
            element: <Privacy />,
          },
          {
            path: "/create",
            element: <Create />,
          },
          
        ]
      },
     
    ]
  )
  return <RouterProvider router={route} />
}

export default App
