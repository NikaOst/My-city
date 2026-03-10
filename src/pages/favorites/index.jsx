import { Link } from 'react-router-dom';
import './styles.css';
import { initialCategories } from '../../data.js';
import { useEffect } from 'react';

function Favorites() {
  useEffect(() => {
    document.title = 'Favorites';
  }, []);
  const favoritePlaces = JSON.parse(localStorage.getItem('favoritePlaces')) || [];
  return (
    <div className="district-page">
      <div className="district-header">
        <Link to="/" className="back-link">
          ← Назад на главную
        </Link>
        <h1></h1>
      </div>
      <div className="places-section">
        <h2>Избранные места</h2>
        <div className="places-grid">
          {initialCategories.map((category) => {
            return category.places.map((place) => {
              if (favoritePlaces.includes(place.id)) {
                return (
                  <Link
                    to={`/categories/${category.id}/places/${place.id}`}
                    key={place.id}
                    className="place-card">
                    <div className="place-emoji">{place.image}</div>
                    <div className="place-info">
                      <h3>{place.name}</h3>
                      <p>{place.description.substring(0, 60)}...</p>
                      <span className="view-details">Подробнее →</span>
                    </div>
                  </Link>
                );
              }
            });
          })}
        </div>
      </div>
    </div>
  );
}
export default Favorites;
