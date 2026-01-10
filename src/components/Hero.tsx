import { motion } from "framer-motion";
import { ArrowRight, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center bg-hero pt-20"
    >
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      {/* Gradient orb */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="container-narrow mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-hero-muted text-sm">Disponível para novos projetos</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-hero-foreground leading-tight mb-6"
          >
            Transformo problemas em{" "}
            <span className="text-gradient">soluções digitais</span>{" "}
            eficientes
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-hero-muted mb-10 max-w-2xl"
          >
            Desenvolvimento web, sistemas e soluções sob medida para negócios reais. 
            Mais de 10 anos transformando ideias em resultados concretos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2 text-base px-8"
            >
              <Briefcase className="w-5 h-5" />
              Ver Portfólio
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white/20 text-hero-foreground hover:bg-white/10 gap-2 text-base px-8"
            >
              Entrar em Contato
              <ArrowRight className="w-5 h-5" />
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-8 md:gap-16 mt-16 pt-16 border-t border-white/10"
          >
            <div>
              <div className="text-3xl md:text-4xl font-bold text-hero-foreground">10+</div>
              <div className="text-hero-muted text-sm mt-1">Anos de experiência</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-hero-foreground">50+</div>
              <div className="text-hero-muted text-sm mt-1">Projetos entregues</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-hero-foreground">100%</div>
              <div className="text-hero-muted text-sm mt-1">Clientes satisfeitos</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
