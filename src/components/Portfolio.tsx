import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Implantação ERP Completo",
    description: "Sistema ERP implantado e equipe treinada em módulos financeiros e fiscais.",
    tag: "Implantação",
  },
  {
    title: "Treinamento Equipe Comercial",
    description: "Capacitação de 15 colaboradores em operação de caixa e vendas.",
    tag: "Treinamento",
  },
  {
    title: "Site Institucional",
    description: "Desenvolvimento de site profissional em WordPress com SEO otimizado.",
    tag: "Desenvolvimento Web",
  },
  {
    title: "Infraestrutura de Rede",
    description: "Configuração completa de rede para empresa com 3 filiais.",
    tag: "Suporte Técnico",
  },
  {
    title: "Gestão de Redes Sociais",
    description: "Criação de conteúdo e gestão de anúncios para e-commerce.",
    tag: "Marketing",
  },
  {
    title: "Sistema de Automação",
    description: "Automação de processos de faturamento e conciliação bancária.",
    tag: "Implantação",
  },
];

const tagColors: Record<string, string> = {
  "Suporte Técnico": "bg-blue-500/10 text-blue-600",
  "Implantação": "bg-purple-500/10 text-purple-600",
  "Treinamento": "bg-green-500/10 text-green-600",
  "Desenvolvimento Web": "bg-accent/10 text-accent",
  "Marketing": "bg-pink-500/10 text-pink-600",
};

const Portfolio = () => {
  return (
    <section id="portfolio" className="section-padding bg-secondary/50">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Portfólio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
            Projetos que geraram resultados
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Alguns dos projetos e serviços realizados para empresas reais, sempre focando em resolver problemas e gerar valor.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border card-hover cursor-pointer"
            >
              <div className="aspect-video bg-muted relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-hero/60">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                    <ExternalLink className="w-5 h-5 text-accent-foreground" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${tagColors[project.tag] || 'bg-accent/10 text-accent'}`}>
                  {project.tag}
                </span>
                <h3 className="text-lg font-semibold text-card-foreground mt-4 mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
