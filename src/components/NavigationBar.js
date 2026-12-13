import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./NavigationBar.css";

const NavigationBar = () => {
    return (
        <Navbar expand= "lg" className="custom-navbar">
            <Container fluid>
                <Navbar.Brand as={Link} to="/" className="navlogo">
                Purnima
                </Navbar.Brand>
                
                <Navbar.Toggle aria-controls= "basic-navbar-nav"/>
                <Navbar.Collapse id= "basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        <Nav.Link as={Link} to="/projects">Projects</Nav.Link>
                        <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default NavigationBar;