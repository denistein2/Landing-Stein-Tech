import { motion } from "framer-motion";
import { Globe, Rocket, Code2, Zap } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Sites WordPress",
    description: "Desenvolvimento de sites profissionais em WordPress, otimizados para performance e SEO.",
  },
  {
    icon: Rocket,
    title: "Landing Pages",
    description: "Criação de landing pages de alta conversão focadas em resultados.",
  },
  {
    icon: Code2,
    title: "Sistemas Personalizados",
    description: "Desenvolvimento de sistemas em Java, JavaScript e Python sob medida.",
  },
  {
    icon: Zap,
    title: "Automação de Processos",
    description: "Soluções que automatizam tarefas repetitivas e otimizam fluxos de trabalho.",
  },
];

const DevelopmentServices = () => {
  return (
    <section className="section-padding bg-hero">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Desenvolvimento e Tecnologia
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-hero-foreground mt-4">
            Soluções digitais sob medida
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-4">
                <service.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-hero-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-hero-muted text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DevelopmentServices;
