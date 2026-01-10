import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Mais de 10 anos de experiência em TI",
  "Especialista em suporte, sistemas e treinamentos",
  "Foco em resolver problemas reais do negócio",
  "Comunicação clara e prazos respeitados",
];

const About = () => {
  return (
    <section id="sobre" className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-4xl font-bold text-gradient">ST</span>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-16 h-16 bg-primary/10 rounded-xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              Sobre
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
              Profissional focado em resultados
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Sou Denis Stein, profissional de tecnologia com mais de uma década de experiência no mercado, atuando em suporte técnico, implantação de sistemas, treinamentos empresariais e desenvolvimento de soluções digitais.
              </p>
              <p>
                Minha trajetória inclui trabalho direto com empresas de diversos portes, capacitando equipes, resolvendo problemas de infraestrutura e implementando sistemas que realmente funcionam no dia a dia.
              </p>
              <p>
                Acredito que tecnologia deve ser uma ferramenta para simplificar processos e gerar resultados. Por isso, trabalho de perto com cada cliente para entender suas necessidades e entregar soluções práticas.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {highlights.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
