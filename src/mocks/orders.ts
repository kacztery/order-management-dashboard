import { Order } from '@/types/order';

export const mockOrders: Order[] = [
  {
    id: '1',
    destinationCountry: 'Germany',
    shippingDate: '2026-03-20',
    price: 100,
  },
  {
    id: '2',
    destinationCountry: 'Poland',
    shippingDate: '2026-03-21',
    price: 200,
  },
  {
    id: '3',
    destinationCountry: 'France',
    shippingDate: '2026-03-22',
    price: 50,
  },
  {
    id: '4',
    destinationCountry: 'France',
    shippingDate: '2026-03-23',
    price: 100,
  },
];
