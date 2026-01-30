import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Flame } from 'lucide-react';
import { recipes } from '../data/recipes';

const Home = () => {
  const featuredRecipes = recipes.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content container">
          <h1 className="hero-title animate-fade-in">
            Taste the <span className="text-primary">Extraordinary</span>
          </h1>
          <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Discover gourmet recipes you can make at home. Elevate your culinary skills with our curated collection.
          </p>
          <div className="hero-cta animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Link to="/recipes" className="btn btn-primary">
              Explore Recipes <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn btn-outline">
              Learn More
            </Link>
          </div>
        </div>
        <div className="hero-overlay"></div>
      </section>

      {/* Featured Section */}
      <section className="featured container section-padding">
        <div className="section-header">
          <h2>Featured Delicacies</h2>
          <p>Hand-picked recipes for this week</p>
        </div>

        <div className="recipe-grid">
          {featuredRecipes.map((recipe) => (
            <Link to={`/recipe/${recipe.id}`} key={recipe.id} className="recipe-card glass">
              <div className="recipe-image-wrapper">
                <img src={recipe.image} alt={recipe.title} className="recipe-image" />
                <div className="recipe-overlay">
                  <span className="view-btn">View Recipe</span>
                </div>
              </div>
              <div className="recipe-content">
                <div className="recipe-meta">
                  <span className="meta-item"><Clock size={16} /> {recipe.time}</span>
                  <span className="meta-item"><Flame size={16} /> {recipe.calories} kcal</span>
                </div>
                <h3 className="recipe-title">{recipe.title}</h3>
                <p className="recipe-desc">{recipe.description}</p>
                <div className="recipe-footer">
                  <span className={`difficulty ${recipe.difficulty.toLowerCase()}`}>
                    {recipe.difficulty}
                  </span>
                  <div className="rating">
                    <Star size={16} fill="var(--primary)" color="var(--primary)" />
                    <span>4.8</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <style>{`
        .hero {
          position: relative;
          height: 80vh;
          min-height: 500px;
          display: flex;
          align-items: center;
          background-image: url('https://assets.epicurious.com/photos/63c986626b77f4980eb680d9/1:1/w_4513,h_4513,c_limit/KnifeCuts_HERO_011323_45607.jpg?auto=format&fit=crop&q=80&w=1920');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          margin-top: -80px; /* Offset for fixed navbar */
          padding-top: 80px;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.3));
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          color: var(--white);
          max-width: 800px;
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          margin-bottom: 2.5rem;
          opacity: 0.9;
          max-width: 600px;
        }

        .hero-cta {
          display: flex;
          gap: 1rem;
        }

        .section-padding {
          padding: 5rem 20px;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-header h2 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          color: var(--dark);
        }

        .section-header p {
          color: var(--gray);
          font-size: 1.1rem;
        }

        .recipe-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2rem;
        }

        .recipe-card {
          border-radius: 20px;
          overflow: hidden;
          background: var(--white);
          transition: transform 0.3s, box-shadow 0.3s;
          text-decoration: none;
          color: inherit;
        }

        .recipe-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow);
        }

        .recipe-image-wrapper {
          position: relative;
          height: 220px;
          overflow: hidden;
        }

        .recipe-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s;
        }

        .recipe-card:hover .recipe-image {
          transform: scale(1.05);
        }

        .recipe-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .recipe-card:hover .recipe-overlay {
          opacity: 1;
        }

        .view-btn {
          background: var(--white);
          color: var(--dark);
          padding: 10px 20px;
          border-radius: 30px;
          font-weight: 600;
          transform: translateY(20px);
          transition: transform 0.3s;
        }

        .recipe-card:hover .view-btn {
          transform: translateY(0);
        }

        .recipe-content {
          padding: 1.5rem;
        }

        .recipe-meta {
          display: flex;
          gap: 1rem;
          font-size: 0.85rem;
          color: var(--gray);
          margin-bottom: 0.8rem;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .recipe-title {
          font-size: 1.4rem;
          margin-bottom: 0.5rem;
          line-height: 1.3;
        }

        .recipe-desc {
          color: var(--gray);
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .recipe-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(0,0,0,0.05);
          padding-top: 1rem;
        }

        .difficulty {
          font-size: 0.8rem;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 12px;
          text-transform: uppercase;
        }

        .difficulty.easy { background: #E0F2F1; color: #00897B; }
        .difficulty.medium { background: #FFF8E1; color: #FFB300; }
        .difficulty.hard { background: #FFEBEE; color: #E53935; }

        .rating {
          display: flex;
          align-items: center;
          gap: 4px;
          font-weight: 600;
          color: var(--dark);
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
