import { Link, NavLink as RRNavLink, useNavigate } from "react-router-dom";
import { Button, Navbar, NavbarBrand } from "reactstrap";
import { logout } from "../services/authService";

export default function NavBar({ loggedInUser, setLoggedInUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout().then(() => {
      setLoggedInUser(null);
      navigate("/login");
    });
  };

  return (
    <div>
      <Navbar color="light" light fixed="true" expand="lg">
        <NavbarBrand className="mr-auto" tag={RRNavLink} to="/">
          ✍️ Tabloid
        </NavbarBrand>
        <ul>
          <li>
            <Link to="/posts">Posts</Link>
          </li>
          <li>
            <Link to="/userProfiles">User Profiles</Link>
          </li>
          <li>
            <Link to="posts/create">Create Post</Link>
          </li>
        </ul>
        {loggedInUser && (
          <Button color="primary" onClick={handleLogout}>
            Logout
          </Button>
        )}
      </Navbar>
    </div>
  );
}
