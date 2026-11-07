import { Link } from 'react-router';
import { bodyTypeLabels, fuelTypeLabels, type Car } from '../models/Car';
import { useCarUiStore } from '../store/useCarUiStore';

interface CarCardProps {
  car: Car;
  onDelete: (id: string) => void;
}

export default function CarCard({ car, onDelete }: CarCardProps) {
  const isFavorite = useCarUiStore((state) =>
    state.favoriteCarIds.includes(car.id),
  );
  const toggleFavorite = useCarUiStore((state) => state.toggleFavorite);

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
          onClick={() => toggleFavorite(car.id)}
        >
          {isFavorite ? 'Ulubiony' : 'Ulubione'}
        </button>
        <Link to={`/cars/${car.id}`} className="btn btn-secondary">
          Szczegóły
        </Link>
        <Link to={`/cars/${car.id}/edit`} className="btn btn-warning">
          Edytuj
        </Link>
        <button
          type="button"
          onClick={() => onDelete(car.id)}
          className="btn btn-danger"
        >
          Usuń
        </button>
      </div>
    </div>
  );
}