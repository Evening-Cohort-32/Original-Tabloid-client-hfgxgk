import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Button, Form, FormGroup, Input, Label } from "reactstrap"
import { editPost, getPostById } from "../services/postService.js"
import { getCategories } from "../services/categoryService.js"

export const EditPost = () => {
  const { postId } = useParams()
  const [postToEdit, setPostToEdit] = useState({})
  const [title, setTitle] = useState("")
  const [categoryId, setCategoryId] = useState(0)
  const [headerImage, setHeaderImage] = useState("")
  const [content, setContent] = useState("")
  const [allCategories, setAllCategories] = useState([])
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    getPostById(postId).then(setPostToEdit)
    getCategories().then(setAllCategories)
  }, [])

  useEffect(() => {
    if (postToEdit.title !== undefined) {
      setTitle(postToEdit.title)
      setCategoryId(postToEdit.categoryId)
      setHeaderImage(postToEdit.headerImage)
      setContent(postToEdit.content)
    }
  }, [postToEdit])

  const handleSubmit = (e) => {
    e.preventDefault()
    const editedPost = { ...postToEdit }
    editedPost.title = title
    editedPost.categoryId = categoryId
    editedPost.headerImage = headerImage
    editedPost.content = content

    editPost(editedPost).then((res) => {
      if (res?.errors) {
        setErrors(res.errors)
      } else navigate(`../${editedPost.id}`)
    })
  }

  return (
    <div className="container">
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
          defaultValue={allCategories.find((c) => c.id == categoryId)?.name}
          onChange={(e) => setCategoryId(e.target.value)}
        >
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
      <Button color="danger" onClick={()=>navigate("..")}>Cancel</Button>
      <Button color="primary"onClick={(e)=>handleSubmit(e)}>Save</Button>
    </div>
  )
}
