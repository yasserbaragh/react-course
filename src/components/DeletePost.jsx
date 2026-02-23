import React from 'react'
import { api } from '../helpers/data'
function handleDelete(postId) {
    fetch(api + postId, {
        method: 'DELETE',
    })
        .then(() => {
            setPosts((oldPosts) => oldPosts.filter((p) => p.id !== postId))
            if (selectedPostId === postId) {
                setSelectedPostId(null)
            }
            setRefreshToggle((t) => !t)
        })
        .catch((err) => {
            console.error('Error deleting post', err)
        })
}


export default function DeletePost({post}) {
    return (
        <button
            type="button"
            className="danger"
            onClick={() => handleDelete(post.id)}
        >
            Delete
        </button>
    )
}
