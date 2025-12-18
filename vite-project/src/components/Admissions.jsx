import { useState } from "react";
import { Container, Row, Col, Modal, Button } from "react-bootstrap";
import { FaFileAlt, FaPhone, FaTimes } from "react-icons/fa";
function Admissions() {
  const [showModal, setShowModal] = useState(false);

  const handleOpen = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  return (
    <div id="admissions" style={{ padding: "80px 0", background: "#f8f9fa" }}>
      <Container>
        <h2 className="text-center fw-bold mb-5" style={{ fontSize: "2.5rem" }}>
          Admissions
        </h2>

        <Row className="justify-content-center mb-5">
          <Col lg={8}>
            <div className="p-4 bg-white rounded shadow-sm">
              <div className="mb-4">
                <button
                  onClick={handleOpen}
                  className="btn btn-link text-decoration-none p-0"
                  style={{
                    fontSize: "1.2rem",
                    color: "#0d6efd",
                    fontWeight: "600",
                  }}
                >
                  Online Application Form
                </button>
              </div>

              <p className="mb-3">
                <strong>More Information: 613-0276</strong>
              </p>

              <p className="mb-3">
                Join the Ocean Academy family! We are accepting applications for
                2021-2022 now and the fee is waived for applications submitted
                by March 12th. You may choose to include a laptop on a payment
                plan when you register. Ocean Academy is fully online and ready
                for classes on campus when allowed.
              </p>

              <p className="mb-3">
                Apply by March 12th to be eligible for scholarships and
                sponsorships. Some sponsorships are also available for devices
                for students in need.
              </p>

              <p className="mb-3 fw-bold">We are excited to welcome you.</p>

              <p className="mb-3">
                Click{" "}
                <button
                  onClick={handleOpen} // When we click the form onClick will run and open the form
                  className="btn btn-link p-0 fw-bold text-decoration-none text-primary"
                  style={{ verticalAlign: "baseline" }} // It aligns the button with the text
                >
                  HERE
                </button>{" "}
                to complete an easy online form or contact 613-0276 for
                assistance. We can help you complete the form.
              </p>

              <p className="mb-2 fw-bold">
                Learn about the OA Way by joining an information session:
              </p>

              <ul className="mb-3">
                <li>
                  <strong>Caye Caulker Primary School Students:</strong>
                  <p className="mb-1">
                    We will present next week to Standard VI students and
                    parents attending:
                  </p>
                  <ul>
                    <li>Caye Caulker Roman Catholic School</li>
                    <li>La Isla Carinosa Academy</li>
                  </ul>
                </li>
                <li className="mt-2">
                  <strong>All interested Students and Parents:</strong>
                  <p className="mb-1">
                    We will hold additional information sessions in March.
                  </p>
                  <p className="mb-1">
                    Please contact 613-0276 to confirm a date and time.
                  </p>
                </li>
              </ul>
              <p className="mb-1 fw-bold">
                {" "}
                Please help to share this message with parents and students.
                Thank you! We are excited to meet you soon!
              </p>
            </div>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col lg={8}>
            <div
              className="ratio ratio-16x9 shadow-lg"
              style={{ borderRadius: "15px", overflow: "hidden" }}
            >
              <iframe
                src="https://www.youtube.com/embed/EVjulI0gSJs"
                title="Ocean Academy Admissions Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>{" "}
              {/* We used accelerometer for device's accelerometer if we turn the device it will freeze on the screen, and also we used gyroscope about the same reason, clipboard-write for share the youtube video and encrypted-media for protection the video  */}
            </div>
          </Col>
        </Row>
      </Container>

      <Modal show={showModal} onHide={handleClose} size="xl" centered>
        <Modal.Header closeButton>
          <Modal.Title>Online Application Form</Modal.Title>
        </Modal.Header>

        <Modal.Body style={{ padding: 0, height: "80vh" }}>
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLScfXegRASaxP8qNbFM2L17Vlc4rPoz4zAdFhD_Q5ct9A2vjEQ/viewform?embedded=true"
            width="100%"
            height="100%"
          >
            Loading
          </iframe>
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Modal>
    </div>
  );
}

export default Admissions;
