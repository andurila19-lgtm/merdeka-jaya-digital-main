import React, { useState } from 'react';
import AdminBreadcrumb from '@/components/admin/Breadcrumb';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Download } from 'lucide-react';

interface Transaction {
  id: string;
  customer: string;
  customerPhone: string;
  product: string;
  category: string;
  operator: string;
  nominal: number;
  price: number;
  paymentMethod: 'QRIS' | 'Bank Transfer' | 'E-Wallet';
  status: 'Pending' | 'Diproses' | 'Berhasil' | 'Gagal';
  date: string;
  notes?: string;
}

const dummyTransactions: Transaction[] = [
  {
    id: 'TRX001',
    customer: 'Ahmad Surya',
    customerPhone: '081234567890',
    product: 'Pulsa Telkomsel 50rb',
    category: 'Pulsa',
    operator: 'Telkomsel',
    nominal: 50000,
    price: 50000,
    paymentMethod: 'QRIS',
    status: 'Berhasil',
    date: '2024-01-09 10:30:00'
  },
  {
    id: 'TRX002',
    customer: 'Budi Santoso',
    customerPhone: '081987654321',
    product: 'Paket Data Indosat 10GB',
    category: 'Paket Data',
    operator: 'Indosat',
    nominal: 100000,
    price: 100000,
    paymentMethod: 'Bank Transfer',
    status: 'Diproses',
    date: '2024-01-09 11:15:00'
  },
  {
    id: 'TRX003',
    customer: 'Citra Dewi',
    customerPhone: '082345678901',
    product: 'Token Listrik 100rb',
    category: 'Token Listrik',
    operator: 'PLN',
    nominal: 100000,
    price: 100000,
    paymentMethod: 'E-Wallet',
    status: 'Berhasil',
    date: '2024-01-09 12:00:00'
  },
  {
    id: 'TRX004',
    customer: 'Dedi Rahman',
    customerPhone: '083456789012',
    product: 'Pulsa XL 25rb',
    category: 'Pulsa',
    operator: 'XL',
    nominal: 25000,
    price: 25000,
    paymentMethod: 'QRIS',
    status: 'Gagal',
    date: '2024-01-09 13:45:00',
    notes: 'Pembayaran gagal - saldo tidak mencukupi'
  },
  {
    id: 'TRX005',
    customer: 'Eka Putri',
    customerPhone: '084567890123',
    product: 'eSIM Telkomsel',
    category: 'eSIM',
    operator: 'Telkomsel',
    nominal: 50000,
    price: 50000,
    paymentMethod: 'Bank Transfer',
    status: 'Pending',
    date: '2024-01-09 14:20:00'
  },
];

const getStatusBadgeVariant = (status: Transaction['status']) => {
  switch (status) {
    case 'Pending':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'Diproses':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'Berhasil':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'Gagal':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const Orders: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(dummyTransactions);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [operatorFilter, setOperatorFilter] = useState<string>('all');

  const handleStatusChange = (transactionId: string, newStatus: Transaction['status']) => {
    setTransactions(prevTransactions =>
      prevTransactions.map(transaction =>
        transaction.id === transactionId ? { ...transaction, status: newStatus } : transaction
      )
    );
  };

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.product.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || transaction.category === categoryFilter;
    const matchesOperator = operatorFilter === 'all' || transaction.operator === operatorFilter;
    return matchesSearch && matchesStatus && matchesCategory && matchesOperator;
  });

  const handleExport = (format: 'csv' | 'excel') => {
    // Implementasi export akan ditambahkan nanti
    console.log(`Exporting transactions as ${format}`);
  };

  return (
    <div className="space-y-6">
      <AdminBreadcrumb />
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Manajemen Transaksi</h1>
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
                placeholder="Cari berdasarkan ID, nama pelanggan, atau produk..."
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
              <SelectItem value="Diproses">Diproses</SelectItem>
              <SelectItem value="Berhasil">Berhasil</SelectItem>
              <SelectItem value="Gagal">Gagal</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Kategori" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Kategori</SelectItem>
              <SelectItem value="Pulsa">Pulsa</SelectItem>
              <SelectItem value="Paket Data">Paket Data</SelectItem>
              <SelectItem value="eSIM">eSIM</SelectItem>
              <SelectItem value="Token Listrik">Token Listrik</SelectItem>
              <SelectItem value="Voucher Digital">Voucher Digital</SelectItem>
            </SelectContent>
          </Select>
          <Select value={operatorFilter} onValueChange={setOperatorFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Operator" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Operator</SelectItem>
              <SelectItem value="Telkomsel">Telkomsel</SelectItem>
              <SelectItem value="Indosat">Indosat</SelectItem>
              <SelectItem value="XL">XL</SelectItem>
              <SelectItem value="Axis">Axis</SelectItem>
              <SelectItem value="PLN">PLN</SelectItem>
              <SelectItem value="Gojek">Gojek</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      <Card className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-gray-600">ID Transaksi</TableHead>
                <TableHead className="text-gray-600">Pelanggan</TableHead>
                <TableHead className="text-gray-600">Produk</TableHead>
                <TableHead className="text-gray-600">Operator</TableHead>
                <TableHead className="text-gray-600">Harga</TableHead>
                <TableHead className="text-gray-600">Pembayaran</TableHead>
                <TableHead className="text-gray-600">Status</TableHead>
                <TableHead className="text-gray-600">Tanggal</TableHead>
                <TableHead className="text-gray-600">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="text-gray-800 font-medium">{transaction.id}</TableCell>
                  <TableCell className="text-gray-800">
                    <div>
                      <div className="font-medium">{transaction.customer}</div>
                      <div className="text-sm text-gray-500">{transaction.customerPhone}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-800">
                    <div>
                      <div className="font-medium">{transaction.product}</div>
                      <div className="text-sm text-gray-500">{transaction.category}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-800">{transaction.operator}</TableCell>
                  <TableCell className="text-gray-800 font-semibold">Rp {transaction.price.toLocaleString()}</TableCell>
                  <TableCell className="text-gray-800">
                    <Badge variant="outline" className="text-xs">
                      {transaction.paymentMethod}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-800">
                    <Badge className={getStatusBadgeVariant(transaction.status)}>
                      {transaction.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-800 text-sm">{transaction.date}</TableCell>
                  <TableCell className="text-gray-800">
                    <Select
                      value={transaction.status}
                      onValueChange={(value: Transaction['status']) => handleStatusChange(transaction.id, value)}
                    >
                      <SelectTrigger className="w-32 bg-red-50 border-red-200 text-red-700 hover:bg-red-100 focus:ring-red-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Diproses">Diproses</SelectItem>
                        <SelectItem value="Berhasil">Berhasil</SelectItem>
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

export default Orders;