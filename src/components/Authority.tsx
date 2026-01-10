import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const Authority = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <Quote className="w-12 h-12 text-accent/30 mx-auto mb-8" />
          <blockquote className="text-2xl md:text-3xl lg:text-4xl font-medium text-foreground leading-relaxed">
            "Soluções pensadas para o{" "}
            <span className="text-gradient">negócio</span>, não só para a
            tecnologia."
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold">DS</span>
            </div>
            <div className="text-left">
              <div className="font-semibold text-foreground">Denis Stein</div>
              <div className="text-muted-foreground text-sm">
                Desenvolvedor & Analista de Sistemas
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
              className="p-6 rounded-2xl bg-card border border-border"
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
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                "Espaço reservado para depoimentos futuros de clientes
                satisfeitos com os projetos entregues."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-muted" />
                <div>
                  <div className="font-medium text-card-foreground text-sm">
                    Cliente {i}
                  </div>
                  <div className="text-muted-foreground text-xs">Empresa</div>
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
