import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { bodyTypeLabels, fuelTypeLabels, type Car } from '../models/Car';
import { deleteCar, getCars } from '../services/carService';

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadCars() {
      try {
        setLoading(true);
        setError(null);
        const data = await getCars(controller.signal);
        setCars(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Błąd pobierania danych.');
      } finally {
        setLoading(false);
      }
    }

    loadCars();
    return () => controller.abort();
  }, []);

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      'Czy na pewno chcesz usunąć ten samochód?'
    );
    if (!confirmed) return;

    try {
      await deleteCar(id);
      setCars((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Nie udało się usunąć samochodu.');
    }
  }

  const filteredCars = cars.filter((car) =>
    `${car.brand} ${car.model}`.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Ładowanie listy samochodów...</p>;
  if (error) return <p className="error-msg">Błąd: {error}</p>;

  return (
    <div>
      <div className="page-header">
        <h1>Lista samochodów</h1>
        <Link to="/cars/new" className="btn btn-primary">
          + Dodaj samochód
        </Link>
      </div>

      <div className="filter-box">
        <input
          type="text"
          placeholder="Filtruj po marce lub modelu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredCars.length === 0 ? (
        <p>Brak samochodów do wyświetlenia.</p>
      ) : (
        <div className="car-grid">
          {filteredCars.map((car) => (
            <div key={car.id} className="card car-item">
              <div>
                <h3>
                  {car.brand} {car.model}
                </h3>
                <p>
                  Nadwozie: {bodyTypeLabels[car.bodyType] ?? car.bodyType} | Paliwo:{' '}
                  {fuelTypeLabels[car.fuelType] ?? car.fuelType} | Pojemność:{' '}
                  {car.engineCapacity} cm³
                </p>
              </div>
              <div className="actions">
                <Link to={`/cars/${car.id}`} className="btn btn-secondary">
                  Szczegóły
                </Link>
                <Link to={`/cars/${car.id}/edit`} className="btn btn-warning">
                  Edytuj
                </Link>
                <button
                  onClick={() => handleDelete(car.id)}
                  className="btn btn-danger"
                >
                  Usuń
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}