import React, { useState } from 'react';
import AdminBreadcrumb from '@/components/admin/Breadcrumb';
import DataTable from '@/components/admin/DataTable';
import ProductForm from '@/components/admin/ProductForm';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

interface Product {
  id: number;
  name: string;
  category: 'Pulsa' | 'Paket Data' | 'eSIM' | 'Token Listrik' | 'Voucher Digital';
  operator: string;
  nominal: number;
  hargaModal: number;
  hargaJual: number;
  margin: number;
  estimasiProses: string;
  status: 'Aktif' | 'Tidak Aktif';
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: 'Pulsa Telkomsel 50rb',
    category: 'Pulsa',
    operator: 'Telkomsel',
    nominal: 50000,
    hargaModal: 48500,
    hargaJual: 50000,
    margin: 1500,
    estimasiProses: 'Instant',
    status: 'Aktif'
  },
  {
    id: 2,
    name: 'Paket Data Indosat 10GB',
    category: 'Paket Data',
    operator: 'Indosat',
    nominal: 100000,
    hargaModal: 95000,
    hargaJual: 100000,
    margin: 5000,
    estimasiProses: '5-10 menit',
    status: 'Aktif'
  },
  {
    id: 3,
    name: 'Token Listrik 100rb',
    category: 'Token Listrik',
    operator: 'PLN',
    nominal: 100000,
    hargaModal: 98500,
    hargaJual: 100000,
    margin: 1500,
    estimasiProses: 'Instant',
    status: 'Aktif'
  },
  {
    id: 4,
    name: 'eSIM Telkomsel',
    category: 'eSIM',
    operator: 'Telkomsel',
    nominal: 50000,
    hargaModal: 47500,
    hargaJual: 50000,
    margin: 2500,
    estimasiProses: '1-2 jam',
    status: 'Aktif'
  },
  {
    id: 5,
    name: 'Voucher Digital Gojek Rp 50rb',
    category: 'Voucher Digital',
    operator: 'Gojek',
    nominal: 50000,
    hargaModal: 48500,
    hargaJual: 50000,
    margin: 1500,
    estimasiProses: 'Instant',
    status: 'Aktif'
  },
  {
    id: 6,
    name: 'Pulsa XL 25rb',
    category: 'Pulsa',
    operator: 'XL',
    nominal: 25000,
    hargaModal: 24250,
    hargaJual: 25000,
    margin: 750,
    estimasiProses: 'Instant',
    status: 'Aktif'
  },
  {
    id: 7,
    name: 'Paket Data Axis Unlimited 30GB',
    category: 'Paket Data',
    operator: 'Axis',
    nominal: 150000,
    hargaModal: 142500,
    hargaJual: 150000,
    margin: 7500,
    estimasiProses: '10-15 menit',
    status: 'Tidak Aktif'
  },
  {
    id: 8,
    name: 'Token Listrik 50rb',
    category: 'Token Listrik',
    operator: 'PLN',
    nominal: 50000,
    hargaModal: 49250,
    hargaJual: 50000,
    margin: 750,
    estimasiProses: 'Instant',
    status: 'Aktif'
  },
];

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsDialogOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsDialogOpen(true);
  };

  const handleDeleteProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleSaveProduct = (product: Omit<Product, 'id'>) => {
    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? { ...product, id: editingProduct.id } : p));
    } else {
      const newId = Math.max(...products.map(p => p.id)) + 1;
      setProducts([...products, { ...product, id: newId }]);
    }
    setIsDialogOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      <AdminBreadcrumb />
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Products Management</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddProduct} className="bg-red-600 hover:bg-red-700 text-white">
              Tambah Produk
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingProduct ? 'Edit Produk' : 'Tambah Produk'}</DialogTitle>
            </DialogHeader>
            <ProductForm
              product={editingProduct}
              onSave={handleSaveProduct}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
      <DataTable
        products={products}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
      />
    </div>
  );
};

export default Products;