import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">M</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Merdeka Jaya Cell</h3>
                <p className="text-sm text-background/60">Pulsa & Layanan Digital</p>
              </div>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Konter digital terpercaya di Jimbaran, Bali. Menyediakan pulsa, paket data, 
              token listrik, dan berbagai layanan digital lainnya dengan harga bersaing.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Layanan Kami</h4>
            <ul className="space-y-3">
              {["Pulsa All Operator", "Paket Data", "Token Listrik PLN", "eSIM", "Voucher Game", "Streaming"].map((item) => (
                <li key={item}>
                  <Link to="/produk" className="text-background/70 hover:text-primary transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Informasi</h4>
            <ul className="space-y-3">
              {[
                { name: "Tentang Kami", path: "/tentang" },
                { name: "Syarat & Ketentuan", path: "/syarat" },
                { name: "Kebijakan Privasi", path: "/privasi" },
                { name: "FAQ", path: "/faq" },
                { name: "Kontak", path: "/kontak" },
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-background/70 hover:text-primary transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-background/70 text-sm">
                  Jl. Uluwatu No. 123, Jimbaran, Kuta Selatan, Badung, Bali 80361
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+6281234567890" className="text-background/70 hover:text-primary transition-colors text-sm">
                  +62 812-3456-7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@merdekajayacell.com" className="text-background/70 hover:text-primary transition-colors text-sm">
                  info@merdekajayacell.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <span className="text-background/70 text-sm">
                  08.00 - 22.00 WITA
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-background/10">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/60 text-sm text-center md:text-left">
            © 2024 Merdeka Jaya Cell. Hak Cipta Dilindungi.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-background/60 text-sm">Pembayaran aman:</span>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-background/10 rounded text-xs font-medium">QRIS</div>
              <div className="px-3 py-1 bg-background/10 rounded text-xs font-medium">Bank Transfer</div>
              <div className="px-3 py-1 bg-background/10 rounded text-xs font-medium">E-Wallet</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
