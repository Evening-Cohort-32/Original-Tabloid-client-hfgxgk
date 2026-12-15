import { useEffect, useState } from "react"
import { Button, Form, FormGroup, Input, Label } from "reactstrap"
import { getCategories } from "../services/categoryService.js"
import { savePost } from "../services/postService.js"
import { useNavigate } from "react-router-dom"

export const CreatePost = () => {
  const [title, setTitle] = useState("")
  const [categoryId, setCategoryId] = useState(0)
  const [headerImage, setHeaderImage] = useState("")
  const [content, setContent] = useState("")
  const [allCategories, setAllCategories] = useState([])
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    getCategories().then(setAllCategories)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const newPost = {
      title,
      categoryId,
      headerImage,
      content,
    }
    savePost(newPost).then((res) => {
      if (res.errors) {
        setErrors(res.errors)
      } else navigate(`/posts/${res.post.id}`)
    })
  }

  return (
    <div className="container">
      <Form>
        <FormGroup>
          <Label>Title</Label>
          <Input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </FormGroup>
        <FormGroup>
          <Label>Category</Label>
          <Input
            type="select"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="">Select Category</option>
            {allCategories.map((c) => {
              return (
                <option value={c.id} key={c.id}>
                  {c.name}
                </option>
              )
            })}
          </Input>
        </FormGroup>
        <FormGroup>
          <Label>Header Image</Label>
          <Input
            type="text"
            value={headerImage}
            placeholder="Enter Image URL Here..."
            onChange={(e) => setHeaderImage(e.target.value)}
          />
        </FormGroup>
        <FormGroup>
          <Label>Content</Label>
          <Input
            type="textarea"
            rows={10}
            cols={50}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </FormGroup>

        <div style={{ color: "red" }}>
          {Object.keys(errors).map((key) => (
            <p key={key}>
              {key}: {errors[key].join(",")}
            </p>
          ))}
        </div>

        <Button color="primary" onClick={(e) => handleSubmit(e)}>
          Save
        </Button>
      </Form>
    </div>
  )
}
