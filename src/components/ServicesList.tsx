import { motion } from "framer-motion";
import { ArrowRight, Globe, Rocket, Code2, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Globe,
    title: "Criação de Sites WordPress",
    description: "Sites profissionais, responsivos e otimizados para SEO. Do institucional ao e-commerce.",
  },
  {
    icon: Rocket,
    title: "Landing Pages de Alta Conversão",
    description: "Páginas focadas em converter visitantes em clientes. Design estratégico + copy persuasiva.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento de Sistemas",
    description: "Sistemas web sob medida para automatizar processos e gerenciar seu negócio com eficiência.",
  },
  {
    icon: LifeBuoy,
    title: "Consultoria e Suporte em TI",
    description: "Análise de infraestrutura, implantação de sistemas e suporte técnico especializado.",
  },
];

const ServicesList = () => {
  return (
    <section id="servicos" className="section-padding bg-hero">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Serviços
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-hero-foreground mt-4">
            Como posso ajudar seu negócio
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <service.icon className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-hero-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-hero-muted leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Button 
                    variant="ghost" 
                    className="text-accent hover:text-accent hover:bg-accent/10 p-0 h-auto gap-2 group-hover:gap-3 transition-all"
                  >
                    Saber mais
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesList;
