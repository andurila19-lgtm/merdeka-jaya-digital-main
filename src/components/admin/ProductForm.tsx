import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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

interface ProductFormProps {
  product: Product | null;
  onSave: (product: Omit<Product, 'id'>) => void;
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Pulsa' as 'Pulsa' | 'Paket Data' | 'eSIM' | 'Token Listrik' | 'Voucher Digital',
    operator: '',
    nominal: 0,
    hargaModal: 0,
    hargaJual: 0,
    margin: 0,
    estimasiProses: '',
    status: 'Aktif' as 'Aktif' | 'Tidak Aktif',
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        category: product.category,
        operator: product.operator,
        nominal: product.nominal,
        hargaModal: product.hargaModal,
        hargaJual: product.hargaJual,
        margin: product.margin,
        estimasiProses: product.estimasiProses,
        status: product.status,
      });
    } else {
      setFormData({
        name: '',
        category: 'Pulsa',
        operator: '',
        nominal: 0,
        hargaModal: 0,
        hargaJual: 0,
        margin: 0,
        estimasiProses: '',
        status: 'Aktif',
      });
    }
  }, [product]);

  // Auto calculate margin when hargaJual or hargaModal changes
  useEffect(() => {
    const margin = formData.hargaJual - formData.hargaModal;
    if (margin !== formData.margin) {
      setFormData(prev => ({ ...prev, margin }));
    }
  }, [formData.hargaJual, formData.hargaModal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name" className="text-gray-600">Nama Produk</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Masukkan nama produk"
            className="mt-1"
            required
          />
        </div>
        <div>
          <Label htmlFor="category" className="text-gray-600">Kategori</Label>
          <Select value={formData.category} onValueChange={(value: any) => setFormData({ ...formData, category: value })}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Pilih kategori" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Pulsa">Pulsa</SelectItem>
              <SelectItem value="Paket Data">Paket Data</SelectItem>
              <SelectItem value="eSIM">eSIM</SelectItem>
              <SelectItem value="Token Listrik">Token Listrik</SelectItem>
              <SelectItem value="Voucher Digital">Voucher Digital</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="operator" className="text-gray-600">Operator</Label>
          <Input
            id="operator"
            value={formData.operator}
            onChange={(e) => setFormData({ ...formData, operator: e.target.value })}
            placeholder="Masukkan operator"
            className="mt-1"
            required
          />
        </div>
        <div>
          <Label htmlFor="nominal" className="text-gray-600">Nominal</Label>
          <Input
            id="nominal"
            type="number"
            value={formData.nominal}
            onChange={(e) => setFormData({ ...formData, nominal: parseInt(e.target.value) || 0 })}
            placeholder="Masukkan nominal"
            className="mt-1"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="hargaModal" className="text-gray-600">Harga Modal</Label>
          <Input
            id="hargaModal"
            type="number"
            value={formData.hargaModal}
            onChange={(e) => setFormData({ ...formData, hargaModal: parseInt(e.target.value) || 0 })}
            placeholder="Masukkan harga modal"
            className="mt-1"
            required
          />
        </div>
        <div>
          <Label htmlFor="hargaJual" className="text-gray-600">Harga Jual</Label>
          <Input
            id="hargaJual"
            type="number"
            value={formData.hargaJual}
            onChange={(e) => setFormData({ ...formData, hargaJual: parseInt(e.target.value) || 0 })}
            placeholder="Masukkan harga jual"
            className="mt-1"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="margin" className="text-gray-600">Margin</Label>
          <Input
            id="margin"
            type="number"
            value={formData.margin}
            readOnly
            className="mt-1 bg-gray-50"
          />
        </div>
        <div>
          <Label htmlFor="estimasiProses" className="text-gray-600">Estimasi Proses</Label>
          <Input
            id="estimasiProses"
            value={formData.estimasiProses}
            onChange={(e) => setFormData({ ...formData, estimasiProses: e.target.value })}
            placeholder="Contoh: Instant, 5-10 menit"
            className="mt-1"
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="status" className="text-gray-600">Status</Label>
        <Select value={formData.status} onValueChange={(value: 'Aktif' | 'Tidak Aktif') => setFormData({ ...formData, status: value })}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Pilih status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Aktif">Aktif</SelectItem>
            <SelectItem value="Tidak Aktif">Tidak Aktif</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" onClick={onCancel} variant="outline">
          Batal
        </Button>
        <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white">
          Simpan
        </Button>
      </div>
    </form>
  );
};

export default ProductForm;