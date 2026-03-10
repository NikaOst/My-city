import { useParams, Link, Navigate } from 'react-router-dom';
import { initialCategories } from '../../data.js';
import { useEffect } from 'react';

function Category() {
  useEffect(() => {
    document.title = 'Places';
  }, []);

  const { categoryId } = useParams();
  const category = initialCategories.find((category) => category.id === categoryId);
  return (
    <div className="district-page">
      <div className="district-header">
        <Link to="/categories" className="back-link">
          ← Назад к категориям
        </Link>
        <h1>
          {category.icon} {category.name}
        </h1>
      </div>
      <div className="places-section">
        <h2>Достопримечательности</h2>
        <div className="places-grid">
          {category.places.map((place) => (
            <Link
              to={`/categories/${categoryId}/places/${place.id}`}
              key={place.id}
              className="place-card">
              <div className="place-emoji">{place.image}</div>
              <div className="place-info">
                <h3>{place.name}</h3>
                <p>{place.description.substring(0, 60)}...</p>
                <span className="view-details">Подробнее →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
export default Category;
