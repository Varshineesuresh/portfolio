function Projects() {
  return (
    <section id="projects" className="projects">

      <h2>My Projects 🚀</h2>

      <div className="project-container">

        <div className="project-card">

          <h3>
            Food Redistribution System
          </h3>

          <p>
            A smart platform that connects food providers
            with organizations to reduce food waste using
            technology.
          </p>

          <div className="tech">
            React • Spring Boot • MySQL
          </div>

        </div>


        <div className="project-card">

          <h3>
            Resort Management System
          </h3>

          <p>
            A full stack application for managing resort
            bookings, customer details, and inventory.
          </p>

          <div className="tech">
            Java • Spring Boot • SQL
          </div>

        </div>


        <div className="project-card">

          <h3>
            Personal Portfolio
          </h3>

          <p>
            A responsive portfolio website with animations,
            modern UI, and interactive sections.
          </p>

          <div className="tech">
            React • CSS • JavaScript
          </div>

        </div>

      </div>

    </section>
  );
}

export default Projects;