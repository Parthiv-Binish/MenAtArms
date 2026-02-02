import { useState, useEffect } from "react"
import LoadingScreen from "./components/LoadingScreen.jsx"
import Home from "./components/Home.jsx"
export default function App() {
  const [screen, setScreen] = useState("loading")

  useEffect(() => {
    const timer = setTimeout(() => {
      setScreen("lobby")
    }, 2600) // slightly longer than loading bar animation

    return () => clearTimeout(timer)
  }, [])

  if (screen === "loading") {
    return <LoadingScreen />
  }

  return <Home />
}
