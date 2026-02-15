import { configureStore } from "@reduxjs/toolkit";
import blogReducer from "./reducer";


const store = configureStore({
    reducer: {
        blog: blogReducer
    }
})

export default(store)