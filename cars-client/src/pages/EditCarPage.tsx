import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import CarForm from '../components/CarForm';
import type { Car, NewCar } from '../models/Car';
import { getCarById, updateCar } from '../services/carService';

export default function EditCarPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    async function loadCar() {
      try {
        setLoading(true);
        const data = await getCarById(id!, controller.signal);
        setCar(data);
      } catch (caughtError) {
        if (axios.isCancel(caughtError)) {
          return;
        }
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : 'Błąd ładowania samochodu.',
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

  async function handleUpdate(updatedCar: NewCar) {
    if (!id) return;
    await updateCar(id, updatedCar);
    navigate(`/cars/${id}`);
  }

  if (loading) return <p>Ładowanie formularza edycji...</p>;
  if (error || !car) return <p className="error-msg">Błąd: {error}</p>;

  const { id: _, ...initialValues } = car;

  return (
    <div className="card">
      <h1>
        Edytuj samochód: {car.brand} {car.model}
      </h1>
      <CarForm
        initialValues={initialValues}
        onSubmit={handleUpdate}
        submitLabel="Zapisz zmiany"
      />
    </div>
  );
}