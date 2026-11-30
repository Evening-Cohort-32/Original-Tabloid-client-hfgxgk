import { NavLink as RRNavLink } from "react-router-dom";
import { Navbar, NavbarBrand } from "reactstrap";

export default function NavBar() {
  return (
    <div>
      <Navbar color="light" light fixed="true" expand="lg">
        <NavbarBrand className="mr-auto" tag={RRNavLink} to="/">
          ✍️ Tabloid
        </NavbarBrand>
      </Navbar>
    </div>
  );
}
