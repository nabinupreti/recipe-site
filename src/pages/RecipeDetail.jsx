import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Flame, ArrowLeft, CheckCircle } from 'lucide-react';
import { recipes } from '../data/recipes';

const RecipeDetail = () => {
    const { id } = useParams();
    const recipe = recipes.find(r => r.id === parseInt(id));

    if (!recipe) {
        return (
            <div className="container error-container">
                <h2>Recipe not found</h2>
                <Link to="/recipes" className="btn btn-primary">Back to Recipes</Link>
            </div>
        );
    }

    return (
        <div className="recipe-detail-page">
            <div className="container">
                <Link to="/recipes" className="back-link">
                    <ArrowLeft size={20} /> Back to Recipes
                </Link>

                <div className="detail-grid">
                    <div className="detail-image-wrapper glass">
                        <img src={recipe.image} alt={recipe.title} className="detail-image" />
                    </div>

                    <div className="detail-content">
                        <h1 className="detail-title">{recipe.title}</h1>
                        <p className="detail-desc">{recipe.description}</p>

                        <div className="detail-meta">
                            <div className="meta-card glass">
                                <Clock size={24} color="var(--primary)" />
                                <span>{recipe.time}</span>
                                <small>Cook Time</small>
                            </div>
                            <div className="meta-card glass">
                                <Flame size={24} color="var(--primary)" />
                                <span>{recipe.calories}</span>
                                <small>Calories</small>
                            </div>
                            <div className="meta-card glass">
                                <div className={`difficulty-badge ${recipe.difficulty.toLowerCase()}`}>
                                    {recipe.difficulty}
                                </div>
                                <small>Difficulty</small>
                            </div>
                        </div>

                        <div className="ingredients-section glass">
                            <h3>Ingredients</h3>
                            <ul className="ingredients-list">
                                {recipe.ingredients.map((ing, index) => (
                                    <li key={index} className="ingredient-item">
                                        <CheckCircle size={18} color="var(--secondary)" />
                                        {ing}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="instructions-section">
                            <h3>Instructions</h3>
                            <p>
                                1. Preparation steps would go here. This is a demo app so we use placeholder instructions.<br /><br />
                                2. Mix ingredients in a bowl.<br /><br />
                                3. Cook according to the recipe type (bake, fry, etc).<br /><br />
                                4. Serve hot and enjoy!
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .recipe-detail-page {
          padding: 2rem 0;
        }

        .error-container {
          text-align: center;
          padding: 5rem 0;
        }
        
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--gray);
          margin-bottom: 2rem;
          font-weight: 500;
        }
        
        .back-link:hover {
          color: var(--primary);
        }

        .detail-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: start;
        }

        .detail-image-wrapper {
          border-radius: 30px;
          overflow: hidden;
          box-shadow: var(--shadow);
          padding: 10px;
          background: white;
        }

        .detail-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 20px;
          aspect-ratio: 4/3;
        }

        .detail-title {
          font-size: 3rem;
          line-height: 1.1;
          margin-bottom: 1rem;
        }

        .detail-desc {
          color: var(--gray);
          font-size: 1.1rem;
          margin-bottom: 2rem;
        }

        .detail-meta {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-bottom: 2.5rem;
        }

        .meta-card {
          padding: 1.5rem;
          border-radius: 15px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          background: white;
        }

        .meta-card span {
          font-weight: 700;
          font-size: 1.1rem;
        }

        .meta-card small {
          color: var(--gray);
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .difficulty-badge {
          font-weight: 700;
          color: inherit;
        }
        .difficulty-badge.easy { color: #00897B; }
        .difficulty-badge.medium { color: #FFB300; }
        .difficulty-badge.hard { color: #E53935; }

        .ingredients-section {
          background: white;
          padding: 2rem;
          border-radius: 20px;
          margin-bottom: 2rem;
        }

        .ingredients-section h3, .instructions-section h3 {
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        }

        .ingredients-list {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .ingredient-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 500;
        }

        .instructions-section {
          padding: 2rem;
          background: #fff;
          border-radius: 20px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
        }

        @media (max-width: 900px) {
          .detail-grid {
            grid-template-columns: 1fr;
          }
          
          .detail-title {
            font-size: 2.5rem;
          }
        }
      `}</style>
        </div>
    );
};

export default RecipeDetail;
