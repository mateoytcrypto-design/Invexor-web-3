import React from 'react';
import { motion, useInView } from 'framer-motion';

export default function AboutSection({ aboutImage }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Hairline separator */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="hairline w-full mb-32" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={aboutImage}
                alt="Abstract monolithic pillar"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
            {/* Decorative corner */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r border-b border-primary/20" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-l border-t border-primary/20" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-mono text-xs tracking-[0.3em] text-primary/60 uppercase block mb-6">
              — Sobre nosotros
            </span>

            <h2 className="text-display font-inter font-bold text-foreground leading-tight mb-8">
              Visión
              <br />
              <span className="text-muted-foreground">estratégica</span>
            </h2>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Si no sabes por dónde empezar, nuestro equipo de expertos te guiará con
                asesoramiento adaptado a tus necesidades, identificando las mejores oportunidades
                para proteger y maximizar tu capital. Con nuestra experiencia, diseñamos planes
                a medida, gestionando los riesgos y asegurando un seguimiento constante.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}