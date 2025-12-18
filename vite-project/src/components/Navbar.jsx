import { Container, Nav, Navbar as BootstrapNavbar } from "react-bootstrap";

function Navbar() {
  const scroolToSection = (sectionId) => {
    // We define a function called scroolToSection to get the section id like paramater and scrool to that section if this section is available
    const element = document.getElementById(sectionId); // We find section id that it defined
    if (element) {
      // if section element founded and it is not null the system scrool smoothly to this section
      element.scrollIntoView({ behavior: "smooth" }); // That's the smoothly scrool
    }
  };

  return (
    <BootstrapNavbar
      bg="dark"
      variant="dark"
      expand="lg"
      fixed="top"
      className="shadow"
      style={{ backgroundColor: "#000 !important" }}
    >
      <Container>
        <BootstrapNavbar.Brand
          href="#home"
          onClick={() => scroolToSection("home")}
          style={{ cursor: "pointer" }}
        >
          <img
            src="/Images/Ocean_Academy_High_School_logo.png"
            alt="Ocean Academy High School"
            height="50"
            className="d-inline-block align-top"
          />
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />

        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link onClick={() => scroolToSection("home")}>Home</Nav.Link>
            <Nav.Link onClick={() => scroolToSection("admissions")}>
              Admissions
            </Nav.Link>
            <Nav.Link onClick={() => scroolToSection("academics")}>
              Academics
            </Nav.Link>
            <Nav.Link onClick={() => scroolToSection("contact")}>
              Contact Us
            </Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
  // We came until the return of the Navbar.jsx file and you'll contineu to this file from here
}

export default Navbar;
