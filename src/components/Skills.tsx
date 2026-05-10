const items = [
  "Spring Boot",
  "MySQL",
  "AWS",
  "ROS2",
  "Python",
  "OpenCV",
  "Algorithm",
  "Data Structure",
  "C++ (MFC)",
];

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2>Skills</h2>
        <div className="grid grid-3 showcase-grid">
          {items.map((skill) => (
            <div className="skill-chip card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
