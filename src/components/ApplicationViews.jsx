import { Route, Routes } from "react-router-dom";
import { Posts } from "./Posts.jsx";
import { PostDetails } from "./PostDetails.jsx";
import { AuthorizedRoute } from "./auth/AuthorizedRoute.jsx";
import { Login } from "./auth/Login.jsx";
import { UserProfiles } from "./UserProfiles.jsx";
import { ProfileDetails } from "./ProfileDetails.jsx";
import { EditUserProfile } from "./EditUserProfile.jsx";
import { AddComment } from "./Comments/AddComment.jsx";
import { ViewComments } from "./Comments/ViewComments.jsx";
import { EditComment } from "./Comments/EditComment.jsx";
import { Register } from "./auth/Register.jsx";
import { CreatePost } from "./CreatePost.jsx";
import { EditPost } from "./EditPost.jsx";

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
      <Route path="posts">
        <Route
          index
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <Posts loggedInUser={loggedInUser} />
            </AuthorizedRoute>
          }
        />
        <Route
          path=":postId"
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <PostDetails loggedInUser={loggedInUser} />
            </AuthorizedRoute>
          }
        />
        <Route
          path="create"
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <CreatePost />
            </AuthorizedRoute>
          }
        />
        <Route
          path=":postId/edit"
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <EditPost />
            </AuthorizedRoute>
          }
        />

        <Route
          path=":postId/comments"
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <ViewComments loggedInUser={loggedInUser} />
            </AuthorizedRoute>
          }
        />
        <Route
          path=":postId/addComment"
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <AddComment />
            </AuthorizedRoute>
          }
        />
      </Route>
      <Route
        path="editComment/:commentId"
        element={
          <AuthorizedRoute loggedInUser={loggedInUser}>
            <EditComment />
          </AuthorizedRoute>
        }
      />
      <Route
        path="/login"
        element={<Login setLoggedInUser={setLoggedInUser} />}
      />

      <Route
        path="/register"
        element={<Register setLoggedInUser={setLoggedInUser} />}
      />

      <Route path="/userProfiles">
        <Route
          index
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <UserProfiles />
            </AuthorizedRoute>
          }
        />
        <Route
          path=":userProfileId"
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <ProfileDetails />
            </AuthorizedRoute>
          }
        />
        <Route
          path=":userProfileId/edit"
          element={
            <AuthorizedRoute loggedInUser={loggedInUser}>
              <EditUserProfile />
            </AuthorizedRoute>
          }
        />
      </Route>

      <Route path="*" element={<p>Whoops, nothing here...</p>} />
    </Routes>
  );
}
