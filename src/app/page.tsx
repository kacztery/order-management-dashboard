'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { getMetrics } from '@/utils/metrics';

import { useOrders } from '@/context/orders-context';

export default function Home() {
  const { orders } = useOrders();

  const metrics = getMetrics(orders);

  return (
    <main className="p-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">Dashboard</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="transition-shadow hover:shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{metrics.totalOrders}</p>
          </CardContent>
        </Card>

        <Card className="transition-shadow hover:shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Price</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">${metrics.totalPrice.toFixed(2)}</p>
          </CardContent>
        </Card>

        <Card className="transition-shadow hover:shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Unique Countries</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{metrics.uniqueCountries}</p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
