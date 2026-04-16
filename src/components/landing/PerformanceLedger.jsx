import React from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Shield, BarChart3, Wallet } from 'lucide-react';

const FUNDS = [
  {
    icon: TrendingUp,
    name: 'Renta Variable Global',
    tag: 'GROWTH',
    metrics: [
      { label: 'RENDIMIENTO', value: '+18.4%' },
      { label: 'RIESGO', value: 'ALTO' },
      { label: 'HORIZONTE', value: '+3 AÑOS' },
    ],
    sparkline: [20, 35, 28, 45, 38, 52, 48, 60, 55, 72, 68, 80],
    color: 'primary',
  },
  {
    icon: Shield,
    name: 'Renta Fija Conservadora',
    tag: 'STABLE',
    metrics: [
      { label: 'RENDIMIENTO', value: '+8.2%' },
      { label: 'RIESGO', value: 'BAJO' },
      { label: 'HORIZONTE', value: '+1 AÑO' },
    ],
    sparkline: [40, 42, 44, 43, 46, 48, 47, 50, 52, 54, 55, 57],
    color: 'secondary',
  },
  {
    icon: BarChart3,
    name: 'Estrategia Mixta',
    tag: 'BALANCED',
    metrics: [
      { label: 'RENDIMIENTO', value: '+12.7%' },
      { label: 'RIESGO', value: 'MEDIO' },
      { label: 'HORIZONTE', value: '+2 AÑOS' },
    ],
    sparkline: [30, 38, 35, 42, 40, 48, 45, 55, 50, 58, 62, 65],
    color: 'primary',
  },
  {
    icon: Wallet,
    name: 'Cedears & ETFs',
    tag: 'INTERNATIONAL',
    metrics: [
      { label: 'RENDIMIENTO', value: '+22.1%' },
      { label: 'RIESGO', value: 'ALTO' },
      { label: 'HORIZONTE', value: '+3 AÑOS' },
    ],
    sparkline: [15, 25, 20, 40, 35, 50, 42, 58, 65, 70, 75, 85],
    color: 'accent',
  },
];

function MiniSparkline({ data, color }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const h = 40;
  const w = 120;
  const step = w / (data.length - 1);

  const points = data.map((v, i) => `${i * step},${h - ((v - min) / range) * h}`).join(' ');
  const colorVal = color === 'accent' ? 'hsl(33 100% 50%)' : color === 'secondary' ? 'hsl(240 4% 66%)' : 'hsl(186 100% 50%)';

  return (
    <svg width={w} height={h} className="overflow-visible">
      <defs>
        <linearGradient id={`grad-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={colorVal} stopOpacity="0.3" />
          <stop offset="100%" stopColor={colorVal} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        points={points}
        fill="none"
        stroke={colorVal}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon
        points={`0,${h} ${points} ${w},${h}`}
        fill={`url(#grad-${color})`}
      />
    </svg>
  );
}

function FundCard({ fund, index }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="group glass-card p-6 lg:p-8 hover:border-primary/20 transition-all duration-500 flex flex-col"
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-primary/50 uppercase">
            {fund.tag}
          </span>
          <h3 className="text-lg font-inter font-semibold text-foreground mt-1">
            {fund.name}
          </h3>
        </div>
        <div className="w-10 h-10 flex items-center justify-center border border-border group-hover:border-primary/30 transition-colors">
          <fund.icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
      </div>

      <div className="mb-6">
        <MiniSparkline data={fund.sparkline} color={fund.color} />
      </div>

      <div className="mt-auto grid grid-cols-3 gap-3">
        {fund.metrics.map((m) => (
          <div key={m.label}>
            <div className="font-mono text-[9px] tracking-[0.15em] text-muted-foreground/60 uppercase">
              {m.label}
            </div>
            <div className="font-mono text-sm text-foreground font-medium mt-0.5">
              {m.value}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function PerformanceLedger({ servicesImage }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={servicesImage}
          alt="Geometric labyrinth pattern"
          className="w-full h-full object-cover opacity-5"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={ref} className="mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="font-mono text-xs tracking-[0.3em] text-primary/60 uppercase block mb-4"
          >
            — Estrategias de inversión
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-display font-inter font-bold text-foreground leading-tight"
          >
            Performance
            <br />
            <span className="text-muted-foreground">Ledger</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FUNDS.map((fund, i) => (
            <FundCard key={fund.name} fund={fund} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}