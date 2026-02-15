import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    blogs: [{
        title: "",
        likes: 0
    }]
}


const blogSlice = createSlice({
    name: "blog",
    initialState,
    reducers: {
        getBlogs: (state, action) => {
            state.blogs = action.payload
        },
        createBlog: (state, action) => {
            state.blogs = [...state.blogs, action.payload]
        },
        deleteBlog: (state, action) => {
            state.blogs = state.blogs.filter(blog => blog.title !== action.payload)
        },
        
    }
})

export const { getBlogs, createBlog, deleteBlog } = blogSlice.actions
export default blogSlice.reducer