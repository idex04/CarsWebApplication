import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { bodyTypeLabels, fuelTypeLabels, type Car } from '../models/Car';
import { getCarById } from '../services/carService';

export default function CarDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    async function loadCar() {
      try {
        setLoading(true);
        setError(null);
        const data = await getCarById(id!, controller.signal);
        setCar(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Nie znaleziono samochodu.');
      } finally {
        setLoading(false);
      }
    }

    loadCar();
    return () => controller.abort();
  }, [id]);

  if (loading) return <p>Ładowanie szczegółów samochodu...</p>;
  if (error || !car) return <p className="error-msg">Błąd: {error}</p>;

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
          <strong>Rodzaj paliwa:</strong> {fuelTypeLabels[car.fuelType] ?? car.fuelType}
        </li>
        <li>
          <strong>Data produkcji:</strong> {car.productionDate}
        </li>
        <li>
          <strong>Średnie spalanie:</strong> {car.averageFuelConsumption} l/100km
        </li>
        <li>
          <strong>Typ nadwozia:</strong> {bodyTypeLabels[car.bodyType] ?? car.bodyType}
        </li>
      </ul>
      <div className="actions">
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