'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { Order } from '@/types/order';

type Props = {
  initialData?: Order;
  onSubmit: (order: Order) => void;
  onCancel?: () => void;
};

export function OrderForm({ initialData, onSubmit, onCancel }: Props) {
  const [country, setCountry] = useState(initialData?.destinationCountry ?? '');
  const [date, setDate] = useState(initialData?.shippingDate ?? '');
  const [price, setPrice] = useState(initialData?.price?.toString() ?? '');
  const [error, setError] = useState('');

  const resetForm = () => {
    setCountry('');
    setDate('');
    setPrice('');
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!country || !date || !price) {
      setError('All fields are required!');
      return;
    }

    const order: Order = {
      id: initialData?.id ?? crypto.randomUUID(),
      destinationCountry: country,
      shippingDate: date,
      price: Number(price),
    };

    onSubmit(order);
    resetForm();
  };

  const handleCancel = () => {
    resetForm();
    onCancel?.();
  };

  return (
    <Card className="mb-8 border pt-6 pb-0 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">{initialData ? 'Edit Order' : 'Create New Order'}</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                placeholder="e.g. Poland"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="shippingDate">Shipping Date</Label>
              <Input
                id="shippingDate"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price ($)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="flex items-end gap-2">
              <Button type="submit" className="flex-1">
                {initialData ? 'Update Order' : 'Add Order'}
              </Button>

              {initialData && (
                <Button type="button" variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              )}
            </div>
          </div>

          {error && (
            <div className="rounded-md bg-red-50 p-3">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}
        </form>
      </CardContent>

      <CardFooter className="border-t bg-muted/50 px-6 py-3">
        <p className="text-xs text-muted-foreground">All fields are required. Price must be a positive number.</p>
      </CardFooter>
    </Card>
  );
}
