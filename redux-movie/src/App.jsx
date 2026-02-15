import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { connect } from 'react-redux'
import { addPosts, deletePost, editPost } from './redux/actions/action'


const mapStateToProps = (state) => {
  return {
    posts: state.posts
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    addArticle: (post) => dispatch(addPosts(post)),
    removeArticle: (id) => dispatch(deletePost(id)),
    editArticle: (post) => dispatch(editPost(post))
  }
}

function App(props) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('');
  const [editedData, setEditedData] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    props.addArticle({
      id: Date.now(),
      title,
      content
    })
  }

  const deleteP = (id) => {
    props.removeArticle(id)
  }

  return (
    <div className="app-container">
      <form className="post-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Add a Post</h2>
        <div className="form-group">
          <label htmlFor="Title">Title</label>
          <input type="text" name="title" id="title" onChange={e => setTitle(e.target.value)} />
        </div>
        <div className="form-group">
          <label htmlFor="Content">Content:</label>
          <textarea name="content" id="content" cols="30" rows="5" onChange={e => setContent(e.target.value)} />
        </div>
        <div className="form-group">
          <input className="submit-btn" type="submit" value="Add" />
        </div>
      </form>

      <div className="posts-grid">
        {props.posts.map((post) => (
          <div className="post-card" key={post?.id}>
            <h3 className="post-title">{post?.title}</h3>
            <p className="post-content">{post?.content}</p>
            <button onClick={() => setEditedData(post)}>edit</button>
            {editedData && (
              <form onSubmit={(e) => {e.preventDefault(); props.editArticle(editedData); setEditedData(null)}}>
                <div className="form-group">
                  <label htmlFor="Title">Title</label>
                  <input type="text" name="title" id="title" value={editedData.title} onChange={e => setEditedData({...editedData, title: e.target.value})} />
                </div>
                <div className="form-group">
                  <label htmlFor="Content">Content:</label>
                  <textarea name="content" id="content" cols="30" rows="5" value={editedData.content} onChange={e => setEditedData({...editedData, content: e.target.value})} />
                </div>
                <div className="form-group">
                  <input className="submit-btn" type="submit" value="Add" />
                </div>
              </form>
            )}
            <button onClick={() => deleteP(post.id)}>delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default connect(mapStateToProps, mapDispatchToProps)(App)
