import { useState, useEffect } from "react"
import { getAllPosts } from "../services/postService.js"
import { Link, useNavigate } from "react-router-dom"
import "./Style/PostList.css"

export const Posts = ({ loggedInUser }) => {
  const [posts, setPosts] = useState([])
  const navigate  = useNavigate()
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
              {loggedInUser.id === post.authorUserId ? (
                <button
                  onClick={() => {
                    navigate(`${post.id}/edit`)
                  }}
                >
                  Edit
                </button>
              ) : (
                ""
              )}
              <br></br>
            </div>
          )
        })}
      </div>
    </>
  )
}
