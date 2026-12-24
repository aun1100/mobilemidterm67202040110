export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  emoji: string;
}

export type DeliveryMethod = 'pickup' | 'delivery';
export type Step = 'order' | 'summary' | 'confirmation';