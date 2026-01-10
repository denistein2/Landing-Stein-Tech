import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const quotes = [
  "Tecnologia aplicada para funcionar no mundo real",
  "Soluções pensadas para pessoas, processos e resultados",
];

const Authority = () => {
  return (
    <section className="section-padding bg-hero">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <Quote className="w-12 h-12 text-accent/30 mx-auto mb-8" />
          <blockquote className="text-2xl md:text-3xl lg:text-4xl font-medium text-hero-foreground leading-relaxed">
            "{quotes[0]}"
          </blockquote>
          <p className="text-lg md:text-xl text-hero-muted mt-6">
            "{quotes[1]}"
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold">ST</span>
            </div>
            <div className="text-left">
              <div className="font-semibold text-hero-foreground">Stein Technology</div>
              <div className="text-hero-muted text-sm">
                Tecnologia, Sistemas e Treinamentos
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonials placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20 grid md:grid-cols-3 gap-6"
        >
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white/5 border border-white/10"
            >
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-hero-muted text-sm leading-relaxed mb-4">
                "Espaço reservado para depoimentos futuros de clientes
                satisfeitos com os projetos entregues."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10" />
                <div>
                  <div className="font-medium text-hero-foreground text-sm">
                    Cliente {i}
                  </div>
                  <div className="text-hero-muted text-xs">Empresa</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Authority;
