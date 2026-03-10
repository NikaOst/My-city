import { useParams, Link, Navigate } from 'react-router-dom';
import { initialCategories } from '../../data.js';
import { useState, useEffect } from 'react';
import todosData from '../../tasks.js';

const Place = () => {
  const { categoryId, placeId } = useParams();
  const [loading, setLoading] = useState(true);
  const [todos, setTodos] = useState(() => {
    const storedTodos = JSON.parse(localStorage.getItem('todos'));
    return storedTodos ? storedTodos : todosData;
  });
  const [favoritePlaces, setFavoritePlaces] = useState(() => {
    return JSON.parse(localStorage.getItem('favoritePlaces')) || [];
  });
  const [totalCompletedTasks, setTotalCompletedTasks] = useState(() => {
    return JSON.parse(localStorage.getItem('totalCompletedTasks')) || '';
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, [todos]);

  useEffect(() => {
    document.title = placeId.charAt(0).toUpperCase() + placeId.slice(1);
  }, [placeId]);

  const isFavorite = favoritePlaces.includes(placeId);
  const currentTodos = todos[placeId] || [];
  const [task, setTask] = useState('');

  const addToFavorites = () => {
    const newFavoritePlaces = [...favoritePlaces, placeId];
    localStorage.setItem('favoritePlaces', JSON.stringify(newFavoritePlaces));
    setFavoritePlaces(newFavoritePlaces);
  };

  const deleteFromFavorites = () => {
    const filteredFavPlaces = favoritePlaces.filter((place) => place !== placeId);
    localStorage.setItem('favoritePlaces', JSON.stringify(filteredFavPlaces));
    setFavoritePlaces(filteredFavPlaces);
  };

  // Ищем район
  const district = initialCategories.find((d) => d.id === categoryId);
  // Если район не найден - 404
  if (!district) {
    return <Navigate to="/404" replace />;
  }
  // Ищем место в районе
  const place = district.places.find((p) => p.id === placeId);

  // Если место не найдено - показываем сообщение
  if (!place) {
    return (
      <div className="place-not-found">
        <h2>Место не найдено</h2>
        <p>Извините, достопримечательность с таким названием не существует в этом районе.</p>
        <Link to={`/categories/${categoryId}`} className="back-button">
          Вернуться к категории
        </Link>
      </div>
    );
  }

  const toggleTask = (id, completed) => {
    if (!completed) {
      const completedTask = totalCompletedTasks + 1;
      localStorage.setItem('totalCompletedTasks', JSON.stringify(completedTask));
      setTotalCompletedTasks(completedTask);
    } else {
      const completedTask = totalCompletedTasks - 1;
      localStorage.setItem('totalCompletedTasks', JSON.stringify(completedTask));
      setTotalCompletedTasks(completedTask);
    }
    setTodos((prev) => {
      const placeTasks = prev[placeId] || [];
      const updatedTasks = placeTasks.map((task) => {
        if (task.id === id) {
          return { ...task, completed: !task.completed };
        }

        return task;
      });
      return { ...prev, [placeId]: updatedTasks };
    });
  };

  const handelClick = () => {
    setTodos((prev) => {
      const newTask = {
        id: Math.random() * 100000000000,
        text: task,
        completed: false,
      };
      const placeTasks = prev[placeId] || [];
      return { ...prev, [placeId]: [...placeTasks, newTask] };
    });
  };

  const handelDelete = (id) => {
    setTodos((prev) => {
      const placeTasks = prev[placeId] || [];
      const updatedTasks = placeTasks.filter((task) => {
        if (task.id !== id) {
          return task;
        }
      });
      return { ...prev, [placeId]: updatedTasks };
    });
  };

  return (
    <div className="place-page">
      <div className="place-header">
        <Link to={`/categories/${categoryId}`} className="back-link">
          ← Назад к достопримечательностям
        </Link>
      </div>
      <div className="place-detail">
        <div className="place-emoji-large">{place.image}</div>
        <h1>{place.name}</h1>
        <p className="place-full-description">{place.description}</p>
        {/* список задач */}
        <div>
          <div className="add-task">
            <div>
              <p>
                Выполнено задач:{' '}
                {currentTodos.reduce((count, task) => {
                  if (task.completed) {
                    count++;
                  }
                  return count;
                }, 0)}
                /{currentTodos.length}{' '}
              </p>
            </div>

            <p>Добавить новую задачу:</p>
            <input
              value={task}
              onChange={(event) => {
                setTask(event.target.value);
              }}
              type="text"
              placeholder="Задача..."
            />
            <button onClick={handelClick}>Добавить</button>
          </div>
          {loading ? (
            <div>Загрузка задач...</div>
          ) : (
            <div className="tasks-container">
              {currentTodos.map((task) => {
                return (
                  <div key={task.id}>
                    <input
                      checked={task.completed}
                      type="checkbox"
                      onChange={() => toggleTask(task.id, task.completed)}
                    />{' '}
                    <span>{task.text}</span>
                    <button onClick={() => handelDelete(task.id)}>X</button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div className="place-meta">
          <div className="meta-item">
            <span className="meta-label">Категория:</span>
            <Link to={`/categories/${categoryId}`} className="meta-value">
              {district.name}
            </Link>
          </div>
        </div>
        {/* Кнопка "Назад" */}
        <div className="place-buttons">
          <button onClick={() => window.history.back()} className="back-button">
            ← Назад
          </button>
          {isFavorite ? (
            <button onClick={() => deleteFromFavorites()} className="delete-button">
              Удалить из избранного
            </button>
          ) : (
            <button onClick={() => addToFavorites()} className="add-button">
              Добавить в избранное
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
export default Place;
