import Navbar from "../components/Navbar";

function Skills() {
  return (
    <>
      <Navbar />

      <section className="cards">
        <div className="card">
          <h3>Java</h3>
          <p>Object-Oriented Programming</p>
        </div>

        <div className="card">
          <h3>React</h3>
          <p>Frontend Development</p>
        </div>

        <div className="card">
          <h3>Spring Boot</h3>
          <p>Backend Development</p>
        </div>
      </section>
    </>
  );
}

export default Skills;