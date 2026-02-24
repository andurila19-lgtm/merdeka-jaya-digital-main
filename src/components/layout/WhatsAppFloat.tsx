import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export const WhatsAppFloat = () => {
  const phoneNumber = "6281234567890";
  const message = "Halo, saya ingin bertanya tentang produk di Merdeka Jaya Cell";

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <motion.button
      onClick={handleClick}
      className="whatsapp-float flex items-center gap-3 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.3 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle className="w-6 h-6" />
      <span className="font-semibold hidden sm:inline">Chat WhatsApp</span>
    </motion.button>
  );
};
