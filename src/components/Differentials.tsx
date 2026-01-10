import { motion } from "framer-motion";
import { CheckCircle2, Eye, MessageSquare, Zap, Target, Award } from "lucide-react";

const differentials = [
  {
    icon: Eye,
    title: "Visão técnica e operacional",
    description: "Entendo tanto a tecnologia quanto o funcionamento real do negócio.",
  },
  {
    icon: MessageSquare,
    title: "Comunicação clara",
    description: "Traduzo termos técnicos para equipes não técnicas.",
  },
  {
    icon: Zap,
    title: "Aprendizado rápido",
    description: "Capacidade de dominar qualquer sistema rapidamente.",
  },
  {
    icon: Target,
    title: "Foco em problemas reais",
    description: "Resolvo situações do dia a dia empresarial.",
  },
  {
    icon: Award,
    title: "Experiência prática",
    description: "Conhecimento aplicado, não apenas teórico.",
  },
];

const Differentials = () => {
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
            Diferenciais
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
            Por que trabalhar comigo
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentials.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-card border border-border card-hover"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
                <item.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentials;
