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
}

export type NewCar = Omit<Car, 'id'>;

export const fuelTypeLabels: Record<number, string> = {
  0: 'Petrol',
  1: 'Diesel',
  2: 'Hybrid',
  3: 'Electric',
  4: 'LPG'
};

export const bodyTypeLabels: Record<number, string> = {
  0: 'Hatchback',
  1: 'Sedan',
  2: 'Kombi',
  3: 'SUV',
  4: 'Roadster'
};