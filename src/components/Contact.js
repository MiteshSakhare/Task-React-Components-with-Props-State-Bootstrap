import React, { Component } from 'react';
import { Card } from 'react-bootstrap';

class Contact extends Component {
  render() {
    const { phone, address } = this.props.contactData;
    return (
      <div className="mb-4">
        <h2>Contact</h2>
        <Card>
          <Card.Img 
            variant="top" 
            alt="contact" 
          />
          <Card.Body>
            <Card.Text>
              <strong>Phone:</strong> {phone} <br />
              <strong>Address:</strong> {address}
            </Card.Text>
          </Card.Body>
        </Card>
      </div>
    );
  }
}

export default Contact;
