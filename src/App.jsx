import './App.css';
import { Route, Routes, Navigate } from 'react-router-dom';
import Home from './pages/home';
import Layout from './components/layout';
import Discticts from './pages/districts';
import Disctict from './pages/district';
import Place from './pages/place';
import NotFound from './pages/notfound';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="districts" element={<Discticts />} />
        <Route path="districts/:districtId" element={<Disctict />} />
        <Route path="districts/:districtId/places/:placeId" element={<Place />} />
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
