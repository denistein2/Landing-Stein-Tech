import { motion } from "framer-motion";
import { 
  Monitor, 
  Server, 
  GraduationCap,
  Wrench,
  HardDrive,
  Shield,
  Network,
  Settings,
  BookOpen,
  CreditCard,
  Calculator,
  FileText,
  Truck,
  Building
} from "lucide-react";

const supportServices = [
  { icon: Monitor, text: "Suporte técnico a computadores, notebooks, celulares e tablets" },
  { icon: Settings, text: "Instalação de softwares, drivers e impressoras" },
  { icon: Shield, text: "Remoção de vírus e malwares" },
  { icon: Wrench, text: "Formatação e manutenção de computadores" },
  { icon: Network, text: "Instalação e manutenção de roteadores e switches" },
  { icon: Server, text: "Suporte a servidores e infraestrutura básica de rede" },
];

const systemServices = [
  { icon: HardDrive, text: "Implantação de sistemas ERP e PDV" },
  { icon: Settings, text: "Suporte e operação de sistemas empresariais" },
  { icon: BookOpen, text: "Treinamento completo de sistemas para equipes" },
  { icon: GraduationCap, text: "Rápido aprendizado e repasse para colaboradores" },
];

const trainingServices = [
  { icon: Building, text: "Cadastro de produtos, empresas, fornecedores e funcionários" },
  { icon: CreditCard, text: "Treinamento de caixa (abrir, operar vendas, fechamento)" },
  { icon: Calculator, text: "Contas a pagar e contas a receber" },
  { icon: FileText, text: "Conciliação bancária e conciliação de cartões" },
  { icon: Calculator, text: "Tesouraria e fechamento financeiro" },
  { icon: FileText, text: "Configuração fiscal: NCM, PIS, COFINS, ICMS" },
  { icon: Truck, text: "Compras e entrada de notas fiscais" },
  { icon: FileText, text: "Emissão de notas de devolução" },
  { icon: Building, text: "Transferência entre filiais" },
];

const ServiceCategory = ({ 
  title, 
  subtitle, 
  services, 
  highlight = false,
  delay = 0 
}: { 
  title: string; 
  subtitle?: string;
  services: { icon: any; text: string }[]; 
  highlight?: boolean;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className={`p-8 rounded-2xl border ${
      highlight 
        ? 'bg-gradient-to-br from-accent/10 to-primary/10 border-accent/30' 
        : 'bg-card border-border'
    }`}
  >
    <h3 className="text-xl md:text-2xl font-bold text-card-foreground mb-2">
      {title}
    </h3>
    {subtitle && (
      <p className="text-muted-foreground text-sm mb-6">{subtitle}</p>
    )}
    <ul className="space-y-4">
      {services.map((service, index) => (
        <li key={index} className="flex items-start gap-3">
          <service.icon className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
          <span className="text-muted-foreground">{service.text}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

const Services = () => {
  return (
    <section id="servicos" className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Áreas de Atuação
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
            Soluções completas para sua empresa
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <ServiceCategory
            title="Suporte e Infraestrutura"
            subtitle="Manutenção e suporte técnico completo"
            services={supportServices}
            delay={0}
          />
          <ServiceCategory
            title="Sistemas e Implantação"
            subtitle="ERP, PDV e sistemas empresariais"
            services={systemServices}
            delay={0.1}
          />
        </div>

        <div className="mt-8">
          <ServiceCategory
            title="Treinamentos Empresariais"
            subtitle="Capacitação completa para sua equipe"
            services={trainingServices}
            highlight={true}
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
