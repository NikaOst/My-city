import { initialCategories } from '../../data';
import './styles.css';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

function Categories() {
  useEffect(() => {
    document.title = 'Categories';
  }, []);

  return (
    <div className="districts">
      <h1>Категории</h1>
      <p className="subtitle">Выберите категорию</p>
      <div className="districts-grid">
        {initialCategories.map((category) => {
          return (
            <Link to={`/categories/${category.id}`} key={category.id} className="district-card">
              <div>
                <h2>
                  {category.icon} {category.name}
                </h2>
              </div>

              <div className="card-footer">
                <span className="places-count">{category.places.length} мест</span>
                <span className="view-link">Подробнее →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
export default Categories;
