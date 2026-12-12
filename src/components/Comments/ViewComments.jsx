import "../Style/ViewComments.css"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import {
  deleteComment,
  getPostComments,
} from "../../services/commentService.js"
import { getPostById } from "../../services/postService.js"
import { useRef } from "react"

export const ViewComments = ({ loggedInUser }) => {
  const { postId } = useParams()
  const [comments, setComments] = useState([])
  const [post, setPost] = useState({})
  const navigate = useNavigate()
  const dialogRef = useRef(null)
  const [selectedComment, setSelectedComment] = useState(0)

  useEffect(() => {
    getPostComments(postId).then(setComments)
    getPostById(postId).then(setPost)
  }, [])

  const openConfirm = (commentId) => {
    setSelectedComment(commentId)
    dialogRef.current?.showModal()
  }
  const closeConfirm = () => dialogRef.current?.close()

  const handleRemove = () => {
    deleteComment(selectedComment).then(() =>
      getPostComments(postId).then(setComments),
    )
    closeConfirm()
  }

  return (
    <div className="container">
      <button className="button-back" onClick={() => navigate(`../${postId}`)}>
        ⬅️Back to post
      </button>
      <h3 className="title">{post.title}</h3>
      <div className="comment-container">
        {comments != 0 ? (
          comments.map((comment) => {
            return (
              <div className="comment" key={comment.id}>
                <div className="comment-details">
                  <div className="comment-top">
                    <h4 className="author">{comment.authorUser.userName}</h4>
                    <h4 className="date">
                      {new Date(comment.creationDate).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}
                    </h4>
                  </div>
                  <h3 className="subject">{comment.subject}</h3>
                  <h4 className="content">{comment.content}</h4>
                </div>
                {loggedInUser.id == comment.authorUser.id ? (
                  <div className="comment-buttons">
                    <button onClick={() => openConfirm(comment.id)}>🗑️</button>
                    <button
                      onClick={() => navigate(`/editComment/${comment.id}`)}
                    >
                      Edit
                    </button>
                  </div>
                ) : (
                  ""
                )}
              </div>
            )
          })
        ) : (
          <h3>"No comments...yet"</h3>
        )}
      </div>
      <dialog ref={dialogRef} className="confirm-dialog">
        <h3>Confirm Delete</h3>
        <p>Are you sure you want to delete this comment?</p>
        <div className="dialog-actions">
          <button onClick={closeConfirm}>cancel</button>
          <button onClick={() => handleRemove()} className="danger">
            Confirm
          </button>
        </div>
      </dialog>
    </div>
  )
}
