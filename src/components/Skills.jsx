function Skills() {
  const skills = [
    {
      name: "React",
      icon: "⚛️",
      level: "90%",
      description: "Frontend Library"
    },
    {
      name: "Java",
      icon: "☕",
      level: "85%",
      description: "Programming Language"
    },
    {
      name: "Spring Boot",
      icon: "🌱",
      level: "80%",
      description: "Backend Framework"
    },
    {
      name: "MySQL",
      icon: "🗄️",
      level: "88%",
      description: "Database"
    },
    {
      name: "JavaScript",
      icon: "✨",
      level: "82%",
      description: "Programming Language"
    },
    {
      name: "HTML & CSS",
      icon: "🎨",
      level: "95%",
      description: "Frontend Design"
    }
  ];

  return (
    <section id="skills" className="skills">
      <h2>My Skills</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-box" key={skill.name}>

            <div className="skill-icon">
              {skill.icon}
            </div>

            <h3>{skill.name}</h3>

            <p>{skill.description}</p>

            <div className="progress">

              <div
                className="progress-fill"
                style={{ width: skill.level }}
              ></div>

            </div>

            <span>{skill.level}</span>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;