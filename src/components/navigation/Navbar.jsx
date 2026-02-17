import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X, ShoppingBag, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "Home" },
    { name: "Menu", path: "Menu" },
    { name: "Services", path: "Services" },
    { name: "About", path: "About" },
    { name: "Contact", path: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to={createPageUrl("Home")} className="flex items-center gap-2">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white font-black text-xl">BZ</span>
            </div>
            <div className="hidden sm:block">
              <h1
                className={`font-black text-xl tracking-tight ${scrolled ? "text-gray-900" : "text-white"}`}
              >
                BURGER<span className="text-amber-500">ZONE</span>
              </h1>
              <p
                className={`text-[10px] tracking-[0.2em] uppercase ${scrolled ? "text-gray-500" : "text-white/70"}`}
              >
                Premium Burgers
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={createPageUrl(link.path)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-amber-500/10 ${
                  scrolled
                    ? "text-gray-700 hover:text-amber-600"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className={`rounded-full ${scrolled ? "text-gray-700" : "text-white"}`}
            >
              <Phone className="w-4 h-4 mr-2" />
              Order Now
            </Button>
            <Button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-full shadow-lg shadow-amber-500/30">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Cart
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              scrolled
                ? "text-gray-900 hover:bg-gray-100"
                : "text-white hover:bg-white/10"
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={createPageUrl(link.path)}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-amber-50 hover:text-amber-600 transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-4 border-t mt-4 space-y-3">
                <Button
                  variant="outline"
                  className="w-full rounded-xl border-amber-500 text-amber-600 hover:bg-amber-50"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call to Order
                </Button>
                <Button className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  View Cart
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
