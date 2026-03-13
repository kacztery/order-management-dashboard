import { Order } from '@/types/order';

export function getMetrics(orders: Order[]) {
  const totalOrders = orders.length;

  const totalPrice = orders.reduce((sum, order) => sum + order.price, 0);

  const uniqueCountries = new Set(orders.map((o) => o.destinationCountry)).size;

  return {
    totalOrders,
    totalPrice,
    uniqueCountries,
  };
}
