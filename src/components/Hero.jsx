import { useEffect, useState } from "react";

function Hero() {
  const roles = [
    "Computer Science Student",
    "Full Stack Developer",
    "React Developer",
    "Spring Boot Enthusiast",
  ];

  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    let index = 0;

    const typing = setInterval(() => {
      setText(roles[roleIndex].slice(0, index));
      index++;

      if (index > roles[roleIndex].length) {
        clearInterval(typing);

        setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 1500);
      }
    }, 100);

    return () => clearInterval(typing);
  }, [roleIndex]);

  return (
    <section className="hero">

      <div className="hero-left">

        <p className="welcome">
          Welcome to my Portfolio
        </p>

        <h1>
          Hi, I'm <span>Varshinee</span>
        </h1>

        <h2>{text}<span className="cursor">|</span></h2>

        <p className="description">
          Passionate about building elegant, responsive and user-friendly web
          applications using React, Spring Boot and MySQL. I enjoy solving
          real-world problems through technology and continuously improving my
          development skills.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            View Projects
          </button>

          <button className="secondary-btn">
            Contact Me
          </button>

        </div>

      </div>

      <div className="hero-right">

        <div className="profile-card">

          <div className="profile-circle">
            👩🏻‍💻
          </div>

          <h3>Full Stack Developer</h3>

          <p>
            React • Java • Spring Boot • MySQL
          </p>

        </div>

      </div>

    </section>
  );
}

export default Hero;