import "./Style/ViewComments.css"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getPostComments } from "../services/commentService.js"
import { getPostById } from "../services/postService.js"

export const ViewComments = () => {
  const { postId } = useParams()
  const [comments, setComments] = useState([])
  const [post, setPost] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    getPostComments(postId).then(setComments)
    getPostById(postId).then(setPost)
  }, [])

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
            )
          })
        ) : (
          <h3>"No comments...yet"</h3>
        )}
      </div>
    </div>
  )
}
