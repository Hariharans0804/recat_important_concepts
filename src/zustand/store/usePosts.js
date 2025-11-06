import { create } from "zustand";

const usePosts = create((set) => ({
    posts: [],
    fetchPosts: async () => {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();
        set({ posts: data });
    },
}));

export default usePosts;
