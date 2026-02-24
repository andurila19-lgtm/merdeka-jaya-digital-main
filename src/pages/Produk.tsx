import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Smartphone, 
  Wifi, 
  Globe, 
  Zap, 
  Gamepad2, 
  Tv,
  Search,
  Filter,
  Check
} from "lucide-react";

const categories = [
  { id: "all", name: "Semua", icon: null },
  { id: "pulsa", name: "Pulsa", icon: Smartphone },
  { id: "data", name: "Paket Data", icon: Wifi },
  { id: "esim", name: "eSIM", icon: Globe },
  { id: "pln", name: "Token PLN", icon: Zap },
  { id: "game", name: "Voucher Game", icon: Gamepad2 },
  { id: "streaming", name: "Streaming", icon: Tv },
];

const products = [
  // Pulsa
  { id: 1, category: "pulsa", name: "Pulsa Telkomsel 5K", price: 6500, operator: "Telkomsel", nominal: "5.000", status: "available" },
  { id: 2, category: "pulsa", name: "Pulsa Telkomsel 10K", price: 11500, operator: "Telkomsel", nominal: "10.000", status: "available" },
  { id: 3, category: "pulsa", name: "Pulsa Telkomsel 25K", price: 26000, operator: "Telkomsel", nominal: "25.000", status: "available" },
  { id: 4, category: "pulsa", name: "Pulsa Telkomsel 50K", price: 51000, operator: "Telkomsel", nominal: "50.000", status: "available" },
  { id: 5, category: "pulsa", name: "Pulsa XL 10K", price: 11000, operator: "XL Axiata", nominal: "10.000", status: "available" },
  { id: 6, category: "pulsa", name: "Pulsa XL 25K", price: 25500, operator: "XL Axiata", nominal: "25.000", status: "available" },
  { id: 7, category: "pulsa", name: "Pulsa Indosat 10K", price: 11000, operator: "Indosat", nominal: "10.000", status: "available" },
  { id: 8, category: "pulsa", name: "Pulsa Tri 10K", price: 10500, operator: "Tri", nominal: "10.000", status: "available" },
  
  // Paket Data
  { id: 9, category: "data", name: "Telkomsel 1GB 7 Hari", price: 15000, operator: "Telkomsel", nominal: "1GB", status: "available" },
  { id: 10, category: "data", name: "Telkomsel 5GB 30 Hari", price: 45000, operator: "Telkomsel", nominal: "5GB", status: "available" },
  { id: 11, category: "data", name: "Telkomsel 10GB 30 Hari", price: 75000, operator: "Telkomsel", nominal: "10GB", status: "available" },
  { id: 12, category: "data", name: "XL 3GB 30 Hari", price: 35000, operator: "XL Axiata", nominal: "3GB", status: "available" },
  { id: 13, category: "data", name: "Indosat 5GB 30 Hari", price: 40000, operator: "Indosat", nominal: "5GB", status: "available" },
  
  // Token PLN
  { id: 14, category: "pln", name: "Token PLN 20K", price: 21500, operator: "PLN", nominal: "20.000", status: "available" },
  { id: 15, category: "pln", name: "Token PLN 50K", price: 51500, operator: "PLN", nominal: "50.000", status: "available" },
  { id: 16, category: "pln", name: "Token PLN 100K", price: 101500, operator: "PLN", nominal: "100.000", status: "available" },
  { id: 17, category: "pln", name: "Token PLN 200K", price: 201500, operator: "PLN", nominal: "200.000", status: "available" },
  
  // eSIM
  { id: 18, category: "esim", name: "eSIM Indonesia 5GB", price: 85000, operator: "Multi", nominal: "5GB", status: "available" },
  { id: 19, category: "esim", name: "eSIM Asia 3GB", price: 150000, operator: "Multi", nominal: "3GB", status: "available" },
  { id: 20, category: "esim", name: "eSIM Global 1GB", price: 120000, operator: "Multi", nominal: "1GB", status: "available" },
  
  // Game Vouchers
  { id: 21, category: "game", name: "Mobile Legends 86 Diamond", price: 22000, operator: "Moonton", nominal: "86 DM", status: "available" },
  { id: 22, category: "game", name: "Mobile Legends 172 Diamond", price: 43000, operator: "Moonton", nominal: "172 DM", status: "available" },
  { id: 23, category: "game", name: "Free Fire 100 Diamond", price: 15000, operator: "Garena", nominal: "100 DM", status: "available" },
  { id: 24, category: "game", name: "PUBG Mobile 60 UC", price: 15000, operator: "Tencent", nominal: "60 UC", status: "available" },
  { id: 25, category: "game", name: "Genshin Impact 60 Genesis", price: 16000, operator: "miHoYo", nominal: "60 GC", status: "available" },
  
  // Streaming
  { id: 26, category: "streaming", name: "Netflix 1 Bulan", price: 65000, operator: "Netflix", nominal: "Basic", status: "available" },
  { id: 27, category: "streaming", name: "Spotify Premium 1 Bulan", price: 55000, operator: "Spotify", nominal: "Premium", status: "available" },
  { id: 28, category: "streaming", name: "YouTube Premium 1 Bulan", price: 70000, operator: "YouTube", nominal: "Premium", status: "available" },
  { id: 29, category: "streaming", name: "Disney+ Hotstar 1 Bulan", price: 40000, operator: "Disney", nominal: "Premium", status: "available" },
];

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

const getCategoryIcon = (categoryId: string) => {
  const iconMap: { [key: string]: React.ElementType } = {
    pulsa: Smartphone,
    data: Wifi,
    esim: Globe,
    pln: Zap,
    game: Gamepad2,
    streaming: Tv,
  };
  return iconMap[categoryId] || Smartphone;
};

const getCategoryColor = (categoryId: string) => {
  const colorMap: { [key: string]: string } = {
    pulsa: "bg-red-100 text-red-600",
    data: "bg-blue-100 text-blue-600",
    esim: "bg-purple-100 text-purple-600",
    pln: "bg-yellow-100 text-yellow-600",
    game: "bg-green-100 text-green-600",
    streaming: "bg-pink-100 text-pink-600",
  };
  return colorMap[categoryId] || "bg-gray-100 text-gray-600";
};

const Produk = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.operator.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-28 md:pt-36 pb-16">
        {/* Header */}
        <section className="container mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Katalog <span className="text-primary">Produk</span>
            </h1>
            <p className="text-muted-foreground">
              Pilih produk digital yang Anda butuhkan dengan harga terbaik
            </p>
          </motion.div>
        </section>

        {/* Search & Filter */}
        <section className="container mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Cari produk atau operator..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 rounded-xl"
              />
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="container mb-8">
          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap font-medium text-sm transition-all ${
                  selectedCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-red"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {category.icon && <category.icon className="w-4 h-4" />}
                {category.name}
              </button>
            ))}
          </div>
        </section>

        {/* Products Grid */}
        <section className="container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map((product, index) => {
              const Icon = getCategoryIcon(product.category);
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="card-premium p-5 cursor-pointer group"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${getCategoryColor(product.category)} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      product.status === "available" 
                        ? "bg-green-100 text-green-700" 
                        : "bg-gray-100 text-gray-500"
                    }`}>
                      {product.status === "available" ? "Tersedia" : "Habis"}
                    </span>
                  </div>

                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {product.operator} • {product.nominal}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">
                      {formatPrice(product.price)}
                    </span>
                    <Button size="sm" variant="default">
                      Beli
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">Tidak ada produk yang ditemukan</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Produk;
