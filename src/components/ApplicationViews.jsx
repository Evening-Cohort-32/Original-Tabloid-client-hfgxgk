import { Route, Routes } from "react-router-dom";

export default function ApplicationViews() {
  return (
    <Routes>
      <Route path="/">
        <Route index element={<p>Welcome to Tabloid!</p>} />
      </Route>
      <Route path="*" element={<p>Whoops, nothing here...</p>} />
    </Routes>
  );
}
