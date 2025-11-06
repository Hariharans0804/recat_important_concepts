import React from 'react'
import usePosts from '../store/usePosts'

const Posts = () => {

    const { posts, fetchPosts } = usePosts();

    return (
        <div>
            {posts.length === 0 ? (
                <button onClick={fetchPosts}>Fetch Posts</button>
            ) : (
                posts.map((post) => (
                    <div
                        key={post.id}
                        style={{
                            border: "1px solid black",
                            margin: "10px",
                            padding: "10px"
                        }}
                    >
                        <h2>{post.title}</h2>
                        <p>{post.body}</p>
                    </div>
                ))
            )}
        </div>
    )
}

export default Posts