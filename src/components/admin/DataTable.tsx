import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Edit, Trash2 } from 'lucide-react';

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

interface DataTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

const DataTable: React.FC<DataTableProps> = ({ products, onEdit, onDelete }) => {
  return (
    <Card className="bg-white shadow-lg rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-gray-600">Nama Produk</TableHead>
              <TableHead className="text-gray-600">Kategori</TableHead>
              <TableHead className="text-gray-600">Operator</TableHead>
              <TableHead className="text-gray-600">Harga Jual</TableHead>
              <TableHead className="text-gray-600">Margin</TableHead>
              <TableHead className="text-gray-600">Estimasi</TableHead>
              <TableHead className="text-gray-600">Status</TableHead>
              <TableHead className="text-gray-600">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="text-gray-800 font-medium">{product.name}</TableCell>
                <TableCell className="text-gray-800">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                    {product.category}
                  </span>
                </TableCell>
                <TableCell className="text-gray-800">{product.operator}</TableCell>
                <TableCell className="text-gray-800 font-semibold">Rp {product.hargaJual.toLocaleString()}</TableCell>
                <TableCell className="text-gray-800 text-green-600 font-medium">Rp {product.margin.toLocaleString()}</TableCell>
                <TableCell className="text-gray-800">{product.estimasiProses}</TableCell>
                <TableCell className="text-gray-800">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    product.status === 'Aktif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {product.status}
                  </span>
                </TableCell>
                <TableCell className="text-gray-800">
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => onEdit(product)}
                      className="bg-blue-600 hover:bg-blue-700 text-white p-2"
                      size="sm"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          className="bg-red-600 hover:bg-red-700 text-white p-2"
                          size="sm"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
                          <AlertDialogDescription>
                            Apakah Anda yakin ingin menghapus produk "{product.name}"? Tindakan ini tidak dapat dibatalkan.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Batal</AlertDialogCancel>
                          <AlertDialogAction onClick={() => onDelete(product.id)} className="bg-red-600 hover:bg-red-700">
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
  );
};

export default DataTable;