import React from 'react';
import { ChefHat, Mail, MapPin, Phone } from 'lucide-react';

const About = () => {
  return (
    <div className="page-padding">
      <div className="container">
        <div className="about-header">
          <h1>About Nabin's Recepie</h1>
          <p>We believe good food brings people together.</p>
        </div>

        <div className="about-grid">
          <div className="about-content">
            <h2>Our Story</h2>
            <p>
              Started in 2024, Nabin's Recepie was born from a simple idea: everyone deserves to eat well.
              Whether you are a professional chef or a home cook just starting out, our platform provides
              the inspiration and guidance you need to create masterpiece meals.
            </p>
            <p>
              Our recipes are curated from top chefs around the world, tested in our kitchens, and
              presented with easy-to-follow instructions. We focus on quality ingredients,
              balanced nutrition, and of course, incredible flavor.
            </p>

            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Recipes</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10k+</span>
                <span className="stat-label">Happy Cooks</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Tasty</span>
              </div>
            </div>
          </div>

          <div className="contact-card glass">
            <h3>Get in Touch</h3>
            <div className="contact-list">
              <div className="contact-item">
                <Mail className="icon" />
                <div>
                  <small>Email Us</small>
                  <span>hello@nabinsrecepie.com</span>
                </div>
              </div>
              <div className="contact-item">
                <Phone className="icon" />
                <div>
                  <small>Call Us</small>
                  <span>+1 (555) 123-4567</span>
                </div>
              </div>
              <div className="contact-item">
                <MapPin className="icon" />
                <div>
                  <small>Visit Us</small>
                  <span>123 Foodie Lane, NY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .page-padding {
          padding: 4rem 0;
        }

        .about-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .about-header h1 {
          font-size: 3.5rem;
          margin-bottom: 1rem;
        }

        .about-header p {
          color: var(--gray);
          font-size: 1.25rem;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .about-content h2 {
          font-size: 2rem;
          margin-bottom: 1.5rem;
        }

        .about-content p {
          color: var(--gray);
          line-height: 1.8;
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
        }

        .stats-grid {
          display: flex;
          gap: 3rem;
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(0,0,0,0.1);
        }

        .stat-item {
          display: flex;
          flex-direction: column;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--primary);
        }

        .stat-label {
          color: var(--gray);
          font-weight: 600;
        }

        .contact-card {
          padding: 2.5rem;
          border-radius: 20px;
          background: white;
          box-shadow: var(--shadow);
        }

        .contact-card h3 {
          font-size: 1.5rem;
          margin-bottom: 2rem;
        }

        .contact-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .contact-item .icon {
          color: var(--primary);
          padding: 10px;
          background: rgba(255, 107, 107, 0.1);
          border-radius: 12px;
          width: 44px;
          height: 44px;
        }

        .contact-item small {
          display: block;
          color: var(--gray);
          font-size: 0.85rem;
        }

        .contact-item span {
          font-weight: 600;
          color: var(--dark);
        }

        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default About;
