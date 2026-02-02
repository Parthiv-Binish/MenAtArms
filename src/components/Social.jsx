import "./Social.css";

const socials = [
  {
    name: "YouTube",
    url: "https://www.youtube.com/@MenAtArmsGaMing",
    icon: "https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg",
  },
  {
    name: "Discord",
    url: "https://discord.com/invite/mVmJp2vwH3",
    icon: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/discord-color-icon.png",
  },
  {
    name: "Kick",
    url: "https://kick.com/menatarms",
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Kick_logo.svg/1280px-Kick_logo.svg.png?20230628205512",
  },
  {
    name: "Instagram",
    url: "https://instagram.com/menatarms_gaming/?hl=en",
    icon: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png",
  },
];

export default function Socials() {
  return (
    <section id="socials" className="socials-section">
      <div className="socials-inner">
        {/* ENHANCED TITLE WITH ESPORTS STYLING */}
        <div className="socials-header">
          <div className="socials-title-wrapper">
            <div className="socials-title-accent"></div>
            <h2 className="socials-title">CONNECT WITH US</h2>
            <div className="socials-title-accent"></div>
          </div>
          <p className="socials-subtitle">JOIN OUR COMMUNITY</p>
        </div>

        {/* PROFESSIONAL SOCIAL GRID */}
        <div className="socials-grid">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer noopener"
              className="social-card"
              aria-label={`Follow us on ${social.name}`}
            >
              <div className="social-card-inner">
                <div className="social-icon-wrapper">
                  <div className="social-icon-glow"></div>
                  <img 
                    src={social.icon} 
                    alt={social.name} 
                    className="social-icon"
                  />
                </div>
                <div className="social-content">
                  <span className="social-name">{social.name}</span>
                  <span className="social-cta">FOLLOW →</span>
                </div>
              </div>
              <div className="social-card-hover"></div>
            </a>
          ))}
        </div>

        {/* ESPORTS CALL-TO-ACTION */}
        <div className="socials-footer">
          <div className="socials-divider"></div>
          <p className="socials-tagline">STAY UPDATED WITH ESPORTS NEWS</p>
        </div>
      </div>
    </section>
  );
}