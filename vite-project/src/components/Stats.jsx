import { useEffect, useState, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUsers,
  FaAward,
} from "react-icons/fa";
function Stats() {
  const [counts, setCounts] = useState({
    students: 0,
    teachers: 0,
    staff: 0,
    years: 0,
  });

  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef(null);

  const targetCounts = {
    students: 130,
    teachers: 10,
    staff: 6,
    years: 17,
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          animateCounters();
          setHasAnimated(true);
        }
      },
      { threshold: 0.5 }
    );
    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60; // I entered 60 because of the speed of the animation if I'd entered 70 it'll be faster or low if I entered 50 it'll be slower and it's like 60hz 60 frames per second
    const interval = duration / steps; // Each step time is interval and we know how many steps we did it's like 2000/60 2000 is total animation time I mean it's duration divided by steps 60 that's the frame per second and equals 33.33 ms it's 30 update for a second

    let step = 0; // it's first step we start from 0
    const timer = setInterval(() => {
      // Timer is interval ID and setInterval is a function that run the same code at certain intervals
      step++; // That's the advance the step
      const progress = step / steps; // progress is from 0 to 1 that's the ratio of the current step to the total number of steps I mean total steps 60 and for example we're in 32th step so progress calculate the 32/60 equals 0.53 is done

      setCounts({
        // That's the update the counts state I mean students counts teacher counts staff counts and years counts setCounts update them and they re-render
        students: Math.floor(targetCounts.students * progress),
        teachers: Math.floor(targetCounts.teachers * progress),
        staff: Math.floor(targetCounts.staff * progress),
        years: Math.floor(targetCounts.years * progress),
      });

      if (step >= steps) {
        // If our current step equals total steps clearInterval stops the interval
        clearInterval(timer);
        setCounts(targetCounts);
      }
    }, interval);
  };

  const statsData = [
    {
      icon: FaUserGraduate,
      count: counts.students,
      label: "Active Students",
      color: "#111",
    },
    {
      icon: FaChalkboardTeacher,
      count: counts.teachers,
      label: "Expert Teachers",
      color: "#111",
    },
    {
      icon: FaUsers,
      count: counts.staff,
      label: "Support Staff",
      color: "#111",
    },
    {
      icon: FaAward,
      count: counts.years,
      label: "Years of Experience",
      color: "#111",
    },
  ];

  return (
    <div
      id="stats"
      ref={statsRef}
      style={{
        padding: "80px 0",
        background: "linear-gradient(135deg, #667eea, #00d4ff)",
      }}
    >
      <Container>
        <Row className="g-4">
          {statsData.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Col key={index} xs={12} sm={6} md={3}>
                <div
                  className="text-center text-white p-4"
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    borderRadius: "15px",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-10px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0")
                  }
                >
                  <Icon
                    size={50}
                    style={{ color: stat.color, marginBottom: "15px" }}
                  />
                  <h2 className="fw-bold mb-2" style={{ fontSize: "3rem" }}>
                    {stat.count}+
                  </h2>
                  <p className="mb-0" style={{ fontSize: "1.1rem" }}>
                    {stat.label}
                  </p>
                </div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </div>
  );
}

export default Stats;
