import { useState, type FormEvent } from 'react';
import { bodyTypeLabels, fuelTypeLabels, type NewCar } from '../models/Car';

interface CarFormProps {
  initialValues?: NewCar;
  onSubmit: (car: NewCar) => Promise<void>;
  submitLabel: string;
}

const defaultCar: NewCar = {
  brand: '',
  model: '',
  doorsNumber: 5,
  luggageCapacity: 400,
  engineCapacity: 1600,
  fuelType: 0,
  productionDate: '2023-01-01',
  averageFuelConsumption: 6.0,
  bodyType: 0
};

export default function CarForm({
  initialValues = defaultCar,
  onSubmit,
  submitLabel
}: CarFormProps) {
  const [formData, setFormData] = useState<NewCar>(initialValues);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        ...formData,
        doorsNumber: Number(formData.doorsNumber),
        luggageCapacity: Number(formData.luggageCapacity),
        engineCapacity: Number(formData.engineCapacity),
        fuelType: Number(formData.fuelType),
        averageFuelConsumption: Number(formData.averageFuelConsumption),
        bodyType: Number(formData.bodyType)
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Błąd zapisu danych.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="car-form" onSubmit={handleSubmit}>
      {error && <p className="error-msg">{error}</p>}

      <label>
        Marka
        <input
          type="text"
          required
          value={formData.brand}
          onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
        />
      </label>

      <label>
        Model
        <input
          type="text"
          required
          value={formData.model}
          onChange={(e) => setFormData({ ...formData, model: e.target.value })}
        />
      </label>

      <label>
        Liczba drzwi
        <input
          type="number"
          min={2}
          max={5}
          required
          value={formData.doorsNumber}
          onChange={(e) =>
            setFormData({ ...formData, doorsNumber: Number(e.target.value) })
          }
        />
      </label>

      <label>
        Pojemność bagażnika (l)
        <input
          type="number"
          min={0}
          required
          value={formData.luggageCapacity}
          onChange={(e) =>
            setFormData({ ...formData, luggageCapacity: Number(e.target.value) })
          }
        />
      </label>

      <label>
        Pojemność silnika (cm³)
        <input
          type="number"
          min={1}
          required
          value={formData.engineCapacity}
          onChange={(e) =>
            setFormData({ ...formData, engineCapacity: Number(e.target.value) })
          }
        />
      </label>

      <label>
        Rodzaj paliwa
        <select
          value={formData.fuelType}
          onChange={(e) =>
            setFormData({ ...formData, fuelType: Number(e.target.value) })
          }
        >
          {Object.entries(fuelTypeLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Data produkcji
        <input
          type="date"
          required
          value={formData.productionDate.slice(0, 10)}
          onChange={(e) =>
            setFormData({ ...formData, productionDate: e.target.value })
          }
        />
      </label>

      <label>
        Średnie spalanie (l/100km)
        <input
          type="number"
          step="0.1"
          min={0.1}
          required
          value={formData.averageFuelConsumption}
          onChange={(e) =>
            setFormData({
              ...formData,
              averageFuelConsumption: Number(e.target.value)
            })
          }
        />
      </label>

      <label>
        Typ nadwozia
        <select
          value={formData.bodyType}
          onChange={(e) =>
            setFormData({ ...formData, bodyType: Number(e.target.value) })
          }
        >
          {Object.entries(bodyTypeLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Zapisywanie...' : submitLabel}
      </button>
    </form>
  );
}