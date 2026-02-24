import React, { useState } from 'react';
import AdminBreadcrumb from '@/components/admin/Breadcrumb';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, Download } from 'lucide-react';

interface Payment {
  id: string;
  transactionId: string;
  customer: string;
  amount: number;
  method: 'QRIS' | 'Bank Transfer' | 'E-Wallet';
  status: 'Pending' | 'Lunas' | 'Gagal';
  date: string;
}

const dummyPayments: Payment[] = [
  { id: 'PAY001', transactionId: 'TRX001', customer: 'Ahmad Surya', amount: 50000, method: 'QRIS', status: 'Lunas', date: '2024-01-01' },
  { id: 'PAY002', transactionId: 'TRX002', customer: 'Budi Santoso', amount: 100000, method: 'Bank Transfer', status: 'Pending', date: '2024-01-02' },
  { id: 'PAY003', transactionId: 'TRX003', customer: 'Citra Dewi', amount: 75000, method: 'E-Wallet', status: 'Lunas', date: '2024-01-03' },
  { id: 'PAY004', transactionId: 'TRX004', customer: 'Dedi Rahman', amount: 250000, method: 'QRIS', status: 'Gagal', date: '2024-01-04' },
  { id: 'PAY005', transactionId: 'TRX005', customer: 'Eka Putri', amount: 150000, method: 'Bank Transfer', status: 'Lunas', date: '2024-01-05' },
];

const getStatusBadgeVariant = (status: Payment['status']) => {
  switch (status) {
    case 'Pending':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'Lunas':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'Gagal':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getMethodBadgeVariant = (method: Payment['method']) => {
  switch (method) {
    case 'QRIS':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'Bank Transfer':
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'E-Wallet':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const Payments: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>(dummyPayments);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [methodFilter, setMethodFilter] = useState<string>('all');

  const handleStatusChange = (paymentId: string, newStatus: Payment['status']) => {
    setPayments(prevPayments =>
      prevPayments.map(payment =>
        payment.id === paymentId ? { ...payment, status: newStatus } : payment
      )
    );
  };

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;
    const matchesMethod = methodFilter === 'all' || payment.method === methodFilter;
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleExport = (format: 'csv' | 'excel') => {
    // Implementasi export akan ditambahkan nanti
    console.log(`Exporting as ${format}`);
  };

  return (
    <div className="space-y-6">
      <AdminBreadcrumb />
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Manajemen Pembayaran</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleExport('csv')} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
          <Button variant="outline" onClick={() => handleExport('excel')} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export Excel
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4 bg-white shadow-md rounded-xl">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Cari berdasarkan nama pelanggan atau ID transaksi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Lunas">Lunas</SelectItem>
              <SelectItem value="Gagal">Gagal</SelectItem>
            </SelectContent>
          </Select>
          <Select value={methodFilter} onValueChange={setMethodFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Metode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Metode</SelectItem>
              <SelectItem value="QRIS">QRIS</SelectItem>
              <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
              <SelectItem value="E-Wallet">E-Wallet</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Payments Table */}
      <Card className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-gray-600">ID Pembayaran</TableHead>
                <TableHead className="text-gray-600">ID Transaksi</TableHead>
                <TableHead className="text-gray-600">Pelanggan</TableHead>
                <TableHead className="text-gray-600">Jumlah</TableHead>
                <TableHead className="text-gray-600">Metode</TableHead>
                <TableHead className="text-gray-600">Status</TableHead>
                <TableHead className="text-gray-600">Tanggal</TableHead>
                <TableHead className="text-gray-600">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="text-gray-800 font-medium">{payment.id}</TableCell>
                  <TableCell className="text-gray-800">{payment.transactionId}</TableCell>
                  <TableCell className="text-gray-800">{payment.customer}</TableCell>
                  <TableCell className="text-gray-800">Rp {payment.amount.toLocaleString()}</TableCell>
                  <TableCell className="text-gray-800">
                    <Badge className={getMethodBadgeVariant(payment.method)}>
                      {payment.method}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-800">
                    <Badge className={getStatusBadgeVariant(payment.status)}>
                      {payment.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-800">{payment.date}</TableCell>
                  <TableCell className="text-gray-800">
                    <Select
                      value={payment.status}
                      onValueChange={(value: Payment['status']) => handleStatusChange(payment.id, value)}
                    >
                      <SelectTrigger className="w-32 bg-red-50 border-red-200 text-red-700 hover:bg-red-100 focus:ring-red-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Lunas">Lunas</SelectItem>
                        <SelectItem value="Gagal">Gagal</SelectItem>
                      </SelectContent>
                    </Select>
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

export default Payments;