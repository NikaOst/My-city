import { Link } from 'react-router-dom';
import { useEffect } from 'react';

function NotFound() {
  useEffect(() => {
    document.title = 'Not Found';
  }, []);
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Страница не найдена</h2>
      <p>Извините, запрашиваемая страница не существует.</p>
      <Link to="/" className="home-link">
        Вернуться на главную
      </Link>
    </div>
  );
}
export default NotFound;
