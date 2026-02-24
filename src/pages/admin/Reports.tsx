import React, { useState } from 'react';
import AdminBreadcrumb from '@/components/admin/Breadcrumb';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Download, FileText, TrendingUp, DollarSign, Package, Users } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Reports: React.FC = () => {
  const [dateRange, setDateRange] = useState('30days');
  const [reportType, setReportType] = useState('sales');

  // Data dummy untuk laporan
  const salesData = [
    { month: 'Jan', sales: 12500000, transactions: 1250 },
    { month: 'Feb', sales: 15200000, transactions: 1520 },
    { month: 'Mar', sales: 18700000, transactions: 1870 },
    { month: 'Apr', sales: 22300000, transactions: 2230 },
    { month: 'May', sales: 25800000, transactions: 2580 },
    { month: 'Jun', sales: 28900000, transactions: 2890 },
  ];

  const productData = [
    { name: 'Pulsa Telkomsel', sales: 4500000, percentage: 25 },
    { name: 'Paket Data Indosat', sales: 3800000, percentage: 21 },
    { name: 'Token Listrik', sales: 3200000, percentage: 18 },
    { name: 'Pulsa XL', sales: 2900000, percentage: 16 },
    { name: 'eSIM', sales: 2100000, percentage: 12 },
    { name: 'Voucher Digital', sales: 1400000, percentage: 8 },
  ];

  const paymentMethodData = [
    { name: 'QRIS', value: 45, color: '#DC2626' },
    { name: 'Bank Transfer', value: 30, color: '#2563EB' },
    { name: 'E-Wallet', value: 25, color: '#16A34A' },
  ];

  const topCustomers = [
    { id: 1, name: 'Ahmad Surya', totalSpent: 2500000, transactions: 45 },
    { id: 2, name: 'Budi Santoso', totalSpent: 1850000, transactions: 32 },
    { id: 3, name: 'Citra Dewi', totalSpent: 1620000, transactions: 28 },
    { id: 4, name: 'Dedi Rahman', totalSpent: 1450000, transactions: 25 },
    { id: 5, name: 'Eka Putri', totalSpent: 1280000, transactions: 22 },
  ];

  const chartConfig = {
    sales: {
      label: 'Penjualan',
      color: 'hsl(var(--chart-1))',
    },
    transactions: {
      label: 'Transaksi',
      color: 'hsl(var(--chart-2))',
    },
  };

  const handleExportReport = (format: 'pdf' | 'excel' | 'csv') => {
    // Implementasi export akan ditambahkan nanti
    console.log(`Exporting ${reportType} report as ${format}`);
  };

  const handleGenerateReport = () => {
    // Implementasi generate report akan ditambahkan nanti
    console.log(`Generating ${reportType} report for ${dateRange}`);
  };

  return (
    <div className="space-y-6">
      <AdminBreadcrumb />
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Laporan</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleExportReport('pdf')} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
          <Button variant="outline" onClick={() => handleExportReport('excel')} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export Excel
          </Button>
        </div>
      </div>

      {/* Report Filters */}
      <Card className="p-4 bg-white shadow-md rounded-xl">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="space-y-2">
            <Label>Jenis Laporan</Label>
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sales">Laporan Penjualan</SelectItem>
                <SelectItem value="products">Laporan Produk</SelectItem>
                <SelectItem value="customers">Laporan Pelanggan</SelectItem>
                <SelectItem value="payments">Laporan Pembayaran</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Rentang Tanggal</Label>
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">7 Hari</SelectItem>
                <SelectItem value="30days">30 Hari</SelectItem>
                <SelectItem value="90days">90 Hari</SelectItem>
                <SelectItem value="1year">1 Tahun</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleGenerateReport} className="bg-red-600 hover:bg-red-700">
            <FileText className="h-4 w-4 mr-2" />
            Generate Laporan
          </Button>
        </div>
      </Card>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Ringkasan</TabsTrigger>
          <TabsTrigger value="sales">Penjualan</TabsTrigger>
          <TabsTrigger value="products">Produk</TabsTrigger>
          <TabsTrigger value="customers">Pelanggan</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Penjualan</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Rp 125.750.000</div>
                <p className="text-xs text-muted-foreground">
                  +20.1% dari bulan lalu
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Transaksi</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12.340</div>
                <p className="text-xs text-muted-foreground">
                  +15.3% dari bulan lalu
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Produk Terjual</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8.950</div>
                <p className="text-xs text-muted-foreground">
                  +12.5% dari bulan lalu
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pelanggan Aktif</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.450</div>
                <p className="text-xs text-muted-foreground">
                  +8.2% dari bulan lalu
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Penjualan Bulanan</CardTitle>
                <CardDescription>
                  Tren penjualan dalam 6 bulan terakhir
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="sales" fill="var(--color-sales)" />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Metode Pembayaran</CardTitle>
                <CardDescription>
                  Distribusi metode pembayaran yang digunakan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={paymentMethodData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {paymentMethodData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 mt-4">
                  {paymentMethodData.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm">{item.name}: {item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sales" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Detail Penjualan</CardTitle>
              <CardDescription>
                Data penjualan lengkap berdasarkan periode yang dipilih
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bulan</TableHead>
                    <TableHead>Total Penjualan</TableHead>
                    <TableHead>Jumlah Transaksi</TableHead>
                    <TableHead>Rata-rata per Transaksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salesData.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.month}</TableCell>
                      <TableCell>Rp {item.sales.toLocaleString()}</TableCell>
                      <TableCell>{item.transactions}</TableCell>
                      <TableCell>Rp {Math.round(item.sales / item.transactions).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Produk Terlaris</CardTitle>
              <CardDescription>
                Produk dengan penjualan tertinggi
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Produk</TableHead>
                    <TableHead>Total Penjualan</TableHead>
                    <TableHead>Persentase</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {productData.map((product, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>Rp {product.sales.toLocaleString()}</TableCell>
                      <TableCell>{product.percentage}%</TableCell>
                      <TableCell>
                        <Badge variant={product.percentage > 20 ? 'default' : 'secondary'}>
                          {product.percentage > 20 ? 'Terlaris' : 'Normal'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pelanggan Terbaik</CardTitle>
              <CardDescription>
                Pelanggan dengan total pembelian tertinggi
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama</TableHead>
                    <TableHead>Total Pembelian</TableHead>
                    <TableHead>Jumlah Transaksi</TableHead>
                    <TableHead>Rata-rata per Transaksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell className="font-medium">{customer.name}</TableCell>
                      <TableCell>Rp {customer.totalSpent.toLocaleString()}</TableCell>
                      <TableCell>{customer.transactions}</TableCell>
                      <TableCell>Rp {Math.round(customer.totalSpent / customer.transactions).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Reports;