'use client';

import { format } from 'date-fns';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

import { Order } from '@/types/order';

type Props = {
  orders: Order[];
  onDelete: (id: string) => void;
  onEdit: (order: Order) => void;
};

export function OrdersTable({ orders, onDelete, onEdit }: Props) {
  if (orders.length === 0) {
    return (
      <Card className="mt-8">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <p className="text-lg text-muted-foreground">No orders yet.</p>
          <p className="text-sm text-muted-foreground">Add your first order using the form above.</p>
        </CardContent>
      </Card>
    );
  }

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch {
      return dateString;
    }
  };

  return (
    <Card className="mt-8">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Orders List</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="w-1/4 font-semibold">Country</TableHead>
              <TableHead className="w-1/4 font-semibold">Shipping Date</TableHead>
              <TableHead className="w-1/4 font-semibold">Price</TableHead>
              <TableHead className="w-1/4 text-right font-semibold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id} className="group hover:bg-muted/30">
                <TableCell className="font-medium">{order.destinationCountry}</TableCell>
                <TableCell>{formatDate(order.shippingDate)}</TableCell>
                <TableCell>
                  <span className="rounded-md bg-green-50 px-2 py-1 text-sm font-medium text-green-700">
                    ${order.price.toFixed(2)}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2 opacity-100 transition-opacity group-hover:opacity-100 sm:opacity-70">
                    <Button variant="outline" size="sm" onClick={() => onEdit(order)} className="h-8 px-3 text-xs">
                      Edit
                    </Button>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="sm" className="h-8 px-3 text-xs">
                          Delete
                        </Button>
                      </AlertDialogTrigger>

                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete order for {order.destinationCountry}?</AlertDialogTitle>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => onDelete(order.id)}>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
