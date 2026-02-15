import { createBlog } from "./reducer";

export const fetchBlogs = () => (dispatch) => {
  console.log("Loading blogs...");

  setTimeout(() => {
    const fakeData = 
      { id: 1, title: "Redux Basics" }
    

    console.log("Blogs loaded!");
    dispatch(createBlog(fakeData)); 
  }, 2000);
};