import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import About from './components/About'
import Contact from './components/Contact'
import Background3D from './components/Background3D'
import DiyaaAI from './components/DiyaaAI'
import Studio from './components/Studio'
import SocialLinks from './components/SocialLinks'

export default function App() {
  return (
    <div className="min-h-screen text-white relative">
      <Background3D />
      <DiyaaAI />
      <SocialLinks />
      <div className="relative z-10">
        <Navbar />

        <main>
          <section id="hero">
            <Hero />
          </section>
          <section id="services">
            <Services />
          </section>
          <section id="studio">
            <Studio />
          </section>
          <section id="portfolio">
            <Portfolio />
          </section>
          <section id="about">
            <About />
          </section>
          <section id="contact">
            <Contact />
          </section>
        </main>

        <footer className="py-6 text-center text-slate-400">© {new Date().getFullYear()} Decode Connects</footer>
      </div>
    </div>
  );
}
