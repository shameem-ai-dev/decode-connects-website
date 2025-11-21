import React from 'react';

export default function Navbar() {
  return (
    <header className="flex justify-between items-center max-w-6xl mx-auto p-6">
      <a href="#hero" className="block w-48">
        <img src="/logo.png" alt="Decode Connects" className="w-full h-auto object-contain" />
      </a>
      <nav className="flex gap-6">
        <a href="#services" className="hover:text-orange-500 transition-colors">Services</a>
        <a href="#portfolio" className="hover:text-orange-500 transition-colors">Portfolio</a>
        <a href="#about" className="hover:text-orange-500 transition-colors">About</a>
        <a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a>
      </nav>
    </header>
  );
}
