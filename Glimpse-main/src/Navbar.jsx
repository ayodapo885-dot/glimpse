import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom'
import img1 from './assets/logo.png'
import './App.css'


function Navbarcomp() {
  return (
    <Navbar expand="lg" className="grad" style={{maxHeight:'15vh'}} fixed='top' >
     
      <Container>
        <Navbar.Brand> <div style={{color:'white'}}><img src={img1} alt="img" className='image' /> glimps of paradise </div></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav  variant="pills" defaultActiveKey="/home" className="ms-auto">
            <Nav.Link href='/home'><Link to='/' style={{color: 'white', fontWeight: '500',textDecoration:'none'}} className='nav' >Home</Link></Nav.Link>
            <Nav.Link eventKey={1}><Link to='about' style={{color: 'white', fontWeight: '500',textDecoration:'none'}} className='nav'>About</Link></Nav.Link>
             <Nav.Link eventKey={2}
             ><Link to='service' style={{color: 'white', fontWeight: '500',textDecoration:'none'}} className='nav'>Service</Link></Nav.Link>
              <Nav.Link eventKey={3}><Link to='contact' style={{color: 'white', fontWeight: '500',textDecoration:'none'}} className='nav'>Contact Us</Link></Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navbarcomp;