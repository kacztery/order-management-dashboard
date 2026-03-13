'use client';

import { useState } from 'react';

import { OrderForm } from '@/components/OrderFrom/OrderForm';
import { OrdersTable } from '@/components/OrdersTable/OrdersTable';

import { useOrders } from '@/context/orders-context';
import { Order } from '@/types/order';

export default function OrdersPage() {
  const { orders, addOrder, updateOrder, deleteOrder } = useOrders();

  const [editingOrder, setEditingOrder] = useState<Order | null>(null);

  const handleSubmit = (order: Order) => {
    if (editingOrder) {
      updateOrder(order.id, order);
      setEditingOrder(null);
    } else {
      addOrder(order);
    }
  };

  return (
    <main className="p-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">Orders</h1>

      <OrderForm
        key={editingOrder?.id ?? 'create'}
        initialData={editingOrder ?? undefined}
        onSubmit={handleSubmit}
        onCancel={() => setEditingOrder(null)}
      />

      <OrdersTable orders={orders} onDelete={deleteOrder} onEdit={setEditingOrder} />
    </main>
  );
}
