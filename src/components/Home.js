import React from 'react';
import { Card } from 'react-bootstrap';

function Home({ data }) {
  return (
    <div className="mb-4">
      <h2>Home</h2>
      <Card>
        <Card.Img variant="top" src={data.imageUrl} alt="home" />
        <Card.Body>
          <Card.Text>{data.welcomeText}</Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Home;
