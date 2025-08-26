import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-wedding-design.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-wedding-cream/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-bold text-wedding-navy leading-tight mb-6">
            Designs Únicos
            <span className="block text-wedding-gold">para Amor Único</span>
          </h1>
          
          <p className="text-xl md:text-2xl font-inter text-wedding-navy/80 leading-relaxed mb-8">
            Transformamos sonhos em realidade através de convites e papelaria 
            elegante que conta a história do seu amor de forma única e sofisticada.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="elegant" size="lg" asChild>
              <Link to="/portfolio">Ver Portfólio</Link>
            </Button>
            <Button variant="romantic" size="lg" asChild>
              <Link to="/contato">Solicitar Orçamento</Link>
            </Button>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap items-center gap-8 text-sm font-inter text-wedding-navy/60">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-wedding-gold rounded-full"></div>
              <span>+200 casais felizes</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-wedding-gold rounded-full"></div>
              <span>5 anos de experiência</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-wedding-gold rounded-full"></div>
              <span>Designs personalizados</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;