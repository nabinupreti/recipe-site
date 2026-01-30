import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, Flame, Star } from 'lucide-react';
import { recipes } from '../data/recipes';

const Recipes = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [difficulty, setDifficulty] = useState('All');

    const filteredRecipes = recipes.filter(recipe => {
        const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDiff = difficulty === 'All' || recipe.difficulty === difficulty;
        return matchesSearch && matchesDiff;
    });

    return (
        <div className="page-padding">
            <div className="container">
                {/* Header & Filter */}
                <div className="recipes-header">
                    <h1>Explore Recipes</h1>
                    <p>Find the perfect dish for any occasion</p>

                    <div className="filter-bar glass">
                        <div className="search-wrapper">
                            <Search size={20} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search recipes..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="filter-wrapper">
                            <span>Difficulty:</span>
                            <select
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}
                            >
                                <option value="All">All Levels</option>
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Recipe Grid (Reusing styles from Home ideally, but duplicating for self-containment/isolation in this task) */}
                {filteredRecipes.length > 0 ? (
                    <div className="recipe-grid animate-fade-in">
                        {filteredRecipes.map((recipe) => (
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
                ) : (
                    <div className="no-results">
                        <h3>No recipes found</h3>
                        <p>Try adjusting your search filters.</p>
                    </div>
                )}
            </div>

            <style>{`
        .page-padding {
          padding: 3rem 0;
        }

        .recipes-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .recipes-header h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .filter-bar {
          background: white;
          padding: 1.5rem;
          border-radius: 15px;
          margin-top: 2rem;
          display: flex;
          gap: 2rem;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          box-shadow: var(--shadow);
        }

        .search-wrapper {
          position: relative;
          width: 300px;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--gray);
        }

        .search-wrapper input {
          width: 100%;
          padding: 12px 12px 12px 40px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 1rem;
          font-family: inherit;
        }

        .search-wrapper input:focus {
          outline: none;
          border-color: var(--primary);
        }

        .filter-wrapper {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .filter-wrapper select {
          padding: 10px 20px;
          border-radius: 8px;
          border: 1px solid #ddd;
          font-family: inherit;
          font-size: 1rem;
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
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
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
        
        .no-results {
          text-align: center;
          padding: 3rem;
          color: var(--gray);
        }
      `}</style>
        </div>
    );
};

export default Recipes;
