import { Container, Nav, Navbar } from "react-bootstrap"
import { NavLink } from "react-router"
import { useSelector } from "react-redux"

const Header = () => {

const preferiti = useSelector((state) => state.preferred.preferred)
    return (
        <>

            <Navbar className="bg-dark" data-bs-theme="dark">
                <Container fluid >
                    <Navbar.Brand href="#home">Remote Jobs</Navbar.Brand>
                    <Nav>
                        <Nav.Link as={NavLink} to='/'>Cerca</Nav.Link>
                         <Nav.Link as={NavLink} to='/preferred'>Preferiti ({preferiti.length})</Nav.Link>
                    </Nav>
                </Container>
            </Navbar>



        </>


    )
}

export default Header 