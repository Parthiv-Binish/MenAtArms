import React, { useEffect, useRef, useState } from 'react'
import Header from './Header'
import "./Home.css"
import IntroVideo from './IntroVideo'
import About from './About'
import Games from './Games'
import Videos from './Videos'
import Socials from './Social'
import Footer from './Footer'

const Home = () => {
  const scrollProgressRef = useRef(null)
  const backToTopRef = useRef(null)
  const cursorRef = useRef(null)

  useEffect(() => {
    // Scroll progress
    const handleScroll = () => {
      const scrollTop = window.pageYOffset
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollProgress = (scrollTop / scrollHeight) * 100
      
      if (scrollProgressRef.current) {
        scrollProgressRef.current.style.width = `${scrollProgress}%`
      }

      // Show/hide back to top button
      if (backToTopRef.current) {
        if (scrollTop > 500) {
          backToTopRef.current.classList.add('visible')
        } else {
          backToTopRef.current.classList.remove('visible')
        }
      }
    }

    // Custom cursor
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top = `${e.clientY}px`
        cursorRef.current.style.opacity = '1'
      }
    }

    const handleMouseEnter = (e) => {
      if (cursorRef.current && (e.target.tagName === 'A' || e.target.tagName === 'BUTTON')) {
        cursorRef.current.classList.add('hover')
      }
    }

    const handleMouseLeave = (e) => {
      if (cursorRef.current) {
        cursorRef.current.classList.remove('hover')
      }
    }

    // Smooth scroll for anchor links
    const handleSmoothScroll = (e) => {
      const target = e.target.closest('a[href^="#"]')
      if (target) {
        e.preventDefault()
        const id = target.getAttribute('href').slice(1)
        const element = document.getElementById(id)
        if (element) {
          const headerOffset = 80
          const elementPosition = element.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          })
        }
      }
    }

    // Add event listeners
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseenter', handleMouseEnter, true)
    document.addEventListener('mouseleave', handleMouseLeave, true)
    document.addEventListener('click', handleSmoothScroll)

    // Initial call
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseenter', handleMouseEnter, true)
      document.removeEventListener('mouseleave', handleMouseLeave, true)
      document.removeEventListener('click', handleSmoothScroll)
    }
  }, [])

  return (
    <div className="home-container">
      {/* BACKGROUND EFFECTS */}
      <div className="global-bg-glitch"></div>
      <div className="particles-container">
        <div className="particles"></div>
        <div className="particles particles-2"></div>
      </div>
      <div className="page-transition-overlay"></div>

      {/* GLOBAL SCROLL PROGRESS */}
      <div className="global-scroll-progress">
        <div ref={scrollProgressRef} className="scroll-progress-bar"></div>
      </div>

      {/* CUSTOM CURSOR */}
      <div ref={cursorRef} className="custom-cursor"></div>

      {/* HEADER */}
      <Header />

      {/* MAIN CONTENT */}
      <main className="page-content">
        <section id="home" className="intro-section fade-in">
          <IntroVideo />
        </section>
        
        <div className="section-border top"></div>
        <section id="about" className="about-section fade-in">
          <About />
        </section>
        <div className="section-border bottom"></div>
        
        <div className="section-border top"></div>
        <section id="socials" className="socials-section fade-in">
          <Socials />
        </section>
        <div className="section-border bottom"></div>
        
        <div className="section-border top"></div>
        <section id="games" className="games-section fade-in">
          <Games />
        </section>
        <div className="section-border bottom"></div>
        
        <div className="section-border top"></div>
        <section id="videos" className="videos-section fade-in">
          <Videos />
        </section>
        <div className="section-border bottom"></div>
      </main>

      {/* FOOTER */}
      <Footer />

      {/* QUICK NAVIGATION */}
      <div className="quick-nav">
        <div className="quick-nav-indicator"></div>
        {['home', 'about', 'socials', 'games', 'videos'].map((section) => (
          <a 
            key={section}
            href={`#${section}`}
            className="quick-nav-item"
            data-section={section}
            aria-label={`Go to ${section}`}
          >
            <span className="quick-nav-dot"></span>
            <span className="quick-nav-label">{section.toUpperCase()}</span>
          </a>
        ))}
      </div>

      {/* BACK TO TOP BUTTON */}
      <button 
        ref={backToTopRef}
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <div className="back-to-top-inner">
          <span className="arrow">↑</span>
          <span className="text">TOP</span>
        </div>
      </button>


    </div>
  )
}

export default Home