import { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaMapMarkerAlt, FaPhone } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    comments: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData, // That's copy previous formData
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the page from refreshing.
    alert("Form submitted!"); // That's demo message because There isn't backend if I'd connect the backend I wrote it
    console.log(formData);
  };

  return (
    <div id="contact" style={{ padding: "80px 0", background: "#f8f9fa" }}>
      <Container>
        <h2 className="text-center fw-bold mb-5">Contact Us</h2>

        <Row className="mb-5">
          <Col xs={12}>
            <div className="mb-4 text-center">
              <h3 className="fw-bold mb-2" style={{ color: "#0d6efd" }}>
                Find Us
              </h3>
              <p className="fw-bold mb-2">Visit our academy by your own!</p>
            </div>
            <div
              className="rounded shadow-lg overflow-hidden"
              style={{ height: "450px" }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6720.494005902529!2d-88.033202307576!3d17.736213022077216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f5c8d8693a833db%3A0x75d33e3b35e017ed!2sOcean%20Academy%20High%20School!5e0!3m2!1sen!2spl!4v1765993298468!5m2!1sen!2spl"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Ocean Academy Location"
              ></iframe>
            </div>
          </Col>
        </Row>
        <Row className="g-5">
          <Col lg={7}>
            <div className="p-4 bg-white rounded shadow-sm">
              {" "}
              <h3 className="fw-bold mb-4">Contact Ocean Academy</h3>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Name <span className="text-danger">*</span>
                  </Form.Label>
                  <Row>
                    <Col md={6}>
                      <Form.Control
                        type="text"
                        name="firstName"
                        placeholder="First"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Control
                        type="text"
                        name="lastName"
                        placeholder="Last"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="mt-3 mt-md-0"
                      />
                    </Col>
                  </Row>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    EMAIL<span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    COMMENTS <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    name="comments"
                    rows={6}
                    value={formData.comments}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="px-4"
                >
                  SUBMIT
                </Button>
              </Form>
            </div>
          </Col>

          <Col lg={5}>
            <div className="p-4 bg-white rounded shadow-sm h-100">
              <h3 className="fw-bold mb-4 mt-4 text-center">Ocean Academy</h3>
              <br />

              <div className="mb-4">
                <p className="mb-4 fw-bold text-center">Ocean Academy Drive</p>
                <br />
                <p className="mb-4 fw-bold text-center">
                  Address: Caye Caulker, Belize, Central America
                </p>
                <br />
                <p className="mb-4 fw-bold text-center">
                  Phone: (501) 226-0321
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Contact;
