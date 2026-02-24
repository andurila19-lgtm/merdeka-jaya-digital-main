import { motion } from "framer-motion";
import { Zap, Shield, Clock, Headphones, CreditCard, Globe } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Proses Instan",
    description: "Transaksi diproses otomatis dalam hitungan detik, 24 jam nonstop.",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    icon: Shield,
    title: "Aman & Terpercaya",
    description: "Sistem keamanan berlapis dengan enkripsi data pelanggan.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: CreditCard,
    title: "Harga Bersaing",
    description: "Dapatkan harga terbaik untuk semua produk digital kami.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Clock,
    title: "Support Lokal",
    description: "Tim support di Jimbaran siap membantu kapan saja.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Headphones,
    title: "Layanan 24/7",
    description: "Hubungi kami via WhatsApp kapan saja, respons cepat.",
    color: "bg-pink-100 text-pink-600",
  },
  {
    icon: Globe,
    title: "Jangkauan Nasional",
    description: "Melayani seluruh Indonesia, dari Sabang sampai Merauke.",
    color: "bg-orange-100 text-orange-600",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Mengapa Memilih <span className="text-primary">Kami?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Kami berkomitmen memberikan layanan terbaik untuk setiap transaksi Anda
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-premium p-6 md:p-8"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-5`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
