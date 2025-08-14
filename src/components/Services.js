import React, { Component } from 'react';
import { Card } from 'react-bootstrap';

class Services extends Component {
  render() {
    const { service1, service2, service3 } = this.props.serviceData;
    return (
      <div className="mb-4">
        <h2>Services</h2>
        <Card>
          <Card.Img 
            variant="top" 
            alt="services" 
          />
          <Card.Body>
            <Card.Text>
              <ul>
                <li>{service1}</li>
                <li>{service2}</li>
                <li>{service3}</li>
              </ul>
            </Card.Text>
          </Card.Body>
        </Card>
      </div>
    );
  }
}

export default Services;
