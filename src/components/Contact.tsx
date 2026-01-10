import { motion } from "framer-motion";
import { MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  return (
    <section id="contato" className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              Contato
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
              Vamos conversar sobre seu projeto?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Precisa de suporte técnico, treinamento para sua equipe ou desenvolvimento de soluções? 
              Entre em contato e vamos encontrar a melhor solução juntos.
            </p>

            <Button 
              size="lg" 
              className="bg-green-600 hover:bg-green-700 text-white gap-3 text-base w-full sm:w-auto"
              asChild
            >
              <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5" />
                Falar no WhatsApp
              </a>
            </Button>

            <div className="mt-12 pt-8 border-t border-border">
              <p className="text-muted-foreground text-sm mb-4">
                Ou se preferir, me envie uma mensagem:
              </p>
              <div className="space-y-2 text-foreground">
                <p className="flex items-center gap-2">
                  <span className="text-muted-foreground">Email:</span>
                  contato@steintechnology.com.br
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-muted-foreground">Localização:</span>
                  Brasil
                </p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card rounded-2xl p-8 border border-border"
          >
            <form className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-card-foreground mb-2"
                >
                  Seu nome
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Como posso te chamar?"
                  className="bg-background"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-card-foreground mb-2"
                >
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  className="bg-background"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-card-foreground mb-2"
                >
                  Mensagem
                </label>
                <Textarea
                  id="message"
                  placeholder="Conte-me sobre sua necessidade..."
                  rows={5}
                  className="bg-background resize-none"
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                className="w-full bg-primary hover:bg-primary/90 gap-2"
              >
                <Send className="w-4 h-4" />
                Enviar Mensagem
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
