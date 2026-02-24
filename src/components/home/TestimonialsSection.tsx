import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Made Surya",
    role: "Pengusaha, Jimbaran",
    content: "Pelayanan cepat dan harga sangat bersaing. Sudah jadi langganan untuk isi token listrik setiap bulan!",
    rating: 5,
    avatar: "MS",
  },
  {
    name: "Ni Ketut Dewi",
    role: "Ibu Rumah Tangga",
    content: "Praktis banget beli pulsa lewat Merdeka Jaya Cell. Transaksi cepat, gak perlu antri ke konter.",
    rating: 5,
    avatar: "ND",
  },
  {
    name: "I Wayan Arta",
    role: "Mahasiswa",
    content: "Harga paket data paling murah dibanding yang lain. Support via WhatsApp juga fast response!",
    rating: 5,
    avatar: "WA",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Apa Kata <span className="text-primary">Pelanggan?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Ribuan pelanggan telah mempercayai kami untuk kebutuhan digital mereka
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-premium p-6 md:p-8 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-semibold">{testimonial.avatar}</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
