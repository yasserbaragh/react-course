import React from 'react'

export default function AddPost() {
    return (
        <div className="layout">
            <div className="form-panel">
                <h2>{mode === 'edit' ? 'Edit Post' : 'Add New Post'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="field">
                        <label>Title</label>
                        <input
                            value={titleInput}
                            onChange={(e) => setTitleInput(e.target.value)}
                            placeholder="Post title"
                        />
                    </div>
                    <div className="field">
                        <label>Body</label>
                        <textarea
                            rows={4}
                            value={bodyInput}
                            onChange={(e) => setBodyInput(e.target.value)}
                            placeholder="Post body"
                        />
                    </div>
                    <div className="buttons">
                        <button type="submit">
                            {mode === 'edit' ? 'Save Changes' : 'Create Post'}
                        </button>
                        <button type="button" onClick={handleClearForm}>
                            Clear
                        </button>
                        <button
                            type="button"
                            onClick={() => setRefreshToggle((t) => !t)}
                        >
                            Refetch Posts
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
