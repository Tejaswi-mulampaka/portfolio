function Certifications() {
  const certificates = [
    {
      title: "IBM Artificial Intelligence",
      issuer: "IBM",
      link: "https://drive.google.com/file/d/1rTKfn33DomXxLyJmkx-BUV7rim1DeRNK/view",
    },
    {
      title: "Salesforce Agentforce Specialist",
      issuer: "Salesforce",
      link: "https://drive.google.com/file/d/1QjirRE6PZeQyxTWo135wpwAm_rTCSyah/view",
    },
  ];

  return (
    <section id="certifications" className="certifications container">
      <h2>Certifications</h2>

      <div className="certifications-grid">
        {certificates.map((cert) => (
          <div className="certification-card" key={cert.title}>
            <h3>{cert.title}</h3>

            <p>{cert.issuer}</p>

            <a
              href={cert.link}
              target="_blank"
              rel="noreferrer"
            >
              View Certificate →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;