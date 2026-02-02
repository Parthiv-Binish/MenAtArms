import "./Games.css";

const games = [
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Valorant_logo_-_pink_color_version.svg/500px-Valorant_logo_-_pink_color_version.svg.png",
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png",
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Dota_logo.svg/500px-Dota_logo.svg.png",
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/en/f/f2/CS2_Cover_Art.jpg",
  },
];

export default function Games() {
  return (
    <section id="games" className="games-section">
      <div className="games-inner">
        {/* TITLE WITH PROFESSIONAL ESPORTS STYLING */}
        <div className="games-header-wrapper">
          <div className="games-header-accent-line"></div>
          <div className="games-header">
            <span className="games-header-text">GAMES PLAYED</span>
            <span className="games-header-subtitle">COMPETITIVE TITLES</span>
          </div>
          <div className="games-header-accent-line"></div>
        </div>

        {/* GRID WITH ESPORTS THEME */}
        <div className="games-grid">
          {games.map((game, index) => (
            <div className="game-tile" key={index}>
              <div className="game-tile-glow"></div>
              <div className="game-tile-inner">
                <img src={game.logo} alt="Game logo" className="game-logo" />
              </div>
              <div className="game-tile-hover-effect"></div>
            </div>
          ))}
        </div>
        
        {/* ESPORTS BRANDING ELEMENT */}
        <div className="games-footer">
          <span className="games-footer-text">OFFICIAL COMPETITIVE ROSTER</span>
        </div>
      </div>
    </section>
  );
}