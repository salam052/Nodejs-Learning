import { useState } from 'react';
import './Header.css';

// We accept an 'onNewPostClick' prop from the parent component
function Header({ onNewPostClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="main-header">
      <div className="header-container">
        <div className="header-logo">
          <a href="/">PostBoard</a>
        </div>

        <nav className={`header-nav ${isMenuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li><a href="/" className="nav-link">Home</a></li>
          </ul>
          <div className="header-cta-mobile">
            {/* Mobile New Post Button */}
            <button className="cta-button" onClick={onNewPostClick}>New Post</button>
          </div>
        </nav>

        {/* Desktop New Post Button */}
        <div className="header-cta-desktop">
          <button className="cta-button" onClick={onNewPostClick}>New Post</button>
        </div>

        <button 
          className={`hamburger ${isMenuOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>
    </header>
  );
}

export default Header;