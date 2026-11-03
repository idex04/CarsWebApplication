import { useNavigate } from 'react-router';
import CarForm from '../components/CarForm';
import type { NewCar } from '../models/Car';
import { createCar } from '../services/carService';

export default function CreateCarPage() {
  const navigate = useNavigate();

  async function handleCreate(car: NewCar) {
    const created = await createCar(car);
    navigate(`/cars/${created.id}`);
  }

  return (
    <div className="card">
      <h1>Dodaj nowy samochód</h1>
      <CarForm onSubmit={handleCreate} submitLabel="Dodaj samochód" />
    </div>
  );
}