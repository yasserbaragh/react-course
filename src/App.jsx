import { useEffect, useState } from 'react'
import './App.css'
import PostList from '../../bestPractices2/src/components/PostList'
import AddPost from './components/AddPost'
import { api } from './helpers/data'
import { fetchData } from './helpers/functions'


function App() {
  const [posts, setPosts] = useState([])
  const [selectedPostId, setSelectedPostId] = useState(null)
  const [titleInput, setTitleInput] = useState('')
  const [bodyInput, setBodyInput] = useState('')
  const [mode, setMode] = useState('create')
  const [refreshToggle, setRefreshToggle] = useState(false)
  const [loadedOnce, setLoadedOnce] = useState(false)

  async function fetchPosts() {
    const resp = await fetchData()
    setPosts(resp)
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  useEffect(() => {
    if (loadedOnce) {
      fetchPosts()
    }
  }, [refreshToggle, loadedOnce])



  useEffect(() => {
    if (selectedPostId != null) {
      const current = posts.find((p) => p.id === selectedPostId)
      if (current) {
        setTitleInput(current.title)
        setBodyInput(current.body)
        setMode('edit')
      }
    } else {
      setTitleInput('')
      setBodyInput('')
      setMode('create')
    }
  }, [selectedPostId, posts])



  function handleSubmit(e) {
    e.preventDefault()

    if (!titleInput || !bodyInput) {
      return
    }

    if (mode === 'edit' && selectedPostId != null) {
      fetch('https://jsonplaceholder.typicode.com/posts/' + selectedPostId, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: selectedPostId,
          title: titleInput,
          body: bodyInput,
          userId: 1,
        }),
      })
        .then((res) => res.json())
        .then((updated) => {
          setPosts((oldPosts) =>
            oldPosts.map((p) => (p.id === selectedPostId ? updated : p)),
          )
          setSelectedPostId(null)
          setMode('create')
          setTitleInput('')
          setBodyInput('')
          setRefreshToggle((t) => !t)
        })
        .catch((err) => {
          console.error('Error updating post', err)
        })
    } else {
      fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: titleInput,
          body: bodyInput,
          userId: 1,
        }),
      })
        .then((res) => res.json())
        .then((created) => {
          const newPost = {
            id: created.id || Math.random(),
            title: created.title,
            body: created.body,
            userId: created.userId ?? 1,
          }
          setPosts((oldPosts) => [newPost, ...oldPosts])
          setTitleInput('')
          setBodyInput('')
          setRefreshToggle((t) => !t)
        })
        .catch((err) => {
          console.error('Error creating post', err)
        })
    }
  }

  function handleEdit(post) {
    setSelectedPostId(post.id)
  }



  function handleClearForm() {
    setSelectedPostId(null)
    setTitleInput('')
    setBodyInput('')
    setMode('create')
  }

  return (
    <div className="app">


      <AddPost posts={posts} setPosts={setPosts}/>

        <PostList posts={posts} />

      </div>
  )
}

export default App
