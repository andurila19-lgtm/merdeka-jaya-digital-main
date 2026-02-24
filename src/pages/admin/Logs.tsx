import React, { useState } from 'react';
import AdminBreadcrumb from '@/components/admin/Breadcrumb';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Download, AlertTriangle, CheckCircle, XCircle, Info, User, Settings, Package } from 'lucide-react';

interface LogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  resource: string;
  details: string;
  ipAddress: string;
  userAgent: string;
  level: 'info' | 'warning' | 'error' | 'success';
}

const dummyLogs: LogEntry[] = [
  {
    id: 'LOG001',
    timestamp: '2024-01-09 14:30:25',
    user: 'admin@merdekajaya.com',
    action: 'LOGIN',
    resource: 'Authentication',
    details: 'Admin berhasil login ke sistem',
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    level: 'success'
  },
  {
    id: 'LOG002',
    timestamp: '2024-01-09 14:25:10',
    user: 'admin@merdekajaya.com',
    action: 'UPDATE_PRODUCT',
    resource: 'Products',
    details: 'Update harga pulsa Telkomsel 50rb menjadi Rp 49.500',
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    level: 'info'
  },
  {
    id: 'LOG003',
    timestamp: '2024-01-09 14:20:45',
    user: 'staff@merdekajaya.com',
    action: 'CREATE_TRANSACTION',
    resource: 'Transactions',
    details: 'Transaksi pulsa berhasil dibuat - ID: TRX001',
    ipAddress: '192.168.1.101',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    level: 'success'
  },
  {
    id: 'LOG004',
    timestamp: '2024-01-09 14:15:30',
    user: 'system',
    action: 'API_ERROR',
    resource: 'Telkomsel API',
    details: 'Koneksi ke API provider gagal - timeout after 30s',
    ipAddress: '127.0.0.1',
    userAgent: 'System Service',
    level: 'error'
  },
  {
    id: 'LOG005',
    timestamp: '2024-01-09 14:10:15',
    user: 'admin@merdekajaya.com',
    action: 'DELETE_PRODUCT',
    resource: 'Products',
    details: 'Produk "Paket Data XL 10GB" dihapus',
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    level: 'warning'
  },
];

const getLevelIcon = (level: LogEntry['level']) => {
  switch (level) {
    case 'success':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'warning':
      return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
    case 'error':
      return <XCircle className="h-4 w-4 text-red-500" />;
    case 'info':
    default:
      return <Info className="h-4 w-4 text-blue-500" />;
  }
};

const getLevelBadgeVariant = (level: LogEntry['level']) => {
  switch (level) {
    case 'success':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'warning':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'error':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'info':
    default:
      return 'bg-blue-100 text-blue-800 border-blue-200';
  }
};

const getActionIcon = (action: string) => {
  if (action.includes('LOGIN') || action.includes('USER')) return <User className="h-4 w-4" />;
  if (action.includes('PRODUCT')) return <Package className="h-4 w-4" />;
  if (action.includes('SETTING')) return <Settings className="h-4 w-4" />;
  return <Info className="h-4 w-4" />;
};

const Logs: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>(dummyLogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [actionFilter, setActionFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('activity');

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = levelFilter === 'all' || log.level === levelFilter;
    const matchesAction = actionFilter === 'all' || log.action === actionFilter;
    return matchesSearch && matchesLevel && matchesAction;
  });

  const handleExport = (format: 'csv' | 'excel') => {
    // Implementasi export akan ditambahkan nanti
    console.log(`Exporting logs as ${format}`);
  };

  return (
    <div className="space-y-6">
      <AdminBreadcrumb />
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Log Aktivitas</h1>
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

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="activity">Activity Log</TabsTrigger>
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
          <TabsTrigger value="system">System Log</TabsTrigger>
        </TabsList>

        <TabsContent value="activity" className="space-y-6">
          {/* Filters */}
          <Card className="p-4 bg-white shadow-md rounded-xl">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Cari berdasarkan user, aksi, atau detail..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={levelFilter} onValueChange={setLevelFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Level</SelectItem>
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                </SelectContent>
              </Select>
              <Select value={actionFilter} onValueChange={setActionFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Aksi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Aksi</SelectItem>
                  <SelectItem value="LOGIN">Login</SelectItem>
                  <SelectItem value="CREATE_TRANSACTION">Buat Transaksi</SelectItem>
                  <SelectItem value="UPDATE_PRODUCT">Update Produk</SelectItem>
                  <SelectItem value="DELETE_PRODUCT">Hapus Produk</SelectItem>
                  <SelectItem value="API_ERROR">API Error</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Card>

          {/* Logs Table */}
          <Card className="bg-white shadow-lg rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-gray-600">Timestamp</TableHead>
                    <TableHead className="text-gray-600">User</TableHead>
                    <TableHead className="text-gray-600">Action</TableHead>
                    <TableHead className="text-gray-600">Resource</TableHead>
                    <TableHead className="text-gray-600">Details</TableHead>
                    <TableHead className="text-gray-600">Level</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="text-gray-800 font-mono text-sm">{log.timestamp}</TableCell>
                      <TableCell className="text-gray-800">{log.user}</TableCell>
                      <TableCell className="text-gray-800">
                        <div className="flex items-center gap-2">
                          {getActionIcon(log.action)}
                          <span className="font-medium">{log.action.replace('_', ' ')}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-800">{log.resource}</TableCell>
                      <TableCell className="text-gray-800 max-w-xs truncate" title={log.details}>
                        {log.details}
                      </TableCell>
                      <TableCell className="text-gray-800">
                        <Badge className={getLevelBadgeVariant(log.level)}>
                          <div className="flex items-center gap-1">
                            {getLevelIcon(log.level)}
                            {log.level}
                          </div>
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Audit Log</h3>
            <p className="text-gray-600">
              Log audit untuk melacak perubahan kritis sistem akan ditampilkan di sini.
              Fitur ini akan mencakup perubahan pada pengaturan sistem, hak akses user, dan aktivitas keamanan.
            </p>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">System Log</h3>
            <p className="text-gray-600">
              Log sistem untuk error, warning, dan informasi teknis akan ditampilkan di sini.
              Termasuk koneksi database, API calls, dan performa sistem.
            </p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Logs;