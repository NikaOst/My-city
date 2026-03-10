import './App.css';
import { Route, Routes, Navigate } from 'react-router-dom';
import Home from './pages/home';
import Layout from './components/layout';
import Categories from './pages/categories';
import Category from './pages/category';
import Place from './pages/place';
import NotFound from './pages/notfound';
import Favorites from './pages/favorites';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="categories" element={<Categories />} />
        <Route path="categories/:categoryId" element={<Category />} />
        <Route path="categories/:categoryId/places/:placeId" element={<Place />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="about" />
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

// Главная (/) — приветствие и статистика
// Категории мест (/categories) — список категорий (парки, музеи, рестораны)
// Избранное (/favorites) — места, которые пользователь добавил в избранное
// О приложении (/about) — информация о приложении

export default App;
