"use client";

import { useRef, useState } from "react";
import "./resume.css";

const skills = [
  ["Programming Languages", "Python (currently learning), JavaScript, TypeScript, Java"],
  ["Computer Science Foundations", "Data Structures and Algorithms, Object-Oriented Programming (OOP), DBMS, SQL, software engineering fundamentals"],
  ["AI/ML Foundations (currently learning)", "Statistics, probability, linear algebra, machine learning, NumPy, pandas, scikit-learn, PyTorch, TensorFlow"],
  ["AI Engineering Concepts (currently learning)", "AI/ML model implementation, AI-driven application features, data preprocessing and transformation, feature pipelines, model integration, inference, model evaluation, accuracy, performance trade-offs, and model-drift monitoring"],
  ["Integration, Deployment and Quality", "REST APIs, API/application/data-pipeline integration, cloud and on-premises deployment concepts, Git, GitHub, Docker, CI/CD, functional testing, systematic debugging, performance optimization, scalability, latency, data compatibility and reliability"],
  ["Responsible Delivery", "Data privacy, security guidelines, responsible AI, technical documentation, cross-functional collaboration with engineering, data science and QA teams, structured problem-solving, resilient experimentation, and learning from evidence"],
  ["Frameworks and Tools", "React, Next.js, Tailwind CSS, Axios, Bun, GSAP, Three.js, React Three Fiber, Drei"],
];

const jobs = [
  {
    company: "MrManager", role: "Frontend Developer", dates: "Jan 2026 – Jul 2026",
    bullets: [
      <>Developed responsive web interfaces using <strong>Next.js, TypeScript, React,</strong> and <strong>Tailwind CSS</strong>.</>,
      <>Built reusable, type-safe frontend components to improve maintainability and visual consistency across the application.</>,
      <>Integrated <strong>REST APIs</strong> and handled asynchronous data and application state to support dynamic user-facing features.</>,
      <>Supported application builds and deployments using <strong>Docker</strong> and <strong>CI/CD pipelines</strong>. Used <strong>Bun</strong> for package management and dependency installation.</>,
      <>Debugged application issues and optimized component rendering and frontend performance.</>,
    ],
  },
  {
    company: "DigiVikreta", role: "Frontend Developer I", dates: "Sep 2024 – Sep 2025",
    bullets: [
      <>Developed responsive web applications using <strong>React, JavaScript, Tailwind CSS,</strong> and CSS for mobile, tablet, and desktop devices.</>,
      <>Integrated multiple <strong>REST APIs</strong> to render dynamic data and support interactive application functionality.</>,
      <>Created reusable UI components and maintained consistent styling through Tailwind utility classes and custom CSS.</>,
      <>Improved frontend maintainability and performance through state management, rendering optimization, debugging, and clean coding practices.</>,
    ],
  },
  {
    company: "Internshala", role: "College Ambassador", dates: "Aug 2024 – Feb 2025",
    bullets: [
      <>Promoted internship and training programs through campus outreach, student communication, and social media to support program awareness and engagement.</>,
    ],
  },
];

// Keep these three live projects in the same order as the downloadable résumé.
const projects = [
  {
    name: "AeroTrack", url: "https://areotrack.vishalraghav.dev/",
    description: <>Built a live flight map with <strong>Next.js, MapLibre GL</strong> and <strong>deck.gl</strong>. Combined two ADS-B feeds, cached map regions and interpolated aircraft positions between reports.</>,
  },
  {
    name: "Habitweft", url: "https://habitweft.vishalraghav.dev/",
    description: <>Built a habit tracker in <strong>React</strong> and <strong>TypeScript</strong> with local profiles, notes and reminders. Shared one weekly goal calculation across charts and <strong>PDF</strong> and <strong>JSON</strong> reports to prevent double counting across months.</>,
  },
  {
    name: "NexBoard", url: "https://nexboard.vishalraghav.dev/",
    description: <>Developed a whiteboard with <strong>Canvas 2D, TypeScript</strong> and <strong>Zustand</strong>. Implemented hit testing for shapes and curved arrows, in-place text editing, undo and redo, and PNG export.</>,
  },
];

export default function ResumePage() {
  const sheet = useRef<HTMLElement>(null);
  const [copyLabel, setCopyLabel] = useState("Copy text");

  async function copy() {
    if (!sheet.current) return;
    try {
      await navigator.clipboard.writeText(sheet.current.innerText);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select text to copy");
    }
    setTimeout(() => setCopyLabel("Copy text"), 2200);
  }

  return (
    <div className="resume-viewer">
      <div className="resume-actions">
        <a href="/Vishal-Raghav-Resume.pdf" download>Download PDF ↓</a>
        <button onClick={copy} aria-live="polite">{copyLabel}</button>
        <button onClick={() => window.print()}>Print</button>
      </div>
      <article ref={sheet} className="resume-sheet" aria-label="Vishal Raghav résumé">
        <header>
          <h1>Vishal Raghav</h1>
          <p>Jaipur, Rajasthan, India <span>|</span> <a href="mailto:vishalraghav0289@gmail.com">vishalraghav0289@gmail.com</a></p>
          <p><a href="https://www.linkedin.com/in/vishal-raghav-dev/">linkedin.com/in/vishal-raghav-dev/</a> <span>|</span> <a href="https://github.com/vishalraghav0290">github.com/vishalraghav0290</a></p>
          <p>Portfolio / Technical Blog <a href="https://vishalraghav.dev/">vishalraghav.dev</a></p>
        </header>
        <section>
          <h2>Professional Summary</h2>
          <p>Software developer experienced in JavaScript, TypeScript, React, Next.js, REST API integration, debugging, performance optimization, and Docker/CI/CD workflows. Interested in applying software engineering fundamentals to reliable, scalable AI-enabled applications.</p>
        </section>
        <section>
          <h2>Technical Skills</h2>
          {skills.map(([label, text]) => <p key={label}><strong>{label}</strong>{"  "}{text}</p>)}
        </section>
        <section>
          <h2>Work History</h2>
          {jobs.map(job => (
            <div key={job.company} className="resume-entry">
              <h3><span>{job.company}</span><span>{job.dates}</span></h3>
              <div className="resume-role"><em>{job.role}</em><em>Remote</em></div>
              <ul>{job.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}</ul>
            </div>
          ))}
        </section>
        <section>
          <h2>Projects</h2>
          {projects.map(project => (
            <div className="resume-project" key={project.name}>
              <h3>{project.name}<a aria-label={"Open " + project.name} href={project.url}>Live Project</a></h3>
              <ul><li>{project.description}</li></ul>
            </div>
          ))}
        </section>
        <section>
          <h2>Education</h2>
          <div className="resume-school">
            <h3>Manipal University <span>CGPA 7.2</span></h3>
            <div>Master of Computer Applications (MCA) <span>Jul 2025 – Jun 2027 (Expected)</span></div>
          </div>
          <div className="resume-school">
            <h3>Mangalayatan University <span>CGPA 7.5</span></h3>
            <div>Bachelor of Computer Applications (BCA) <span>Jul 2022 – Jun 2025</span></div>
          </div>
        </section>
      </article>
    </div>
  );
}
