import { CircleDollarSign, User, Heart } from "lucide-react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

function Header(props) {
  function formatNumber(num) {
    if (num >= 1_000_000_000_000) {
      return (num / 1_000_000_000_000).toFixed(2) + " T";
    } else if (num >= 1_000_000_000) {
      return (num / 1_000_000_000).toFixed(2) + " B";
    } else if (num >= 1_000_000) {
      return (num / 1_000_000).toFixed(2) + " M";
    } else if (num >= 1_000) {
      return (num / 1_000).toFixed(2) + " K";
    } else {
      return num.toString();
    }
  }
  return (
    <Navbar expand="md" className="bg-body-tertiary position-sticky top-0 z-3">
      <Container fluid>
        <Navbar.Brand href="#">
          User <span style={{ color: "orange" }}>Profile</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="ms-auto my-2 my-lg-0" navbarScroll>
            <Nav.Link>
              <User color="#006eff" />{" "}
              <sup style={{ color: "#0400ff", fontWeight: 600 }}>
                {props.followers}
              </sup>
            </Nav.Link>
            <Nav.Link>
              <CircleDollarSign color="#d40633" />
              <sup
                style={{ color: "#f32400", fontWeight: 600 }}
                className="m-2"
              >
                {formatNumber(props.income)}
              </sup>
            </Nav.Link>
            <Nav.Link>
              <Heart color="#00882d" />
              <sup
                style={{ color: "#34b46d", fontWeight: 600 }}
                className="m-2"
              >
                {props.loveReact}
              </sup>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
