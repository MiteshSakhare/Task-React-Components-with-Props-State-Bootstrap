import React from 'react';
import { Card, Navbar as BSNavbar, Nav, Container } from 'react-bootstrap';

function App() {
  const homeData = {
    welcomeText: "Welcome to our website! Explore our services and learn more about us.",
    imageUrl: "logo192.png"
  };

  const userData = {
    name: "Mitesh",
    email: "Mitesh@gmail.com",
    role: "React Developer"
  };

  const contactData = {
    phone: "123-456-7890",
    address: "Pune, Maharashtra"
  };

  const serviceData = {
    service1: "Web Development",
    service2: "App Development",
    service3: "UI/UX Design"
  };

  return (
    <div>
      <BSNavbar bg="dark" variant="dark" expand="lg">
        <Container>
          <BSNavbar.Brand href="#">My React App</BSNavbar.Brand>
          <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
          <BSNavbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">About</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
              <Nav.Link href="#">Services</Nav.Link>
            </Nav>
          </BSNavbar.Collapse>
        </Container>
      </BSNavbar>

      <div className="container mt-4">
        <Card>
          <Card.Img variant="top" src={homeData.imageUrl} alt="home" />
          <Card.Body>
            
            <h2>Home</h2>
            <p>{homeData.welcomeText}</p>

            
            <hr />
            <h2>About</h2>
            <p><strong>Name:</strong> {userData.name}</p>
            <p><strong>Email:</strong> {userData.email}</p>
            <p><strong>Role:</strong> {userData.role}</p>

            
            <hr />
            <h2>Contact</h2>
            <p><strong>Phone:</strong> {contactData.phone}</p>
            <p><strong>Address:</strong> {contactData.address}</p>

            
            <hr />
            <h2>Services</h2>
            <ul>
              <li>{serviceData.service1}</li>
              <li>{serviceData.service2}</li>
              <li>{serviceData.service3}</li>
            </ul>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

export default App;
