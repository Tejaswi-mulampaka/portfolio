function Navbar() {
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav>
      <h2>TM</h2>

      <ul>
        <li onClick={() => scrollToSection("journey")}>
          Journey
        </li>

        <li onClick={() => scrollToSection("arsenal")}>
          Arsenal
        </li>

        <li onClick={() => scrollToSection("work")}>
          Work
        </li>

        <li onClick={() => scrollToSection("certifications")}>
          Certifications
        </li>

        <li onClick={() => scrollToSection("connect")}>
          Connect
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;