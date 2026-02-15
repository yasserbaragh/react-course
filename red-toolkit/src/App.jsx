import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createSelector } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { createBlog, deleteBlog } from './reducer'
import { fetchBlogs } from './thunk'

function App() {
  const getBlogs = createSelector(
    [(state) => state.blog.blogs],
    (blogs) => blogs
  );

  const dispatch = useDispatch()

  const addBlog = () => {
    dispatch(createBlog({ title: `New Blog Post ${Date.now()}`, likes: 0 }));
  }

  const deletee = (title) => {
    
    dispatch(deleteBlog(title))
  }
  const blogs = useSelector(state => state.blog.blogs)
  return (
    <>
     <button onClick={addBlog}>Add Blog</button>
     
     <button onClick={() => dispatch(fetchBlogs())}>thunk Blog</button>
      {blogs && blogs.length > 0 && blogs.map(blog => (
        <div>
          {blog.title}
          <button onClick={() => deletee(blog.title)}>delete</button>
        </div>
      ))}
    </>
  )
}

export default App
