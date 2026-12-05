import { Route, Routes } from "react-router-dom";
import { Posts } from "./Posts.jsx";
import { UserProfiles } from "./UserProfiles.jsx";

export default function ApplicationViews() {
  return (
    <Routes>
      <Route path="/">
        <Route index element={<p>Welcome to Tabloid!</p>} />
      </Route>
      <Route path="/posts" element={<Posts />} />
      <Route path="/userProfiles" element={<UserProfiles />} />
      <Route path="*" element={<p>Whoops, nothing here...</p>} />
    </Routes>
  );
}
