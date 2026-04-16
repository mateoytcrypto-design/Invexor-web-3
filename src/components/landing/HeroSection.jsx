import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function HeroSection({ heroImage }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.003;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw flowing grid lines
      ctx.strokeStyle = 'rgba(0, 245, 255, 0.04)';
      ctx.lineWidth = 0.5;

      for (let i = 0; i < 20; i++) {
        ctx.beginPath();
        for (let x = 0; x <= canvas.width; x += 4) {
          const y = canvas.height * 0.5 +
            Math.sin(x * 0.003 + time + i * 0.5) * (40 + i * 8) +
            Math.cos(x * 0.001 + time * 0.7) * 20;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Accent dots
      for (let i = 0; i < 5; i++) {
        const x = (canvas.width * (0.15 + i * 0.18)) + Math.sin(time + i) * 30;
        const y = canvas.height * 0.5 + Math.cos(time * 0.8 + i * 1.2) * 60;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 245, 255, ${0.2 + Math.sin(time + i) * 0.15})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Architectural glass and steel"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      {/* Animated canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="mb-8"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground uppercase">
            — Asesoramiento financiero estratégico
          </span>
        </motion.div>

        <div className="overflow-hidden mb-12">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-hero font-inter font-black leading-[0.85] tracking-tight"
          >
            <span className="text-foreground">
              Invexor
            </span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="max-w-xl"
        >
          <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-10">
            Multiplicá tu capital con estrategias claras, asesoramiento personalizado
            y acceso a los mejores mercados del mundo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://api.whatsapp.com/send/?phone=5491131067474&text=Hola%2C+estoy+interesado+en+recibir+asesoramiento+financiero.&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-primary text-primary-foreground font-mono text-xs tracking-widest uppercase overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_hsl(186_100%_50%/0.3)] text-center"
            >
              <span className="relative z-10">Contacto</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 group-hover:translate-x-0 -translate-x-full transition-transform duration-500" />
            </a>
            <button
              onClick={scrollToServices}
              className="px-8 py-4 border border-border text-muted-foreground font-mono text-xs tracking-widest uppercase hover:border-primary/40 hover:text-primary transition-all duration-300"
            >
              Explorar servicios
            </button>
          </div>
        </motion.div>

        {/* Status ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-20 flex items-center gap-6 font-mono text-xs text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" />
            <span className="tracking-wider">MERCADOS ACTIVOS</span>
          </div>
          <div className="hairline flex-1 max-w-32" />
          <span className="tracking-wider">ASESORAMIENTO</span>
          <div className="hairline flex-1 max-w-32" />
          <span className="tracking-wider hidden sm:inline">+8 AÑOS EXP.</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToServices}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}