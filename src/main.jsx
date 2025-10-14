import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Root from './Components/Root/Root'
import Host from './Components/Navbar/Pages/Host'
import About from './Components/Navbar/Pages/About'
import Blog from './Components/Navbar/Pages/Blog'
import Contact from './Components/Navbar/Pages/Contact'
import Podcast from './Components/Navbar/Pages/Podcast'
import Home from './Components/Navbar/Pages/Home'
import { Suspense } from 'react'
import Error from './Components/ErrorPage/Error'
import SingleEpisode from './Components/Single/SingleEpisode'
import SignUp from './Components/Register/SignUp'
import Login from './Components/LoginPage/Login'

const handelPromise = fetch('../Information.json').then((res) => res.json())
const handelPodcast = fetch('../Podcast.json').then((res) => res.json())
const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<p>Loading ...</p>}>
            <Home handelPromise={handelPromise}></Home>
          </Suspense>
        ),

        // loader:()=>fetch('./Information.json').then(res=>res.json()),
      },
      { path: 'Home', Component: Home },
      { path: 'Host', Component: Host },
      { path: 'About', Component: About },
      { path: 'Blog', Component: Blog },
      {
        path: 'Podcast',
        element: (
          <Suspense fallback={<p>via data astese...</p>}>
            <Podcast handelPodcast={handelPodcast}></Podcast>
          </Suspense>
        ),
      },
      { path: 'Contact', Component: Contact },
      { path: 'SingleEpisode', Component: SingleEpisode },
      { path: "SignUp", Component: SignUp },
      {path:"Login",Component:Login}

    ],
  },
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
)
