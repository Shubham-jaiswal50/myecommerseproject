import { Link } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { useNavigate } from "react-router-dom";

import { FaRegUser } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { useSelector } from "react-redux";

import "../css/topnav.css";

const Topnav = () => {
  const data=useSelector(state=>state.mywislist.task)
  let cartdata=useSelector(state=>state.mywislist.cart)
  console.log(cartdata)


  const navigate=useNavigate()

    return (
        <Navbar
            expand="lg"
            className="top-navbar"   style={{position: "sticky",
              top: "0",
              zIndex: "9999"}}
        >

            <Container fluid>

                {/* Logo / Brand */}
                <Navbar.Brand as={Link} to="home" className="brand">
                    MyStore
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="navbarScroll" />

                <Navbar.Collapse id="navbarScroll">

                    {/* Left Menu */}
                    <Nav className="me-auto">

                        <Nav.Link as={Link} to="home">
                            Home
                        </Nav.Link>

                        <Nav.Link as={Link} to="mens">
                            Mens
                        </Nav.Link>

                        <Nav.Link as={Link} to="women">
                            Women
                        </Nav.Link>

                        <Nav.Link as={Link} to="Kids">
                            Kids
                        </Nav.Link>

                        <NavDropdown
                            title="Link"
                            id="navbarScrollingDropdown"
                        >
                            <NavDropdown.Item>
                                Action
                            </NavDropdown.Item>

                            <NavDropdown.Item>
                                Another action
                            </NavDropdown.Item>

                            <NavDropdown.Divider />

                            <NavDropdown.Item>
                                Something else
                            </NavDropdown.Item>

                        </NavDropdown>

                    </Nav>


                    {/* Search */}
                    <Form className="d-flex search-box">

                        <Form.Control
                            type="search"
                            placeholder="What are you looking for?"
                            className="me-2"
                        />

                        <Button variant="outline-dark">
                            Search
                        </Button>

                    </Form>


                    {/* Right Icons */}
                    <div className="nav-icons">

                        {/* User */}
                        <FaRegUser className="nav-icon" />

                        {/* Wishlist */}
                        <div className="icon-wrapper">
                            <CiHeart className="nav-icon"  onClick={()=>{navigate("/wislist")}}/>
                            <span className="badge-count">{data.length}</span>
                        </div>

                        {/* Cart */}
                        <div className="icon-wrapper">
                            <CiShoppingCart className="nav-icon" onClick={()=>{navigate("/cart")}}  />
                            <span className="badge-count">{cartdata.length}</span>
                        </div>
                        <div className="login">
                        
                        
                        </div>


                    </div>

                </Navbar.Collapse>
                

            </Container>

        </Navbar>
    );
};

export default Topnav;