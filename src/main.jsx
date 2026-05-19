import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './components/Root/Root.jsx'
import Home from './components/Home/Home.jsx'
import Post from './components/Post/Post.jsx'
import Users from './components/Users/Users.jsx'

const postPromise = fetch('https://jsonplaceholder.typicode.com/posts').then(res=>res.json())

const router = createBrowserRouter([
  {path:"/",
   Component:Root,
   children:[
    {index:true, Component:Home},
    {path:'post',
      element:
      <Suspense fallback={<span className="loading loading-spinner text-primary"></span>}>
        <Post postPromise={postPromise}></Post>
      </Suspense>
    },
    {path:"users", 
      loader : ()=>fetch ('https://jsonplaceholder.typicode.com/users'),
      Component:Users}
   ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
