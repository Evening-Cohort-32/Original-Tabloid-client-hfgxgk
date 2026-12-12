import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Form, FormGroup, Input, Label } from "reactstrap"
import { createComment } from "../../services/commentService.js"

export const AddComment = () => {
  const { postId } = useParams()
  const [subject, setSubject] = useState("")
  const [content, setContent] = useState("")
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  const postComment = (e) => {
    e.preventDefault()
    const newComment = {
      postId,
      subject,
      content,
    }

    createComment(newComment).then((res) => {
      if (res.errors) {
        setErrors(res.errors)
      } else {
        navigate(`../${postId}/comments`)
      }
    })
  }

  return (
    <div className="container">
      <Form>
        <FormGroup>
          <Label>Subject</Label>
          <Input
            type="text"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value)
            }}
          />
        </FormGroup>
        <FormGroup>
          <Label>Comment Content</Label>
          <Input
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

        <button
          onClick={(e) => {
            postComment(e)
          }}
        >
          Save
        </button>
      </Form>
    </div>
  )
}
