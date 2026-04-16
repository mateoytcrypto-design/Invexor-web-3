import React from 'react';
import { motion, useInView } from 'framer-motion';

const TEAM = [
  {
    name: 'Esteban Castro',
    role: 'Fundador & Asesor Financiero',
    tag: 'LIDERAZGO',
  },
  {
    name: 'Florencia Ilarri',
    role: 'Atención al cliente y soporte operativo',
    tag: 'OPERACIONES',
  },
  {
    name: 'Leandro Santos',
    role: 'Operaciones y coordinación de estrategias',
    tag: 'ESTRATEGIA',
  },
  {
    name: 'Candela Lara',
    role: 'Analista de mercado y soporte en carteras',
    tag: 'ANÁLISIS',
  },
];

function TeamMember({ member, index }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      className="group relative"
    >
      {/* Avatar placeholder */}
      <div className="relative w-full aspect-square mb-6 overflow-hidden bg-muted/30 border border-border group-hover:border-primary/20 transition-colors duration-500">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl font-inter font-bold text-border group-hover:text-primary/20 transition-colors duration-500">
            {member.name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
      </div>

      <span className="font-mono text-[10px] tracking-[0.2em] text-primary/50 uppercase">
        {member.tag}
      </span>
      <h3 className="text-lg font-inter font-semibold text-foreground mt-1">
        {member.name}
      </h3>
      <p className="text-sm text-muted-foreground mt-1">
        {member.role}
      </p>
    </motion.div>
  );
}

export default function TeamSection() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="team" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={ref} className="mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="font-mono text-xs tracking-[0.3em] text-primary/60 uppercase block mb-4"
          >
            — Nuestro equipo
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-display font-inter font-bold text-foreground leading-tight"
          >
            Profesionales
            <br />
            <span className="text-muted-foreground">comprometidos</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 max-w-xl text-muted-foreground leading-relaxed"
          >
            Un equipo profesional, comprometido y enfocado en acompañarte en cada paso
            de tu camino financiero.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TEAM.map((member, i) => (
            <TeamMember key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}