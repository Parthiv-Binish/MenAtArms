import { motion } from "framer-motion"
import "./LoadingScreen.css"
import artwork from "../assets/loading_screen.png"

export default function LoadingScreen() {
  return (
    <div className="loading-root">

      {/* LEFT ARTWORK */}
      <div className="loading-art">
        <img src={artwork} alt="Valorant Artwork" />
      </div>

      {/* RIGHT PANEL */}
      <div className="loading-panel">

        <div className="loading-title">
          MenAtArms
          <p>Gaming</p>
        </div>

        <div className="loading-bar-track">
          <motion.div
            className="loading-bar-fill"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: 2.5,
              ease: "linear"
            }}
          />
        </div>

        <div className="loading-footer">
          © 2020–2026 MenAtArm Gaming, Inc. MenAtArm Gaming and any associated
          logos are trademarks, service marks, and/or registered trademarks of
          MenAtArm Gaming, Inc.
        </div>

      </div>
    </div>
  )
}
