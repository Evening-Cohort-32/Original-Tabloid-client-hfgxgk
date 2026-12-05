import { Route, Routes } from "react-router-dom"
import { Posts } from "./Posts.jsx"
import { PostDetails } from "./PostDetails.jsx"

export default function ApplicationViews() {
  return (
    <Routes>
      <Route path="/">
        <Route index element={<p>Welcome to Tabloid!</p>} />
      </Route>
      <Route path="/posts">
        <Route index element={<Posts />} />
        <Route path=":postId" element={<PostDetails />} />
      </Route>
      <Route path="*" element={<p>Whoops, nothing here...</p>} />
    </Routes>
  )
}
