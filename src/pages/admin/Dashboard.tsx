import React from 'react';
import AdminBreadcrumb from '@/components/admin/Breadcrumb';
import StatCard from '@/components/admin/StatCard';
import { Package, ShoppingCart, Users, DollarSign } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const Dashboard: React.FC = () => {
  // Data dummy untuk statistik hari ini
  const todayStats = {
    totalTransactions: 145,
    totalRevenue: 8750000,
    pendingTransactions: 23,
    successfulTransactions: 122
  };

  // Data dummy untuk chart penjualan harian (7 hari terakhir)
  const dailySalesData = [
    { day: 'Sen', sales: 850000, transactions: 12 },
    { day: 'Sel', sales: 1200000, transactions: 18 },
    { day: 'Rab', sales: 950000, transactions: 15 },
    { day: 'Kam', sales: 1100000, transactions: 16 },
    { day: 'Jum', sales: 1350000, transactions: 20 },
    { day: 'Sab', sales: 1650000, transactions: 25 },
    { day: 'Min', sales: 1750000, transactions: 27 },
  ];

  // Data dummy untuk chart penjualan bulanan
  const monthlySalesData = [
    { month: 'Jan', sales: 12500000, transactions: 1250 },
    { month: 'Feb', sales: 15200000, transactions: 1520 },
    { month: 'Mar', sales: 18700000, transactions: 1870 },
    { month: 'Apr', sales: 22300000, transactions: 2230 },
    { month: 'May', sales: 25800000, transactions: 2580 },
    { month: 'Jun', sales: 28900000, transactions: 2890 },
  ];

  // Data dummy untuk produk terlaris
  const topProducts = [
    { name: 'Pulsa Telkomsel 50rb', sales: 4500000, percentage: 25 },
    { name: 'Paket Data Indosat 10GB', sales: 3800000, percentage: 21 },
    { name: 'Token Listrik 100rb', sales: 3200000, percentage: 18 },
    { name: 'Pulsa XL 25rb', sales: 2900000, percentage: 16 },
    { name: 'eSIM Telkomsel', sales: 2100000, percentage: 12 },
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

  return (
    <div className="space-y-6">
      <AdminBreadcrumb />
      <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>

      {/* Statistik Hari Ini */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Transaksi Hari Ini" value={todayStats.totalTransactions} icon={<ShoppingCart size={24} />} />
        <StatCard title="Pendapatan Hari Ini" value={`Rp ${todayStats.totalRevenue.toLocaleString()}`} icon={<DollarSign size={24} />} />
        <StatCard title="Transaksi Pending" value={todayStats.pendingTransactions} icon={<Package size={24} />} />
        <StatCard title="Transaksi Berhasil" value={todayStats.successfulTransactions} icon={<Users size={24} />} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Penjualan Harian */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Penjualan Harian (7 Hari Terakhir)</h2>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <LineChart data={dailySalesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line type="monotone" dataKey="sales" stroke="var(--color-sales)" strokeWidth={2} />
            </LineChart>
          </ChartContainer>
        </div>

        {/* Penjualan Bulanan */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Penjualan Bulanan</h2>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <LineChart data={monthlySalesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line type="monotone" dataKey="sales" stroke="var(--color-sales)" strokeWidth={2} />
            </LineChart>
          </ChartContainer>
        </div>
      </div>

      {/* Status Transaksi */}
      <div className="bg-white shadow-md rounded-2xl p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Status Transaksi Hari Ini</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="text-2xl font-bold text-yellow-600">{todayStats.pendingTransactions}</div>
            <div className="text-sm text-yellow-800">Pending</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-2xl font-bold text-blue-600">12</div>
            <div className="text-sm text-blue-800">Diproses</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-2xl font-bold text-green-600">{todayStats.successfulTransactions}</div>
            <div className="text-sm text-green-800">Berhasil</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="text-2xl font-bold text-red-600">11</div>
            <div className="text-sm text-red-800">Gagal</div>
          </div>
        </div>
      </div>

      {/* Produk Terlaris */}
      <div className="bg-white shadow-md rounded-2xl p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Produk Terlaris Bulan Ini</h2>
        <div className="space-y-4">
          {topProducts.map((product, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <div>
                  <div className="font-medium text-gray-800">{product.name}</div>
                  <div className="text-sm text-gray-500">Rp {product.sales.toLocaleString()}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gray-800">{product.percentage}%</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div
                    className="bg-red-600 h-2 rounded-full"
                    style={{ width: `${product.percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;