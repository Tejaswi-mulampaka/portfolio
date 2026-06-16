function Hero() {
  return (
    <section className="hero">
      <h1>Tejaswi Mulampaka</h1>

      <h2>Aspiring Full Stack Developer</h2>

      <p>
        Building scalable web applications,
        exploring Artificial Intelligence,
        and creating impactful digital experiences.
      </p>

      <button
  className="hero-btn"
  onClick={() =>
    document
      .getElementById("connect")
      .scrollIntoView({
        behavior: "smooth",
      })
  }
>
  Let's Connect
</button>
    </section>
  );
}

export default Hero;