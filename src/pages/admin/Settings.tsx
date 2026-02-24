import React, { useState } from 'react';
import AdminBreadcrumb from '@/components/admin/Breadcrumb';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Save, Upload } from 'lucide-react';

const Settings: React.FC = () => {
  const [generalSettings, setGeneralSettings] = useState({
    storeName: 'Merdeka Jaya Cell',
    whatsappNumber: '+6281234567890',
    operatingHours: 'Senin - Minggu: 08:00 - 22:00 WIB',
    logo: '',
    primaryColor: '#DC2626',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    whatsappNotifications: true,
    emailNotifications: false,
    webNotifications: true,
    adminNotifications: true,
  });

  const [seoSettings, setSeoSettings] = useState({
    metaTitle: 'Merdeka Jaya Cell - Konter Digital Terpercaya',
    metaDescription: 'Jual pulsa, paket data, token listrik, voucher digital dengan harga terbaik. Layanan cepat dan aman.',
    keywords: 'pulsa, paket data, token listrik, voucher digital, konter digital',
  });

  const handleSaveGeneral = () => {
    // Implementasi save akan ditambahkan nanti
    console.log('Saving general settings:', generalSettings);
  };

  const handleSaveNotifications = () => {
    // Implementasi save akan ditambahkan nanti
    console.log('Saving notification settings:', notificationSettings);
  };

  const handleSaveSEO = () => {
    // Implementasi save akan ditambahkan nanti
    console.log('Saving SEO settings:', seoSettings);
  };

  return (
    <div className="space-y-6">
      <AdminBreadcrumb />
      <h1 className="text-3xl font-bold text-gray-800">Pengaturan Sistem</h1>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="general">Umum</TabsTrigger>
          <TabsTrigger value="notifications">Notifikasi</TabsTrigger>
          <TabsTrigger value="seo">SEO & Meta</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pengaturan Umum</CardTitle>
              <CardDescription>
                Konfigurasi informasi dasar toko dan pengaturan tampilan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="storeName">Nama Toko</Label>
                  <Input
                    id="storeName"
                    value={generalSettings.storeName}
                    onChange={(e) => setGeneralSettings(prev => ({ ...prev, storeName: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="whatsappNumber">Nomor WhatsApp</Label>
                  <Input
                    id="whatsappNumber"
                    value={generalSettings.whatsappNumber}
                    onChange={(e) => setGeneralSettings(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="operatingHours">Jam Operasional</Label>
                <Input
                  id="operatingHours"
                  value={generalSettings.operatingHours}
                  onChange={(e) => setGeneralSettings(prev => ({ ...prev, operatingHours: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="primaryColor">Warna Utama</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="primaryColor"
                    type="color"
                    value={generalSettings.primaryColor}
                    onChange={(e) => setGeneralSettings(prev => ({ ...prev, primaryColor: e.target.value }))}
                    className="w-16 h-10 p-1 border rounded"
                  />
                  <Input
                    value={generalSettings.primaryColor}
                    onChange={(e) => setGeneralSettings(prev => ({ ...prev, primaryColor: e.target.value }))}
                    placeholder="#DC2626"
                    className="flex-1"
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Logo Toko</Label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                    {generalSettings.logo ? (
                      <img src={generalSettings.logo} alt="Logo" className="w-full h-full object-contain" />
                    ) : (
                      <Upload className="h-8 w-8 text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <Button variant="outline" className="w-full">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Logo Baru
                    </Button>
                    <p className="text-sm text-gray-500 mt-1">
                      Format: PNG, JPG, SVG. Ukuran maksimal: 2MB
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveGeneral} className="bg-red-600 hover:bg-red-700">
                  <Save className="h-4 w-4 mr-2" />
                  Simpan Pengaturan
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pengaturan Notifikasi</CardTitle>
              <CardDescription>
                Konfigurasi cara sistem mengirim notifikasi kepada admin dan pelanggan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notifikasi WhatsApp</Label>
                    <p className="text-sm text-gray-500">
                      Kirim notifikasi transaksi via WhatsApp
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.whatsappNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings(prev => ({ ...prev, whatsappNotifications: checked }))
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notifikasi Email</Label>
                    <p className="text-sm text-gray-500">
                      Kirim notifikasi via email
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.emailNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings(prev => ({ ...prev, emailNotifications: checked }))
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notifikasi Web</Label>
                    <p className="text-sm text-gray-500">
                      Tampilkan notifikasi di browser
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.webNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings(prev => ({ ...prev, webNotifications: checked }))
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notifikasi Admin</Label>
                    <p className="text-sm text-gray-500">
                      Kirim notifikasi khusus untuk admin
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.adminNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings(prev => ({ ...prev, adminNotifications: checked }))
                    }
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveNotifications} className="bg-red-600 hover:bg-red-700">
                  <Save className="h-4 w-4 mr-2" />
                  Simpan Pengaturan
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seo" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>SEO & Meta Tags</CardTitle>
              <CardDescription>
                Optimalkan tampilan website di mesin pencari
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="metaTitle">Meta Title</Label>
                <Input
                  id="metaTitle"
                  value={seoSettings.metaTitle}
                  onChange={(e) => setSeoSettings(prev => ({ ...prev, metaTitle: e.target.value }))}
                />
                <p className="text-sm text-gray-500">
                  {seoSettings.metaTitle.length}/60 karakter (optimal untuk SEO)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="metaDescription">Meta Description</Label>
                <Textarea
                  id="metaDescription"
                  value={seoSettings.metaDescription}
                  onChange={(e) => setSeoSettings(prev => ({ ...prev, metaDescription: e.target.value }))}
                  rows={3}
                />
                <p className="text-sm text-gray-500">
                  {seoSettings.metaDescription.length}/160 karakter (optimal untuk SEO)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="keywords">Keywords</Label>
                <Input
                  id="keywords"
                  value={seoSettings.keywords}
                  onChange={(e) => setSeoSettings(prev => ({ ...prev, keywords: e.target.value }))}
                  placeholder="pisahkan dengan koma"
                />
                <p className="text-sm text-gray-500">
                  Kata kunci dipisahkan dengan koma untuk membantu SEO
                </p>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveSEO} className="bg-red-600 hover:bg-red-700">
                  <Save className="h-4 w-4 mr-2" />
                  Simpan Pengaturan
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;