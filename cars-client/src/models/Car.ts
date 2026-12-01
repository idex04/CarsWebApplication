import type { CarPhoto } from './CarPhoto';
import type { Feature } from './Feature';

export interface Car {
  id: string;
  brand: string;
  model: string;
  doorsNumber: number;
  luggageCapacity: number;
  engineCapacity: number;
  fuelType: number;
  productionDate: string;
  averageFuelConsumption: number;
  bodyType: number;
  photos: CarPhoto[];
  features: Feature[];
}

export type NewCar = Omit<Car, 'id' | 'photos' | 'features'>;

export const fuelTypeLabels: Record<number, string> = {
  0: 'Petrol',
  1: 'Diesel',
  2: 'Hybrid',
  3: 'Electric',
  4: 'LPG',
};

export const bodyTypeLabels: Record<number, string> = {
  0: 'Hatchback',
  1: 'Sedan',
  2: 'Kombi',
  3: 'SUV',
  4: 'Roadster',
};