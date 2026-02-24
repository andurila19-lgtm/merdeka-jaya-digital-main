import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Smartphone, Shield } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export const CTASection = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleAdminClick = () => {
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    } else {
      navigate('/admin/login');
    }
  };

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl hero-gradient p-8 md:p-12 lg:p-16"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                Siap Bertransaksi?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-md">
                Daftar sekarang dan nikmati kemudahan bertransaksi pulsa & layanan digital 
                dengan harga terbaik.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="heroOutline" size="xl" asChild>
                  <Link to="/produk">
                    <Smartphone className="w-5 h-5" />
                    Mulai Belanja
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button variant="hero" size="xl" onClick={handleAdminClick}>
                  <Shield className="w-5 h-5" />
                  {isAuthenticated ? 'Dashboard Admin' : 'Admin Panel'}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="hidden lg:flex justify-end">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Transaksi Sukses", value: "99.9%" },
                  { label: "Respons", value: "<1 Menit" },
                  { label: "Pelanggan Puas", value: "10,000+" },
                  { label: "Tahun Pengalaman", value: "5+" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center"
                  >
                    <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-white/60 text-sm">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
