import { motion } from "framer-motion";
import { 
  Palette, 
  Sparkles, 
  Video, 
  Share2, 
  Megaphone, 
  Youtube,
  PenTool,
  Target
} from "lucide-react";

const services = [
  { icon: Sparkles, text: "Criação de artes com e sem Inteligência Artificial" },
  { icon: Palette, text: "Design no Canva e Photoshop" },
  { icon: Share2, text: "Criação de conteúdo para redes sociais" },
  { icon: Video, text: "Edição de vídeos" },
  { icon: PenTool, text: "Storytelling e posicionamento de marca" },
  { icon: Target, text: "Branding digital" },
  { icon: Megaphone, text: "Criação e gestão de anúncios na Meta (Facebook e Instagram)" },
  { icon: Youtube, text: "Publicação e gestão de conteúdo no YouTube" },
];

const MarketingServices = () => {
  return (
    <section className="section-padding bg-secondary/50">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Marketing, Conteúdo e Branding
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
            Presença digital que gera resultados
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group p-5 rounded-xl bg-card border border-border hover:border-accent/30 transition-all duration-300"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <service.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-muted-foreground text-sm leading-relaxed pt-2">
                  {service.text}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketingServices;
