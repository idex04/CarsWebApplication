import { Link } from 'react-router';
import { bodyTypeLabels, fuelTypeLabels, type Car } from '../models/Car';
import { useAuthStore } from '../store/useAuthStore';
import { useCarUiStore } from '../store/useCarUiStore';

interface CarCardProps {
  car: Car;
  onDelete: (id: string) => void;
}

export default function CarCard({ car, onDelete }: CarCardProps) {
  const user = useAuthStore((state) => state.user);
  const favoriteCarIdsByUser = useCarUiStore(
    (state) => state.favoriteCarIdsByUser,
  );
  const toggleFavorite = useCarUiStore((state) => state.toggleFavorite);

  const favoriteCarIds = user ? (favoriteCarIdsByUser[user.id] ?? []) : [];
  const isFavorite = favoriteCarIds.includes(car.id);
  const isAdmin = user?.roles.includes('Admin') ?? false;

  return (
    <div className="card car-item">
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
        <Link to={`/cars/${car.id}`} className="btn btn-secondary">
          Szczegóły
        </Link>
        <Link to={`/cars/${car.id}/edit`} className="btn btn-warning">
          Edytuj
        </Link>
        {isAdmin && (
          <button
            type="button"
            onClick={() => onDelete(car.id)}
            className="btn btn-danger"
          >
            Usuń
          </button>
        )}
      </div>
    </div>
  );
}