import type { Metadata } from 'next';

import { Nav } from '@/components/Nav/Nav';

import { OrdersProvider } from '@/context/orders-context';

import './globals.css';

export const metadata: Metadata = {
  title: 'Order Management Dashboard',
  description: 'A simple order management dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-linear-to-br from-gray-50 via-gray-50 to-gray-100">
        <Nav />
        <OrdersProvider>{children}</OrdersProvider>
      </body>
    </html>
  );
}
