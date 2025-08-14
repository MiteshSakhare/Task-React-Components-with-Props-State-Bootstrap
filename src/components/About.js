import React from 'react';
import { Card } from 'react-bootstrap';

function About({ userData }) {
  return (
    <div className="mb-4">
      <h2>About</h2>
      <Card>
        <Card.Img 
          variant="top"  
          alt="about" 
        />
        <Card.Body>
          <Card.Title>{userData.name}</Card.Title>
          <Card.Text>
            <strong>Email:</strong> {userData.email} <br />
            <strong>Role:</strong> {userData.role}
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
}

export default About;
