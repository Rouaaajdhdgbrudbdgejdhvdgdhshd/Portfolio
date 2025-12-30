import React, { useState } from 'react';
import './experience.css';

const experiences = [
  {
    id: 1,
    title: "Junior Software Developer",
    company: "RAR Development Company",
    period: "MAY'25 - SEPT'25",
    description: "Worked on designing and developing web applications using HTML, CSS, React, JS. Collaborated with a team to implement features, optimize code, and ensure user-friendly solutions. Gained experience in the full software development lifecycle, version control, and agile practices.",
    tasks: [
      "Web Page Development",
      "I create UI Interfaces",
      "I create UX Element Interactions"
    ]
  },
  {
    id: 2,
    title: "Web Developer",
    company: "www",
    period: "SEPT'24 - JAN'25",
    description: "Worked at EXA AG as an Intern for 5 months, providing quality work to clients and company.",
    tasks: [
      "Designed and developed responsive web pages using HTML, CSS, and JavaScript",
      "Ensured website compatibility across different browsers and devices",
      "Integrated basic front-end features and improved user interface"
    ]
  },
  {
    id: 3,
    title: "Web Developer",
    company: "Tech Solutions",
    period: "FEB'25 - AUG'25",
    description: "Worked on front-end projects using React and modern web technologies. Collaborated with designers and backend developers to build interactive, responsive web applications.",
    tasks: [
      "Developed responsive web applications with React",
      "Collaborated with designers for UI/UX improvements",
      "Implemented front-end features and optimized performance"
    ]
  },
  {
    id: 4,
    title: "Front-End Developer",
    company: "Innovatech",
    period: "JAN'24 - JUN'24",
    description: "Developed dynamic and responsive user interfaces for various web projects. Worked closely with the backend team to integrate APIs and enhance user experience.",
    tasks: [
      "Built interactive and responsive web pages",
      "Integrated RESTful APIs with front-end",
      "Optimized web performance and accessibility"
    ]
  }
];

const Experience = () => {
  const [activeExp, setActiveExp] = useState(null);

  return (
    <div className="section experience" id="experience">
      <h2 className="section__title">Experience</h2>
      <span className="section__subtitle"></span>

      <div className="exp__container container grid">
        {experiences.map((exp) => (
          <div
            className="exp__content"
            key={exp.id}
            onMouseEnter={() => setActiveExp(exp.id)}
            onMouseLeave={() => setActiveExp(null)}
          >
            <div>
              <i className="uil uil-web-grid exp__icon"></i>
              <h3 className="exp__title">
                {exp.title.split(' ').map((word, i) => (
                  <span key={i}>{word}<br /></span>
                ))}
              </h3>
            </div>

            <div>
              <span className="exp__comp">{exp.company}</span>
            </div>

            <span
              className={`exp__button ${activeExp === exp.id ? 'active-click' : ''}`}
              onClick={() => setActiveExp(exp.id)}
            >
              View More <i className="uil uil-arrow-right exp__button-icon"></i>
            </span>

            {activeExp === exp.id && (
              <div className="exp__modal active-modal">
                <div className="exp__modal-content">
                  <i onClick={() => setActiveExp(null)} className="uil uil-times exp__modal-close"></i>
                  <h2 className="exp__modal-title">
                    {exp.title} <br /> {exp.period} 🧑🏻‍💻
                  </h2>
                  <p className="exp__modal-description">{exp.description}</p>
                  <ul className="exp__modal-experiences grid">
                    {exp.tasks.map((task, index) => (
                      <li className="exp__modal-experience" key={index}>
                        <i className="uil uil-check-circle exp__modal-icon"></i>
                        <p className="exp__modal-info">{task}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;

