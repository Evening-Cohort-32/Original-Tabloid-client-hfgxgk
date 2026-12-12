import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { FormGroup, Label, Form } from "reactstrap"
import {
  getCommentById,
  saveCommentEdit,
} from "../../services/commentService.js"

export const EditComment = () => {
  const { commentId } = useParams()
  const [comment, setComment] = useState({})
  const [subject, setSubject] = useState("")
  const [content, setContent] = useState("")
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    getCommentById(commentId).then(setComment)
  }, [])

  useEffect(() => {
    setSubject(comment.subject ?? "")
    setContent(comment.content ?? "")
  }, [comment])

  const saveEdit = (e) => {
    e.preventDefault()

    const editedComment = { ...comment }
    editedComment.subject = subject
    editedComment.content = content
    saveCommentEdit(editedComment).then((res) => {
      if (res?.errors) {
        setErrors(res.errors)
      } else {
        navigate(`/posts/${comment.postId}/comments`)
      }
    })
  }

  const cancelEdit = (e) => {
    e.preventDefault()
    navigate(`/posts/${comment.postId}/comments`)
  }

  return (
    <div className="container">
      <Form>
        <FormGroup>
          <Label>Subject</Label>
          <input
            type="text"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value)
            }}
          />
        </FormGroup>
        <FormGroup>
          <Label>Content</Label>
          <input
            type="text"
            value={content}
            onChange={(e) => {
              setContent(e.target.value)
            }}
          />
        </FormGroup>
        <div style={{ color: "red" }}>
          {Object.keys(errors).map((key) => (
            <p key={key}>
              {key}: {errors[key].join(",")}
            </p>
          ))}
        </div>

        <button onClick={(e) => cancelEdit(e)}>Cancel</button>
        <button onClick={(e) => saveEdit(e)}>Save</button>
      </Form>
    </div>
  )
}
