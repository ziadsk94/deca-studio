import './App.css';
import logo from './assets/images/logo.png';
import projectImage from './assets/images/468444170_18037997396211815_5725402399759522817_n.jpg';
import bathroomImage from './assets/images/446837674_476133791431857_5125356450290576884_n.jpg';
import { useState, useEffect } from 'react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => {
      setIsHovering(true);
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
    };

    window.addEventListener('mousemove', updateMousePosition);

    // Add hover listeners to all clickable elements
    const clickableElements = document.querySelectorAll('a, button, [role="button"], input[type="button"], input[type="submit"]');
    
    clickableElements.forEach(element => {
      element.addEventListener('mouseenter', handleMouseEnter);
      element.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      clickableElements.forEach(element => {
        element.removeEventListener('mouseenter', handleMouseEnter);
        element.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <div className="App">
      {/* Custom Cursor */}
      <div 
        className={`custom-cursor ${isHovering ? 'cursor-hover' : ''}`}
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
        }}
      />
      
      <div className="grid-container">
        {/* Header with logo - top row */}
        <header className="grid-item-3">
          <img src={logo} alt="DECA STUDIO" className="logo" />
        </header>
        
        {/* Navigation - top row */}
        <nav className="nav-start-7">
          <a href="#proiecte" className="nav-link">PROIECTE</a>
          <a href="#servicii" className="nav-link">SERVICII</a>
          <a href="#despre-noi" className="nav-link">DESPRE NOI</a>
          <a href="#contact" className="nav-link">CONTACT</a>
        </nav>
        
        {/* Hamburger Menu - mobile only */}
        <button className="hamburger-menu" onClick={toggleMenu}>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
        
        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="mobile-menu">
            <button className="close-menu" onClick={toggleMenu}>
              <span className="close-line"></span>
              <span className="close-line"></span>
            </button>
            <a href="#proiecte" className="mobile-nav-link">PROIECTE</a>
            <a href="#servicii" className="mobile-nav-link">SERVICII</a>
            <a href="#despre-noi" className="mobile-nav-link">DESPRE NOI</a>
            <a href="#contact" className="mobile-nav-link">CONTACT</a>
          </div>
        )}
        
        {/* Tagline - 4th column */}
        <div className="tagline-column">
          <p className="tagline">Designăm interioare atemporale cu eleganță și precizie.</p>
        </div>
        
        {/* Project Image - 1st to 6th column */}
        <div className="project-image-column">
          <img src={projectImage} alt="Project showcase" className="project-image" />
          <button className="image-button">Proiecte</button>
        </div>
        
        {/* Bathroom Image - 7th to 12th column */}
        <div className="bathroom-image-column">
          <img src={bathroomImage} alt="Bathroom design" className="bathroom-image" />
          <button className="image-button">Servicii</button>
        </div>
      </div>
    </div>
  );
}

export default App;
