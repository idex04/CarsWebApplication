import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { bodyTypeLabels, fuelTypeLabels, type Car } from '../models/Car';
import { getCarById } from '../services/carService';
import { useAuthStore } from '../store/useAuthStore';
import { useCarUiStore } from '../store/useCarUiStore';

export default function CarDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const user = useAuthStore((state) => state.user);
  const favoriteCarIdsByUser = useCarUiStore(
    (state) => state.favoriteCarIdsByUser,
  );
  const toggleFavorite = useCarUiStore((state) => state.toggleFavorite);

  const favoriteCarIds = user ? (favoriteCarIdsByUser[user.id] ?? []) : [];

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    async function loadCar() {
      try {
        setLoading(true);
        setError(null);
        const data = await getCarById(id!, controller.signal);
        setCar(data);
      } catch (caughtError) {
        if (axios.isCancel(caughtError)) {
          return;
        }
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : 'Nie znaleziono samochodu.',
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCar();
    return () => controller.abort();
  }, [id]);

  if (loading) return <p>Ładowanie szczegółów samochodu...</p>;
  if (error || !car) return <p className="error-msg">Błąd: {error}</p>;

  const isFavorite = favoriteCarIds.includes(car.id);

  return (
    <div className="card">
      <h1>
        {car.brand} {car.model}
      </h1>
      <ul className="details-list">
        <li>
          <strong>ID:</strong> {car.id}
        </li>
        <li>
          <strong>Marka:</strong> {car.brand}
        </li>
        <li>
          <strong>Model:</strong> {car.model}
        </li>
        <li>
          <strong>Liczba drzwi:</strong> {car.doorsNumber}
        </li>
        <li>
          <strong>Pojemność bagażnika:</strong> {car.luggageCapacity} l
        </li>
        <li>
          <strong>Pojemność silnika:</strong> {car.engineCapacity} cm³
        </li>
        <li>
          <strong>Rodzaj paliwa:</strong>{' '}
          {fuelTypeLabels[car.fuelType] ?? car.fuelType}
        </li>
        <li>
          <strong>Data produkcji:</strong> {car.productionDate.slice(0, 10)}
        </li>
        <li>
          <strong>Średnie spalanie:</strong> {car.averageFuelConsumption}{' '}
          l/100km
        </li>
        <li>
          <strong>Typ nadwozia:</strong>{' '}
          {bodyTypeLabels[car.bodyType] ?? car.bodyType}
        </li>
      </ul>
      <div className="actions">
        <button
          type="button"
          className={
            isFavorite
              ? 'btn favorite-button active-favorite'
              : 'btn favorite-button'
          }
          onClick={() => {
            if (user) {
              toggleFavorite(user.id, car.id);
            }
          }}
        >
          {isFavorite ? 'Ulubiony' : 'Ulubione'}
        </button>
        <Link to={`/cars/${car.id}/edit`} className="btn btn-warning">
          Edytuj
        </Link>
        <Link to="/cars" className="btn btn-secondary">
          Powrót do listy
        </Link>
      </div>
    </div>
  );
}