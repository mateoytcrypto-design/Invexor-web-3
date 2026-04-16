import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'INICIO', href: '#hero' },
  { label: 'SERVICIOS', href: '#services' },
  { label: 'NOSOTROS', href: '#about' },
  { label: 'CONTACTO', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass py-3' : 'py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          <button onClick={() => handleNav('#hero')} className="flex items-center gap-3 group">
            <div className="w-8 h-8 border border-primary/60 flex items-center justify-center">
              <div className="w-2 h-2 bg-primary" />
            </div>
            <span className="font-mono text-sm font-semibold tracking-widest text-foreground">
              INVEXOR
            </span>
          </button>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className="font-mono text-xs tracking-widest text-muted-foreground hover:text-primary transition-colors duration-300 uppercase"
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://api.whatsapp.com/send/?phone=5491131067474&text=Hola%2C+estoy+interesado+en+recibir+asesoramiento+financiero.&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-5 py-2 border border-primary/40 text-primary font-mono text-xs tracking-widest hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              CONTACTO
            </a>
          </div>

          <button
            className="lg:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.button
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => handleNav(item.href)}
                className="font-mono text-sm tracking-widest text-muted-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </motion.button>
            ))}
            <motion.a
              href="https://api.whatsapp.com/send/?phone=5491131067474&text=Hola%2C+estoy+interesado+en+recibir+asesoramiento+financiero.&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_ITEMS.length * 0.1 }}
              onClick={() => setMobileOpen(false)}
              className="px-6 py-3 border border-primary/40 text-primary font-mono text-xs tracking-widest hover:bg-primary hover:text-primary-foreground transition-all"
            >
              CONTACTO
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}