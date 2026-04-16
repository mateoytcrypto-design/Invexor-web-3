import React from 'react';

const NAV_ITEMS = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Servicios', href: '#services' },
  { label: 'Nosotros', href: '#about' },
  { label: 'Contacto', href: '#contact' },
];

export default function Footer() {
  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 border border-primary/60 flex items-center justify-center">
                <div className="w-2 h-2 bg-primary" />
              </div>
              <span className="font-mono text-sm font-semibold tracking-widest text-foreground">
                INVEXOR
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Asesoramiento financiero estratégico. Invirtiendo tus ideas con claridad
              y compromiso.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-primary/50 uppercase block mb-4">
              NAVEGACIÓN
            </span>
            <div className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNav(item.href)}
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>


        </div>

        <div className="hairline w-full mt-12 mb-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground">
            © {new Date().getFullYear()} INVEXOR — TODOS LOS DERECHOS RESERVADOS
          </span>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" />
            <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground">
              SISTEMA ACTIVO
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}