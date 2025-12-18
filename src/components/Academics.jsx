import { Container, Row, Col } from "react-bootstrap";
import { FaCircle } from "react-icons/fa";

function Academics() {
  const forms = [
    {
      title: "Form 1",
      courses: [
        "Integrated English/ Literature",
        "Mathematics",
        "Integrated Science",
        "Spanish",
        "Computer Science (with EDP&M CXC; Hour of Code, Robotics)",
        "Social Studies",
        "Life Skills / Study Skills",
        "Applied Learning",
        "Entrepreneurship",
        "P.E. Elective: Scuba Diving, Kayaking, Water Sports, Fly Fishing, Basketball, Beach Volleyball, Football, Yoga",
        "Talent Elective: Guitar, Art, Food Preparation, Computer Repair, Graphic Design, Carpentry, Female Leadership Club, Gardening, Marine Biology, Dancing ",
      ],
    },
    {
      title: "Form 2",
      courses: [
        "Integrated English/ Literature",
        "Mathematics",
        "Integrated Science",
        "Human & Social Biology",
        "Spanish",
        "Computer Science (with EDP&M CXC; Hour of Code, Robotics)",
        "Principles of Accounting",
        "Social Studies / World History",
        "Life Skills / Study Skills",
        "Applied Learning",
        "Entrepreneurship",
        "P.E. Elective: Scuba Diving, Kayaking, Water Sports, Fly Fishing, Basketball, Beach Volleyball, Football, Yoga",
        "Talent Elective: Guitar, Art, Food Preparation, Computer Repair, Graphic Design, Carpentry, Female Leadership Club, Gardening, Marine Biology, Dancing",
      ],
    },
    {
      title: "Form 3",
      courses: [
        "Integrated English/ Literature",
        "Mathematics",
        "Integrated Science",
        "Human & Social Biology",
        "Spanish",
        "Computer Science (with EDP&M CXC; Hour of Code, Robotics)",
        "Principles of Accounting",
        "Principles of Business",
        "Social Studies / World History",
        "Life Skills / Study Skills",
        "Applied Learning",
        "Entrepreneurship",
        "P.E Elective: Scuba Diving, Kayaking, Water Sports, Fly Fishing, Basketball, Beach Volleyball, Football, Yoga",
        "Talent Elective: Guitar, Art, Food Preparation, Computer Repair, Graphic Design, Carpentry, Female Leadership Club, Gardening, Marine Biology, Dancing",
      ],
    },
    {
      title: "Form 4",
      courses: [
        "Integrated English/ Literature",
        "Mathematics",
        "Integrated Science",
        "Human & Social Biology",
        "Spanish",
        "Computer Science (with EDP&M CXC; Hour of Code, Robotics)",
        "Principles of Accounting",
        "Principles of Business",
        "Social Studies / World History",
        "Life Skills / Study Skills",
        "Applied Learning",
        "Entrepreneurship",
        "P.E Elective: Scuba Diving, Kayaking, Water Sports, Fly Fishing, Basketball, Beach Volleyball, Football, Yoga",
        "Talent Elective: Guitar, Art, Food Preparation, Computer Repair, Graphic Design, Carpentry, Female Leadership Club, Gardening, Marine Biology, Dancing",
      ],
    },
  ];

  return (
    <div id="academics" style={{ padding: "80px 0", background: "#f8f9fa" }}>
      <Container>
        <h2 className="fw-bold mb-2">Academics</h2>
        <p className="fw-bold mb-5">
          Ocean Academy Courses for Form I through Form 4
        </p>

        <Row className="g-4">
          {forms.map((form, index) => (
            <Col key={index} md={6} lg={3}>
              <div
                className="p-4 h-100"
                style={{
                  background: "rgba(255, 255, 255, 0.7)",
                  borderRadius: "10px",
                  backdropFilter: "blur((10px)",
                  border: "1px solid rgba(0, 0, 0, 0.1)",
                  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.05)",
                }}
              >
                <div className="d-flex align-items-center mb-3">
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      backgroundColor: "rgba(13, 110, 253, 0.6)",
                      borderRadius: "2px",
                      marginRight: "10px",
                    }}
                  ></div>
                  <h5 className="fw-bold mb-0" style={{ color: "#0d6efd" }}>
                    {form.title}
                  </h5>
                </div>

                <ul className="list-unstyled mb-0">
                  {form.courses.map((course, idx) => (
                    <li
                      key={idx}
                      className="d-flex align-items-start mb-2"
                      style={{ fontSize: "0.9rem" }}
                    >
                      <FaCircle
                        size={6}
                        style={{
                          color: "rgba(13, 110, 253, 0.6)",
                          marginTop: "6px",
                          marginRight: "8px",
                          flexShrink: 0,
                        }}
                      />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default Academics;
