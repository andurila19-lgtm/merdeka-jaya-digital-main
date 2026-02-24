import React, { useState } from 'react';
import AdminBreadcrumb from '@/components/admin/Breadcrumb';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Plus, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';

interface Supplier {
  id: number;
  name: string;
  apiEndpoint: string;
  apiKey: string;
  status: 'Aktif' | 'Tidak Aktif';
  lastConnection: string;
  products: string[];
}

const initialSuppliers: Supplier[] = [
  {
    id: 1,
    name: 'Telkomsel API',
    apiEndpoint: 'https://api.telkomsel.com/v1',
    apiKey: 'tkm_123456789',
    status: 'Aktif',
    lastConnection: '2024-01-09 10:30:00',
    products: ['Pulsa', 'Paket Data']
  },
  {
    id: 2,
    name: 'Indosat API',
    apiEndpoint: 'https://api.indosat.com/v2',
    apiKey: 'ind_987654321',
    status: 'Aktif',
    lastConnection: '2024-01-09 09:15:00',
    products: ['Pulsa', 'Paket Data', 'Token Listrik']
  },
  {
    id: 3,
    name: 'XL Axiata API',
    apiEndpoint: 'https://api.xl.co.id/v1',
    apiKey: 'xl_456789123',
    status: 'Tidak Aktif',
    lastConnection: '2024-01-08 16:45:00',
    products: ['Pulsa', 'Paket Data']
  },
];

const Suppliers: React.FC = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAddSupplier = () => {
    setEditingSupplier(null);
    setIsDialogOpen(true);
  };

  const handleEditSupplier = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setIsDialogOpen(true);
  };

  const handleDeleteSupplier = (id: number) => {
    setSuppliers(suppliers.filter(s => s.id !== id));
  };

  const handleSaveSupplier = (supplier: Omit<Supplier, 'id' | 'lastConnection'>) => {
    if (editingSupplier) {
      setSuppliers(suppliers.map(s => s.id === editingSupplier.id ? {
        ...supplier,
        id: editingSupplier.id,
        lastConnection: editingSupplier.lastConnection
      } : s));
    } else {
      const newId = Math.max(...suppliers.map(s => s.id)) + 1;
      setSuppliers([...suppliers, {
        ...supplier,
        id: newId,
        lastConnection: new Date().toISOString().slice(0, 19).replace('T', ' ')
      }]);
    }
    setIsDialogOpen(false);
    setEditingSupplier(null);
  };

  const handleTestConnection = (supplierId: number) => {
    // Simulasi test koneksi
    setSuppliers(suppliers.map(s =>
      s.id === supplierId
        ? { ...s, lastConnection: new Date().toISOString().slice(0, 19).replace('T', ' ') }
        : s
    ));
  };

  return (
    <div className="space-y-6">
      <AdminBreadcrumb />
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Manajemen Supplier</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Tambah Supplier
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingSupplier ? 'Edit Supplier' : 'Tambah Supplier'}</DialogTitle>
            </DialogHeader>
            <SupplierForm
              supplier={editingSupplier}
              onSave={handleSaveSupplier}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Card className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-gray-600">Nama Supplier</TableHead>
                <TableHead className="text-gray-600">API Endpoint</TableHead>
                <TableHead className="text-gray-600">Status</TableHead>
                <TableHead className="text-gray-600">Produk</TableHead>
                <TableHead className="text-gray-600">Last Connection</TableHead>
                <TableHead className="text-gray-600">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {suppliers.map((supplier) => (
                <TableRow key={supplier.id}>
                  <TableCell className="text-gray-800 font-medium">{supplier.name}</TableCell>
                  <TableCell className="text-gray-800 font-mono text-sm">{supplier.apiEndpoint}</TableCell>
                  <TableCell className="text-gray-800">
                    <Badge variant={supplier.status === 'Aktif' ? 'default' : 'destructive'}
                           className={supplier.status === 'Aktif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {supplier.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-800">
                    <div className="flex flex-wrap gap-1">
                      {supplier.products.map((product, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-800 text-sm">{supplier.lastConnection}</TableCell>
                  <TableCell className="text-gray-800">
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleTestConnection(supplier.id)}
                        className="flex items-center gap-1"
                      >
                        <CheckCircle className="h-3 w-3" />
                        Test
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditSupplier(supplier)}
                        className="flex items-center gap-1"
                      >
                        <Edit className="h-3 w-3" />
                        Edit
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 flex items-center gap-1">
                            <Trash2 className="h-3 w-3" />
                            Hapus
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Hapus Supplier</AlertDialogTitle>
                            <AlertDialogDescription>
                              Apakah Anda yakin ingin menghapus supplier "{supplier.name}"? Tindakan ini tidak dapat dibatalkan.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Batal</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteSupplier(supplier.id)} className="bg-red-600 hover:bg-red-700">
                              Hapus
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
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

interface SupplierFormProps {
  supplier: Supplier | null;
  onSave: (supplier: Omit<Supplier, 'id' | 'lastConnection'>) => void;
  onCancel: () => void;
}

const SupplierForm: React.FC<SupplierFormProps> = ({ supplier, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: supplier?.name || '',
    apiEndpoint: supplier?.apiEndpoint || '',
    apiKey: supplier?.apiKey || '',
    status: supplier?.status || 'Aktif' as 'Aktif' | 'Tidak Aktif',
    products: supplier?.products || [] as string[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const toggleProduct = (product: string) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.includes(product)
        ? prev.products.filter(p => p !== product)
        : [...prev.products, product]
    }));
  };

  const availableProducts = ['Pulsa', 'Paket Data', 'eSIM', 'Token Listrik', 'Voucher Digital'];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Nama Supplier</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            required
          />
        </div>
        <div>
          <Label htmlFor="status">Status</Label>
          <Select value={formData.status} onValueChange={(value: 'Aktif' | 'Tidak Aktif') => setFormData(prev => ({ ...prev, status: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Aktif">Aktif</SelectItem>
              <SelectItem value="Tidak Aktif">Tidak Aktif</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="apiEndpoint">API Endpoint</Label>
        <Input
          id="apiEndpoint"
          value={formData.apiEndpoint}
          onChange={(e) => setFormData(prev => ({ ...prev, apiEndpoint: e.target.value }))}
          placeholder="https://api.example.com/v1"
          required
        />
      </div>

      <div>
        <Label htmlFor="apiKey">API Key</Label>
        <Input
          id="apiKey"
          type="password"
          value={formData.apiKey}
          onChange={(e) => setFormData(prev => ({ ...prev, apiKey: e.target.value }))}
          required
        />
      </div>

      <div>
        <Label>Produk yang Disediakan</Label>
        <div className="flex flex-wrap gap-2 mt-2">
          {availableProducts.map((product) => (
            <Button
              key={product}
              type="button"
              variant={formData.products.includes(product) ? "default" : "outline"}
              size="sm"
              onClick={() => toggleProduct(product)}
              className={formData.products.includes(product) ? "bg-red-600 hover:bg-red-700" : ""}
            >
              {product}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Batal
        </Button>
        <Button type="submit" className="bg-red-600 hover:bg-red-700">
          {supplier ? 'Update' : 'Tambah'} Supplier
        </Button>
      </div>
    </form>
  );
};

export default Suppliers;