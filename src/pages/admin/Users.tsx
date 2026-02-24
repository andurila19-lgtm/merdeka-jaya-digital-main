import React, { useState } from 'react';
import AdminBreadcrumb from '@/components/admin/Breadcrumb';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Customer {
  id: number;
  nama: string;
  nomorHP: string;
  email: string;
  totalTransaksi: number;
  totalPengeluaran: number;
  status: 'Aktif' | 'Tidak Aktif';
  tanggalBergabung: string;
  lastTransaction: string;
}

const dummyCustomers: Customer[] = [
  {
    id: 1,
    nama: 'Ahmad Surya',
    nomorHP: '081234567890',
    email: 'ahmad.surya@example.com',
    totalTransaksi: 45,
    totalPengeluaran: 2500000,
    status: 'Aktif',
    tanggalBergabung: '2023-01-15',
    lastTransaction: '2024-01-09 10:30:00'
  },
  {
    id: 2,
    nama: 'Budi Santoso',
    nomorHP: '081987654321',
    email: 'budi.santoso@example.com',
    totalTransaksi: 32,
    totalPengeluaran: 1850000,
    status: 'Aktif',
    tanggalBergabung: '2023-02-20',
    lastTransaction: '2024-01-08 15:45:00'
  },
  {
    id: 3,
    nama: 'Citra Dewi',
    nomorHP: '082345678901',
    email: 'citra.dewi@example.com',
    totalTransaksi: 28,
    totalPengeluaran: 1620000,
    status: 'Tidak Aktif',
    tanggalBergabung: '2023-03-10',
    lastTransaction: '2023-12-15 09:20:00'
  },
  {
    id: 4,
    nama: 'Dedi Rahman',
    nomorHP: '083456789012',
    email: 'dedi.rahman@example.com',
    totalTransaksi: 67,
    totalPengeluaran: 3200000,
    status: 'Aktif',
    tanggalBergabung: '2023-04-05',
    lastTransaction: '2024-01-09 14:15:00'
  },
  {
    id: 5,
    nama: 'Eka Putri',
    nomorHP: '084567890123',
    email: 'eka.putri@example.com',
    totalTransaksi: 23,
    totalPengeluaran: 1150000,
    status: 'Aktif',
    tanggalBergabung: '2023-05-12',
    lastTransaction: '2024-01-07 11:30:00'
  },
];

const Users: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>(dummyCustomers);

  const handleStatusToggle = (id: number) => {
    setCustomers(customers.map(customer => customer.id === id ? { ...customer, status: customer.status === 'Aktif' ? 'Tidak Aktif' : 'Aktif' } : customer));
  };

  return (
    <div className="space-y-6">
      <AdminBreadcrumb />
      <h1 className="text-3xl font-bold text-gray-800">Manajemen User</h1>
      <Card className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-gray-600">Nama</TableHead>
                <TableHead className="text-gray-600">Nomor HP</TableHead>
                <TableHead className="text-gray-600">Email</TableHead>
                <TableHead className="text-gray-600">Total Transaksi</TableHead>
                <TableHead className="text-gray-600">Total Pengeluaran</TableHead>
                <TableHead className="text-gray-600">Status</TableHead>
                <TableHead className="text-gray-600">Terakhir Transaksi</TableHead>
                <TableHead className="text-gray-600">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="text-gray-800 font-medium">{customer.nama}</TableCell>
                  <TableCell className="text-gray-800">{customer.nomorHP}</TableCell>
                  <TableCell className="text-gray-800">{customer.email}</TableCell>
                  <TableCell className="text-gray-800 font-semibold">{customer.totalTransaksi}</TableCell>
                  <TableCell className="text-gray-800 font-semibold text-green-600">Rp {customer.totalPengeluaran.toLocaleString()}</TableCell>
                  <TableCell className="text-gray-800">
                    <Badge variant={customer.status === 'Aktif' ? 'default' : 'destructive'} className={customer.status === 'Aktif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {customer.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-800 text-sm">{customer.lastTransaction}</TableCell>
                  <TableCell className="text-gray-800">
                    <Button
                      onClick={() => handleStatusToggle(customer.id)}
                      className={`px-3 py-1 text-xs ${customer.status === 'Aktif' ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'} text-white`}
                    >
                      {customer.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan'}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
};

export default Users;