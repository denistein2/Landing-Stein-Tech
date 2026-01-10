import { motion } from "framer-motion";
import { Globe, Cog, Headphones } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Desenvolvimento Web",
    description: "Sites profissionais em WordPress, otimizados para performance e conversão. Do simples ao complexo.",
  },
  {
    icon: Cog,
    title: "Sistemas e Automações",
    description: "Sistemas sob medida que automatizam processos e eliminam trabalho manual repetitivo.",
  },
  {
    icon: Headphones,
    title: "Suporte e Implantação",
    description: "Implantação de sistemas, treinamento de equipes e suporte técnico contínuo.",
  },
];

const Services = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            O que eu faço
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
            Soluções que resolvem problemas reais
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-8 bg-card rounded-2xl border border-border card-hover"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors">
                <service.icon className="w-7 h-7 text-primary group-hover:text-accent transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
