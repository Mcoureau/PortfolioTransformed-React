import { useState, useEffect } from "react";
import "./App.css";
import moonimage from "./assets/moon.png";

const projects = [
  {
    img: "https://images.pexels.com/photos/16195428/pexels-photo-16195428.jpeg",
    text: "Coffee Shop App",
  },
  {
    img: "https://images.pexels.com/photos/4238493/pexels-photo-4238493.jpeg",
    text: "Digital Art App",
  },
  {
    img: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg",
    text: "Photography Online Shop",
  },
];

export default function App() {
  // 🔹 Theme state
  const [isDark, setIsDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  // 🔹 Typewriter text
  const fullText = "Heello, I'm Melissa Coureau\nand I'm a Full Stack Developer.";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) => prev + fullText.charAt(index));
      index++;
      if (index >= fullText.length) clearInterval(interval);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // 🔹 Carousel state
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      {/* Header */}
      <header>
        <div className="logo">Portfolio</div>
        <nav>
          <ul id="nav-menu">
            <li><a href="#home">Home</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About Me</a></li>
            <li><a href="#contact">Contact</a></li>
            <li>
              <button
                id="theme-toggle"
                aria-label="Toggle dark mode"
                onClick={() => setIsDark(!isDark)}
              >
                <img
                  src={moonimage}
                  alt="Moon icon"
                  width="24"
                  height="24"
                />
              </button>
            </li>
          </ul>
        </nav>
      </header>

      {/* Main Introduction */}
      <main>
        <section className="introduction" id="home">
          <h1 className="helloworld">
            <span id="typewriter">{displayText}</span>
          </h1>
          <img
            className="center-image"
            src="https://images.unsplash.com/photo-1607706189992-eae578626c86?q=80&w=1740&auto=format&fit=crop"
            alt="Coding image"
            width="300"
            height="200"
          />
          <button className="viewwork">View My Work</button>
        </section>

        <section id="about">
          <h2 className="about-me">About Me</h2>
          <img
            className="center-imagery"
            src="https://cdn.pixabay.com/photo/2024/05/20/13/28/ai-generated-8775232_1280.png"
            width="300"
            height="300"
            alt="About Me"
          />
          <p className="about-mep">
            I am currently a student at Npower studying full stack development. My current
            focus during this program is learning HTML, CSS, Javascript and Git. I enjoy
            applying my attention to detail and problem solving in the world of technology.
            While I enjoy coding, I would love to start my journey as a QA Tester to deepen
            my understanding and knowledge about the process and life cycle of software
            development.
          </p>
        </section>
      </main>

      {/* Projects Carousel */}
      <section id="projects" className="projects-carousel">
        <h2 className="projects">My Projects</h2>
        <div className="carousel-container">
          <button onClick={prevSlide} className="carousel-btn">◀</button>

          <div className="carousel-slide">
            <img
              src={projects[current].img}
              alt={projects[current].text}
              className="carousel-image"
            />
            <p className="project-text">{projects[current].text}</p>
          </div>

          <button onClick={nextSlide} className="carousel-btn">▶</button>
        </div>
      </section>

      {/* Contact */}
      <section className="contact-me" id="contact">
        <fieldset>
          <legend>Contact Me</legend>
          <label>
            <input name="name" id="fullname" placeholder="Your name" />
            <br /><br />
            <input type="email" id="email" placeholder="Your Email" />
            <br /><br />
            <textarea
              placeholder="Enter Your Message Here To Get In Contact With Me"
              maxLength="400"
            ></textarea>
            <br /><br /><br />
            <input className="submit" type="submit" value="Submit Form" />
          </label>
        </fieldset>
      </section>
            {/* Footer */}
<footer className="footer">
  <div className="footer-content">
    <p>© {new Date().getFullYear()} Melissa Coureau. All rights reserved.</p>

    <div className="footer-links">
      <a href="https://github.com/Mcoureau" target="_blank" rel="noopener noreferrer">
        GitHub
      </a>
      <br />
      <a href="https://www.linkedin.com/in/melissacoureau/" target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>
    </div>
  </div>
</footer>
    </>
  );
}



