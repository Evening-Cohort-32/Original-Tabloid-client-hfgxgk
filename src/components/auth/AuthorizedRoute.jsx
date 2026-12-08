import { Navigate } from "react-router-dom";

export const AuthorizedRoute = ({ children, loggedInUser }) => {
  if (loggedInUser) {
    return children;
  }
  return <Navigate to="/login" />;
};
