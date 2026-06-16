function FeaturedWork() {
  const projects = [
    {
      title: "Image to Sketch Converter",
      description:
        "Converts images into realistic pencil-sketch outputs using OpenCV image processing techniques with a Streamlit-powered interface.",

      tech: ["Python", "OpenCV", "NumPy", "Streamlit"],

      github:
        "https://github.com/Tejaswi-mulampaka/Image-to-sketch",
    },

    {
      title: "Semantic Image Artifact Analyzer",

      description:
        "AI-powered image analysis platform that detects blur, noise, compression artifacts, and semantic inconsistencies using deep learning models.",

      tech: [
        "React",
        "Tailwind",
        "TensorFlow",
        "Flask/FastAPI",
      ],

      github:
        "https://github.com/Tejaswi-mulampaka/semantic-image-artifact-analyzer",
    },
  ];

  return (
    <section id="work" className="work container">
      <h2>Featured Work</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedWork;