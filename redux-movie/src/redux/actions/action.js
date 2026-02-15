import { ADD_ARTICLE, DELETE_ARTICLE, EDIT } from "../constants/actionTypes"



export const addPosts = (payload) => ({
    type: ADD_ARTICLE,
    payload
})


export const deletePost = (payload) => ({
    type: DELETE_ARTICLE,
    payload
})

export const editPost = (payload) => ({
    type: EDIT,
    payload
})