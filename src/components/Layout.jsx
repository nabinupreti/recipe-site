import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChefHat, Menu, X, Instagram, Twitter, Mail } from 'lucide-react';
import '../styles/index.css';

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Recipes', path: '/recipes' },
    { name: 'About', path: '/about' },
  ];

  return (
    <div className="app-container">
      <nav className="navbar glass">
        <div className="container nav-content">
          <Link to="/" className="logo">
            <ChefHat size={32} color="var(--primary)" />
            <span>Nabin's <span className="text-primary">Recepie</span></span>
          </Link>

          <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <button className="menu-btn" onClick={toggleMenu}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <main className="main-content">
        {children}
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <h3>Nabin's Recepie</h3>
            <p>Cooking made simple, elegant, and delicious.</p>
          </div>
          <div className="footer-socials">
            <a href="#"><Instagram size={20} /></a>
            <a href="#"><Twitter size={20} /></a>
            <a href="#"><Mail size={20} /></a>
          </div>
          <p className="copyright">© 2024 Nabin's Recepie. All rights reserved.</p>
        </div>
      </footer>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1rem 0;
          transition: all 0.3s ease;
        }

        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          font-size: 1.5rem;
          color: var(--dark);
        }

        .text-primary { color: var(--primary); }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-link {
          font-weight: 500;
          position: relative;
          transition: color 0.3s;
        }

        .nav-link:hover, .nav-link.active {
          color: var(--primary);
        }

        .menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--dark);
        }

        .main-content {
          padding-top: 80px;
          min-height: 100vh;
        }

        .footer {
          background: var(--dark);
          color: var(--white);
          padding: 3rem 0;
          margin-top: 4rem;
        }

        .footer-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          text-align: center;
        }

        .footer-socials {
          display: flex;
          gap: 1.5rem;
        }

        .footer-socials a {
          color: var(--gray);
          transition: color 0.3s;
        }

        .footer-socials a:hover {
          color: var(--primary);
        }

        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 70px;
            right: 0;
            bottom: 0;
            width: 70%;
            background: var(--white);
            flex-direction: column;
            padding: 2rem;
            transform: translateX(100%);
            transition: transform 0.3s ease-in-out;
            box-shadow: -5px 0 15px rgba(0,0,0,0.1);
          }

          .nav-links.open {
            transform: translateX(0);
          }

          .menu-btn {
            display: block;
          }
        }
      `}</style>
    </div>
  );
};

export default Layout;
