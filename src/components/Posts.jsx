import { useState, useEffect } from "react"
import { getAllPosts } from "../services/postService.js"
import { Link } from "react-router-dom"

export const Posts = () => {
  const [posts, setPosts] = useState([])

  const getAndSetPosts = () => {
    getAllPosts().then((postsArray) => setPosts(postsArray))
  }

  useEffect(() => {
    getAndSetPosts()
  }, [])

  return (
    <>
      <h2>Posts</h2>
      <div className="postCollection">
        {posts.map((post) => {
          return (
            <div key={post.id}>
              <p>
                <Link to={`/posts/${post.id}`}>
                  <b>{post.title}</b>
                </Link>
              </p>
              <p>by {post.authorUser.fullName}</p>
              <p>Category: {post.categoryId}</p>
              <br></br>
            </div>
          )
        })}
      </div>
    </>
  )
}
