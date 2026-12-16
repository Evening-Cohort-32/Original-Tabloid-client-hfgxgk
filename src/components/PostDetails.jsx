import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import {
  approvePost,
  getPostById,
  removePost,
} from "../services/postService.js"
import "./Style/PostDetails.css"
import { PostReadTime } from "./PostReadTime.jsx"

export const PostDetails = ({ loggedInUser }) => {
  const { postId } = useParams()
  const [post, setPost] = useState({})
  const navigate = useNavigate()
  const dialogRef = useRef(null)

  useEffect(() => {
    getPostById(postId).then(setPost)
  }, [])

  const openConfirm = () => {
    dialogRef.current?.showModal()
  }

  const closeConfirm = () => {
    dialogRef.current?.close()
  }

  const handleRemove = () => {
    removePost(postId).then(() => {
      closeConfirm()
      navigate("..")
    })
  }

  const handleApprove = () => {
    approvePost(postId).then(() => {
      getPostById(postId).then(setPost)
    })
  }

  return (
    <div className="container">
      {post.headerImage ? (
        <div className="image-container">
          <img src={post.headerImage} />
        </div>
      ) : (
        ""
      )}
      <div className="post-body">
        <h1 className="title">{post.title}</h1>
        <h2 className="category">{post.category?.name}</h2>

        <div className="details">
          <h3>{post.authorUser?.userName}</h3>
          <h3>
            {new Date(post.publicationDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </h3>
        </div>
        <h4 className="readTime">{PostReadTime(post)}</h4>
        <h3 className="body">{post.content}</h3>
      </div>
      <div className="bottomPost">
        <div className="comment-buttons">
          <button className="comments" onClick={() => navigate("comments")}>
            View Comments
          </button>
          <button className="addComment" onClick={() => navigate("addComment")}>
            Add Comment
          </button>
          {loggedInUser?.roles?.includes("Admin") && post.approved !== true && (
            <button onClick={handleApprove}>Approve</button>
          )}
        </div>
        <div>
          <button onClick={() => openConfirm()}>🗑️Delete</button>
        </div>
      </div>
      <dialog ref={dialogRef} className="confirm-dialog">
        <h3>Confirm Delete</h3>
        <p>Are you sure you want to delete this post?</p>
        <button onClick={() => closeConfirm()}>Cancel</button>
        <button onClick={() => handleRemove()}>Confirm</button>
      </dialog>
    </div>
  )
}
