import { Route, Routes } from "react-router-dom"
import { Posts } from "./Posts.jsx"
import { PostDetails } from "./PostDetails.jsx"
import { AuthorizedRoute } from "./auth/AuthorizedRoute.jsx"
import { Login } from "./auth/Login.jsx"
import { UserProfiles } from "./UserProfiles.jsx"
import { ViewComments } from "./ViewComments.jsx"

export default function ApplicationViews({ loggedInUser, setLoggedInUser }) {
  return (
    <Routes>
      <Route path="/">
        <Route
          index
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <p>Welcome to Tabloid!</p>
            </AuthorizedRoute>
          }
        />
      </Route>
      <Route path="/posts">
        <Route
          index
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <Posts />
            </AuthorizedRoute>
          }
        />
        <Route
          path=":postId"
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <PostDetails />
            </AuthorizedRoute>
          }
        />
        <Route
          path=":postId/comments"
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <ViewComments />
            </AuthorizedRoute>
          }
        />
      </Route>
      <Route
        path="/login"
        element={<Login setLoggedInUser={setLoggedInUser} />}
      />
      <Route path="/userProfiles" element={<UserProfiles />} />
      <Route path="*" element={<p>Whoops, nothing here...</p>} />
    </Routes>
  )
}
