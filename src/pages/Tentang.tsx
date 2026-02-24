import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { Target, Eye, Award, Users, Zap, Shield } from "lucide-react";

const values = [
  {
    icon: Zap,
    title: "Cepat & Efisien",
    description: "Transaksi diproses dalam hitungan detik dengan sistem otomatis 24 jam.",
  },
  {
    icon: Shield,
    title: "Aman & Terpercaya",
    description: "Keamanan data pelanggan adalah prioritas utama kami.",
  },
  {
    icon: Users,
    title: "Pelayanan Prima",
    description: "Tim support yang responsif dan siap membantu kapan saja.",
  },
  {
    icon: Award,
    title: "Kualitas Terbaik",
    description: "Produk berkualitas dengan harga yang kompetitif.",
  },
];

const stats = [
  { value: "5+", label: "Tahun Pengalaman" },
  { value: "10,000+", label: "Pelanggan Aktif" },
  { value: "50,000+", label: "Transaksi Sukses" },
  { value: "99.9%", label: "Tingkat Kepuasan" },
];

const Tentang = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-28 md:pt-36 pb-16">
        {/* Header */}
        <section className="container mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Tentang <span className="text-primary">Merdeka Jaya Cell</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Konter digital terpercaya di Jimbaran, Bali. Kami hadir untuk memudahkan 
              masyarakat Indonesia dalam memenuhi kebutuhan pulsa, paket data, dan 
              berbagai layanan digital lainnya dengan harga terjangkau dan pelayanan terbaik.
            </p>
          </motion.div>
        </section>

        {/* Stats */}
        <section className="container mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="hero-gradient rounded-3xl p-8 md:p-12"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/70 text-sm md:text-base">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Vision & Mission */}
        <section className="container mb-16">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card-premium p-8"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Visi Kami</h2>
              <p className="text-muted-foreground leading-relaxed">
                Menjadi penyedia layanan digital terdepan dan terpercaya di Indonesia, 
                dengan fokus pada kemudahan akses, harga kompetitif, dan pelayanan 
                pelanggan yang unggul.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card-premium p-8"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Misi Kami</h2>
              <ul className="text-muted-foreground leading-relaxed space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Menyediakan produk digital berkualitas dengan harga terjangkau
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Memberikan pelayanan cepat dan responsif 24/7
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Mengutamakan keamanan dan kepercayaan pelanggan
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Terus berinovasi untuk kemudahan transaksi digital
                </li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nilai-Nilai <span className="text-primary">Kami</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Prinsip yang menjadi landasan dalam setiap layanan yang kami berikan
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-premium p-6 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Tentang;
