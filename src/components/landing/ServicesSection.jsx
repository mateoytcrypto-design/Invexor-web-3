import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Globe, MessageCircle, BookOpen, Target } from 'lucide-react';

const SERVICES = [
  {
    icon: Globe,
    title: 'Mercados globales',
    description: 'Invertí en bonos, Cedears, ETFs, Fondos y Acciones de EE.UU, Europa y más.',
    tag: 'GLOBAL ACCESS',
  },
  {
    icon: MessageCircle,
    title: 'Asistencia continua',
    description: 'Contacto directo por WhatsApp para resolver tus dudas en el momento.',
    tag: 'SOPORTE 24/7',
  },
  {
    icon: BookOpen,
    title: 'Educación financiera',
    description: 'Aprendé a invertir con herramientas simples, prácticas y actualizadas.',
    tag: 'FORMACIÓN',
  },
  {
    icon: Target,
    title: 'Planificación integral',
    description: 'Creamos un plan de inversión según tu perfil, objetivos y etapa de vida.',
    tag: 'ESTRATEGIA',
  },
];

function ServiceCard({ service, index }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="group relative glass-card p-8 hover:border-primary/20 transition-all duration-500"
    >
      {/* Tag */}
      <span className="font-mono text-[10px] tracking-[0.2em] text-primary/60 uppercase">
        {service.tag}
      </span>

      {/* Icon */}
      <div className="mt-6 mb-6 w-12 h-12 flex items-center justify-center border border-border group-hover:border-primary/40 transition-colors duration-500">
        <service.icon size={20} className="text-muted-foreground group-hover:text-primary transition-colors duration-500" />
      </div>

      {/* Content */}
      <h3 className="text-xl font-inter font-semibold text-foreground mb-3">
        {service.title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {service.description}
      </p>

      {/* Bottom line */}
      <div className="mt-8 h-[0.5px] bg-border group-hover:bg-primary/30 transition-colors duration-700" />

      {/* Number */}
      <div className="absolute top-8 right-8 font-mono text-xs text-border group-hover:text-primary/30 transition-colors duration-500">
        0{index + 1}
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="font-mono text-xs tracking-[0.3em] text-primary/60 uppercase block mb-4"
          >
            — Nuestros servicios
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-display font-inter font-bold text-foreground leading-tight"
          >
            Acompañamos tu
            <br />
            <span className="text-muted-foreground">camino financiero</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.tag} service={service} index={i} />
          ))}
        </div>

        {/* CTA */}

      </div>
    </section>
  );
}