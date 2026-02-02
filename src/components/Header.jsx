import { useEffect, useState } from "react";
import "./Header.css";

const sections = ["home", "about", "socials", "games", "videos"];

export default function Header() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6, rootMargin: "-64px 0px -50% 0px" }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", handleScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ 
      behavior: "smooth",
      block: "start"
    });
    setMobileMenuOpen(false);
  };

  const getSectionDisplayName = (id) => {
    const names = {
      "home": "HOME",
      "about": "PROFILE",
      "socials": "CONNECT",
      "games": "GAMES",
      "videos": "CONTENT"
    };
    return names[id] || id.toUpperCase();
  };

  return (
    <header className={`riot-header ${scrolled ? "scrolled" : ""} ${mobileMenuOpen ? "menu-open" : ""}`}>
      <div className="header-bg-glitch"></div>
      <div className="riot-header-inner">
        
        {/* LOGO WITH GLOW */}
        <div className="riot-logo-wrapper">
          <div className="logo-glow"></div>
          <div className="riot-logo" onClick={() => scrollTo("home")}>
            <span className="logo-text">MENATARMS</span>
            <span className="logo-badge">Gaming</span>
          </div>
        </div>

        {/* DESKTOP NAVIGATION */}
        <nav className="riot-nav desktop-nav">
          {sections.map((id) => (
            <div className="nav-item-wrapper" key={id}>
              <button
                onClick={() => scrollTo(id)}
                className={`nav-button ${active === id ? "active" : ""}`}
                aria-label={`Go to ${getSectionDisplayName(id)} section`}
              >
                <span className="nav-text">{getSectionDisplayName(id)}</span>
                <span className="nav-index">0{sections.indexOf(id) + 1}</span>
              </button>
              <div className="nav-line"></div>
            </div>
          ))}
        </nav>

        {/* ACTION BUTTONS */}
        <div className="header-actions">
          <a
            className="riot-play"
            href="https://www.youtube.com/@MenAtArmsGaMing"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Watch on YouTube"
          >
            <span className="play-text">WATCH LIVE</span>
            <span className="play-icon">▶</span>
            <div className="play-glow"></div>
          </a>

          {/* MOBILE MENU TOGGLE */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <div className={`menu-icon ${mobileMenuOpen ? "open" : ""}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>

        {/* MOBILE MENU */}
        <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
          <div className="mobile-menu-content">
            {sections.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`mobile-nav-button ${active === id ? "active" : ""}`}
              >
                <span className="mobile-nav-text">{getSectionDisplayName(id)}</span>
                <span className="mobile-nav-indicator">→</span>
              </button>
            ))}
            <div className="mobile-menu-footer">
              <a
                href="https://www.youtube.com/@MenAtArmsGaMing"
                target="_blank"
                rel="noreferrer noopener"
                className="mobile-cta"
              >
                <span>WATCH ON YOUTUBE</span>
                <span>▶</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* PROGRESS INDICATOR */}
      <div className="header-progress">
        <div 
          className="progress-bar" 
          style={{ 
            width: `${((sections.indexOf(active) + 1) / sections.length) * 100}%` 
          }}
        >
          <div className="progress-glow"></div>
        </div>
      </div>
    </header>
  );
}