import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin, ChevronDown, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const navLinks = [
  { name: "Beranda", path: "/" },
  { name: "Produk", path: "/produk" },
  { name: "Tentang Kami", path: "/tentang" },
  { name: "Kontak", path: "/kontak" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const handleAdminLogin = () => {
    navigate('/admin/login');
  };

  const handleAdminLogout = () => {
    logout();
    navigate('/');
  };

  const handleAdminDashboard = () => {
    navigate('/admin/dashboard');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2 text-sm hidden md:block">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              +62 812-3456-7890
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Jimbaran, Bali
            </span>
          </div>
          <span className="font-medium">Buka: 08.00 - 22.00 WITA</span>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="bg-background/95 backdrop-blur-lg border-b border-border/50 shadow-soft">
        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg md:text-xl">M</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-foreground text-lg md:text-xl leading-tight">
                  Merdeka Jaya
                </span>
                <span className="text-xs text-muted-foreground font-medium -mt-0.5">
                  Cell
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    location.pathname === link.path
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated ? (
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleAdminDashboard}>
                    <User className="w-4 h-4 mr-2" />
                    Dashboard Admin
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleAdminLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <>
                  <Button variant="outline" size="sm">
                    Masuk
                  </Button>
                  <Button size="sm" onClick={handleAdminLogin}>
                    Admin Login
                  </Button>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-t border-border"
            >
              <div className="container py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      location.pathname === link.path
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4 flex gap-3">
                  {isAuthenticated ? (
                    <div className="flex gap-3 w-full">
                      <Button variant="outline" className="flex-1" onClick={handleAdminDashboard}>
                        <User className="w-4 h-4 mr-2" />
                        Dashboard
                      </Button>
                      <Button variant="outline" className="flex-1" onClick={handleAdminLogout}>
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </Button>
                    </div>
                  ) : (
                    <>
                      <Button variant="outline" className="flex-1">
                        Masuk
                      </Button>
                      <Button className="flex-1" onClick={handleAdminLogin}>
                        Admin Login
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
