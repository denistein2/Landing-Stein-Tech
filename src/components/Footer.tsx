import { Linkedin, Github, Instagram } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-hero py-12 border-t border-white/10">
      <div className="container-narrow mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div>
            <span className="text-xl font-bold text-hero-foreground">
              Denis <span className="text-gradient">Stein</span>
            </span>
            <p className="text-hero-muted text-sm mt-2">
              Desenvolvedor de Software & Analista de Sistemas
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap gap-6 md:justify-center">
            <a href="#inicio" className="nav-link text-hero-muted hover:text-hero-foreground">
              Início
            </a>
            <a href="#sobre" className="nav-link text-hero-muted hover:text-hero-foreground">
              Sobre
            </a>
            <a href="#portfolio" className="nav-link text-hero-muted hover:text-hero-foreground">
              Portfólio
            </a>
            <a href="#servicos" className="nav-link text-hero-muted hover:text-hero-foreground">
              Serviços
            </a>
            <a href="#contato" className="nav-link text-hero-muted hover:text-hero-foreground">
              Contato
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 md:justify-end">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-hero-muted hover:bg-accent hover:text-accent-foreground transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-hero-muted hover:bg-accent hover:text-accent-foreground transition-all"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-hero-muted hover:bg-accent hover:text-accent-foreground transition-all"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-hero-muted text-sm">
            © {currentYear} Denis Stein. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
