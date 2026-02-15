import { ADD_ARTICLE, DELETE_ARTICLE, EDIT } from "../constants/actionTypes";

const initialState = {
    posts: [
        {
            id: 1,
            title: 'my first post',
            content: 'my first content'
        }
    ]
}

function rootReducer(state = initialState, action) {
    switch (action.type) {
        case ADD_ARTICLE:
            return {
                posts: [...state.posts, action.payload]
            }
        case DELETE_ARTICLE:
            return {
                posts: state.posts.filter((p) => p.id !== action.payload)
            }
        case EDIT:
            return {
                posts: state.posts.map((post) => post.id === action.payload.id ? {...post, ...action.payload} : post)
            }
        default:
            return state
    }
}

export default rootReducer;