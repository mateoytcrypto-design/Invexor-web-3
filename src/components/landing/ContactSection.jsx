import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

export default function ContactSection({ contactImage }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    investment: '',
    timeframe: '',
    message: '',
  });

  const steps = [
    {
      label: 'DATOS PERSONALES',
      fields: (
        <div className="space-y-4">
          <Input
            placeholder="Tu nombre completo"
            className="bg-transparent border-border focus:border-primary/40 h-12 font-inter text-foreground placeholder:text-muted-foreground/50"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            type="email"
            placeholder="Tu email"
            className="bg-transparent border-border focus:border-primary/40 h-12 font-inter text-foreground placeholder:text-muted-foreground/50"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
      ),
    },
    {
      label: 'TU INVERSIÓN',
      fields: (
        <div className="space-y-4">
          <Select
            value={formData.investment}
            onValueChange={(v) => setFormData({ ...formData, investment: v })}
          >
            <SelectTrigger className="bg-transparent border-border focus:border-primary/40 h-12 text-foreground">
              <SelectValue placeholder="Monto a invertir" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="< USD 10.000">Menos de USD 10.000</SelectItem>
              <SelectItem value="USD 10.000 - 50.000">USD 10.000 - 50.000</SelectItem>
              <SelectItem value="USD 50.000 - 100.000">USD 50.000 - 100.000</SelectItem>
              <SelectItem value="> USD 100.000">Más de USD 100.000</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={formData.timeframe}
            onValueChange={(v) => setFormData({ ...formData, timeframe: v })}
          >
            <SelectTrigger className="bg-transparent border-border focus:border-primary/40 h-12 text-foreground">
              <SelectValue placeholder="Horizonte de inversión" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="corto">Corto plazo (menos de 1 año)</SelectItem>
              <SelectItem value="medio">Mediano plazo (1 - 3 años)</SelectItem>
              <SelectItem value="largo">Largo plazo (más de 3 años)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      ),
    },
    {
      label: 'MENSAJE',
      fields: (
        <Textarea
          placeholder="¿En qué podemos ayudarte?"
          className="bg-transparent border-border focus:border-primary/40 min-h-[120px] font-inter text-foreground placeholder:text-muted-foreground/50 resize-none"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
      ),
    },
  ];

  const handleSubmit = () => {
    const { name, email } = formData;
    if (!name || !email) {
      toast.error('Completá tu nombre y email');
      setStep(0);
      return;
    }
    const msg = `Hola, soy ${name} (${email}). Quiero invertir ${formData.investment || 'un monto a definir'} a ${formData.timeframe || 'plazo a definir'}. ${formData.message}`;
    window.open(
      `https://api.whatsapp.com/send/?phone=5491131067474&text=${encodeURIComponent(msg)}&type=phone_number&app_absent=0`,
      '_blank'
    );
    toast.success('Redirigiendo a WhatsApp...');
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={contactImage}
          alt="Frosted glass architectural detail"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="hairline w-full mb-32" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="font-mono text-xs tracking-[0.3em] text-primary/60 uppercase block mb-4">
              — Contacto
            </span>
            <h2 className="text-display font-inter font-bold text-foreground leading-tight mb-6">
              Empezá
              <br />
              <span className="text-muted-foreground">a invertir hoy</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-12 max-w-md">
              Agendá una llamada con nuestro equipo y descubrí cómo podemos ayudarte
              a alcanzar tus objetivos financieros.
            </p>

            <div className="space-y-6">
              {[
                { icon: Phone, label: '+54 9 11 3106-7474', sub: 'WHATSAPP' },
                { icon: Clock, label: 'Lun - Vie · 9:00 - 18:00', sub: 'HORARIO' },
                { icon: MapPin, label: 'Buenos Aires, Argentina', sub: 'UBICACIÓN' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={sub} className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center border border-border">
                    <Icon size={16} className="text-muted-foreground" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-primary/50 uppercase">
                      {sub}
                    </div>
                    <div className="text-sm text-foreground">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8 lg:p-10"
          >
            {/* Step indicators */}
            <div className="flex gap-2 mb-8">
              {steps.map((s, i) => (
                <button
                  key={s.label}
                  onClick={() => setStep(i)}
                  className="flex items-center gap-2"
                >
                  <div
                    className={`h-1 transition-all duration-300 ${
                      i === step ? 'w-8 bg-primary' : i < step ? 'w-4 bg-primary/40' : 'w-4 bg-border'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="font-mono text-[10px] tracking-[0.2em] text-primary/50 uppercase mb-2">
              PASO {step + 1} DE {steps.length}
            </div>
            <h3 className="text-lg font-inter font-semibold text-foreground mb-6">
              {steps[step].label}
            </h3>

            {steps[step].fields}

            <div className="flex justify-between mt-8">
              {step > 0 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="font-mono text-xs tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                >
                  ANTERIOR
                </button>
              )}
              <div className="ml-auto">
                {step < steps.length - 1 ? (
                  <button
                    onClick={() => setStep(step + 1)}
                    className="group flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-mono text-xs tracking-widest hover:shadow-[0_0_30px_hsl(186_100%_50%/0.2)] transition-all duration-300"
                  >
                    SIGUIENTE
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    className="group flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-mono text-xs tracking-widest hover:shadow-[0_0_30px_hsl(33_100%_50%/0.2)] transition-all duration-300"
                  >
                    ENVIAR POR WHATSAPP
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}