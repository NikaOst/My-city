import { districtsData } from '../../data';
import './styles.css';
import { Link } from 'react-router-dom';

function Discticts() {
  return (
    <div className="districts">
      <h1>Районы города</h1>
      <p className="subtitle">Выберите район, чтобы узнать о его достопримечательностях</p>
      <div className="districts-grid">
        {districtsData.map((discrict) => {
          return (
            <Link to={`/districts/${discrict.id}`} key={discrict.id} className="district-card">
              <h2>{discrict.name}</h2>
              <p>{discrict.description}</p>
              <div className="card-footer">
                <span className="places-count">{discrict.places.length} мест</span>
                <span className="view-link">Подробнее →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
export default Discticts;
