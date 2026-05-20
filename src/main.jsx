import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './components/Root/Root.jsx'
import Home from './components/Home/Home.jsx'
import Post from './components/Post/Post.jsx'
import Users from './components/Users/Users.jsx'
import Photos from './components/Photos/Photos.jsx'
import Comments from './components/Comments/Comments.jsx'
import CommentDetails from './components/Comments/CommentDetails.jsx'
import UserDetails from './components/Users/UserDetails.jsx'
import PostDetails from './components/Post/PostDetails.jsx'

const postPromise = fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json())

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      {
        path: 'posts',
        element:
          <Suspense fallback={<span className="loading loading-spinner text-primary"></span>}>
            <Post postPromise={postPromise}></Post>
          </Suspense>
      },
      {
        path: "posts/:postId",
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: PostDetails
      },
      {
        path: "users",
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component: Users
      },
      {
        path: "users/:userId",
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserDetails,
      },
      {
        path: 'photos',
        loader: () => fetch('https://jsonplaceholder.typicode.com/photos'),
        Component: Photos,
      },

      {
        path: "comments",
        loader: () => fetch("https://jsonplaceholder.typicode.com/comments"),
        Component: Comments
      },
      {
        path: "comments/:commentId",
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/comments/${params.commentId}`),
        Component: CommentDetails,
      },

    ]
  },
  {
    path: '*',
    element: <div><h1>Not found : 404 </h1></div>
  }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
