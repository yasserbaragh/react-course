import React from 'react'
import DeletePost from './DeletePost'

export default function PostsList({ posts }) {
   
    

    return (
        <div className="list-panel">
            <h2>Posts ({posts.length})</h2>
            <div className="posts-list">
                {posts.map((post) => (
                    <div
                        key={post.id}
                        className={
                            'post-item' +
                            (post.id === selectedPostId ? ' post-item--selected' : '')
                        }
                    >
                        <div className="post-header">
                            <h3>{post.title}</h3>
                            <div className="post-actions">
                                {/* <button type="button" onClick={() => handleEdit(post)}>
                                    Edit
                                </button> */}
                               <DeletePost post={post}/>
                            </div>
                        </div>
                        <p className="post-body">{post.body}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
