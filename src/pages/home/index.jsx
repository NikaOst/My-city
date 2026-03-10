import { Link } from 'react-router-dom';
import './styles.css';
import { initialCategories } from '../../data.js';
import { useEffect } from 'react';

function Home() {
  useEffect(() => {
    document.title = 'Home';
  }, []);
  const favoritePlaces = JSON.parse(localStorage.getItem('favoritePlaces')) || [];
  const totalCompletedTasks = JSON.parse(localStorage.getItem('totalCompletedTasks')) || '';

  return (
    <div className="home">
      <div className="hero">
        <h1>Добро пожаловать в наш город!</h1>
        <p>Откройте для себя удивительные места и достопримечательности</p>
        <Link to="/categories" className="cta-button">
          Исследовать достопримечательности →
        </Link>
      </div>
      <div className="features">
        <h2>Почему стоит посетить наш город?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🏛️</span>
            <h3>Общее количество мест</h3>
            <p>
              {initialCategories.reduce((sum, category) => {
                return sum + category.places.length;
              }, 0)}
            </p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🌳</span>
            <h3>Количество избранных мест</h3>
            <p>{favoritePlaces.length}</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🎭</span>
            <h3>Количество выполненных задач</h3>
            <p>{totalCompletedTasks}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Home;
