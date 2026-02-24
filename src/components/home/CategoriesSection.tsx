import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Smartphone, 
  Wifi, 
  Globe, 
  Zap, 
  Gamepad2, 
  Tv, 
  ArrowRight 
} from "lucide-react";

const categories = [
  {
    icon: Smartphone,
    name: "Pulsa All Operator",
    description: "Telkomsel, XL, Indosat, Tri, Smartfren, dan lainnya",
    color: "from-red-500 to-red-600",
    bgLight: "bg-red-50",
    count: "50+ Produk",
  },
  {
    icon: Wifi,
    name: "Paket Data Internet",
    description: "Paket harian, mingguan, bulanan dengan harga terbaik",
    color: "from-blue-500 to-blue-600",
    bgLight: "bg-blue-50",
    count: "100+ Paket",
  },
  {
    icon: Globe,
    name: "eSIM",
    description: "eSIM lokal & internasional untuk traveler",
    color: "from-purple-500 to-purple-600",
    bgLight: "bg-purple-50",
    count: "30+ Negara",
  },
  {
    icon: Zap,
    name: "Token Listrik PLN",
    description: "Top up token listrik prabayar dengan mudah",
    color: "from-yellow-500 to-orange-500",
    bgLight: "bg-yellow-50",
    count: "Proses Cepat",
  },
  {
    icon: Gamepad2,
    name: "Voucher Game",
    description: "Mobile Legends, Free Fire, PUBG, Genshin, dan lainnya",
    color: "from-green-500 to-emerald-600",
    bgLight: "bg-green-50",
    count: "200+ Game",
  },
  {
    icon: Tv,
    name: "Voucher Streaming",
    description: "Netflix, Spotify, YouTube Premium, Disney+",
    color: "from-pink-500 to-rose-600",
    bgLight: "bg-pink-50",
    count: "10+ Platform",
  },
];

export const CategoriesSection = () => {
  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Produk & <span className="text-primary">Layanan</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Lengkap, cepat, dan harga bersaing untuk semua kebutuhan digital Anda
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to="/produk"
                className="group block card-premium p-6 h-full"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-2xl ${category.bgLight} flex items-center justify-center`}>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                      <category.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <span className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                    {category.count}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {category.description}
                </p>
                
                <div className="flex items-center text-primary font-medium text-sm group-hover:gap-3 gap-2 transition-all">
                  Lihat Produk
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
