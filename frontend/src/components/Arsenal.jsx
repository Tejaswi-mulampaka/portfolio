function Arsenal() {
const skillCategories = [
  {
    title: "Frontend",
    skills: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
  },
  {
    title: "Programming",
    skills: [
      "Java",
      "Python",
      "C",
    ],
  },
  {
    title: "Database",
    skills: [
      "MongoDB",
      "MySQL",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
    ],
  },
  {
    title: "Cloud",
    skills: [
      "Salesforce",
    ],
  },
];

  return (
    <section id="arsenal" className="arsenal-section container">
      <h2>Technical Arsenal</h2>

      <div className="arsenal-grid">
        {skillCategories.map((category) => (
          <div className="skill-card" key={category.title}>
            <h3>{category.title}</h3>

            <ul>
              {category.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Arsenal;