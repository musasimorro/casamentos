import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Heart, Palette, Users, Star, ArrowRight } from "lucide-react";
import weddingStationery from "@/assets/wedding-stationery.jpg";
import digitalInvitation from "@/assets/digital-invitation.jpg";

const Index = () => {
  const services = [
    {
      icon: Heart,
      title: "Convites Personalizados",
      description: "Convites únicos que contam a história do seu amor",
      price: "A partir de R$ 8,00"
    },
    {
      icon: Palette,
      title: "Identidade Visual Completa",
      description: "Monogramas, logos e papelaria coordenada",
      price: "A partir de R$ 800,00"
    },
    {
      icon: Users,
      title: "Artes para Redes Sociais",
      description: "Posts, stories e conteúdo digital personalizado",
      price: "A partir de R$ 300,00"
    }
  ];

  const testimonials = [
    {
      name: "Marina & Carlos",
      text: "Isabella captou perfeitamente nosso estilo! Os convites ficaram lindos e todos os convidados elogiaram.",
      rating: 5
    },
    {
      name: "Ana & João",
      text: "Profissional incrível! Entregou muito além do que esperávamos. Recomendamos de olhos fechados!",
      rating: 5
    },
    {
      name: "Sofia & Gabriel",
      text: "O atendimento foi excepcional e o resultado superou todas as nossas expectativas. Simplesmente perfeito!",
      rating: 5
    }
  ];

  const portfolioPreview = [
    {
      title: "Convites Elegantes",
      category: "Impressos",
      image: weddingStationery
    },
    {
      title: "Convites Digitais",
      category: "Interativos",
      image: digitalInvitation
    },
    {
      title: "Papelaria Completa",
      category: "Personalizada",
      image: weddingStationery
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />

      {/* Services Section */}
      <section className="py-20 bg-wedding-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-playfair font-bold text-wedding-navy mb-6">
              Nossos Serviços
            </h2>
            <p className="text-xl font-inter text-wedding-navy/70 max-w-3xl mx-auto">
              Oferecemos soluções completas para tornar seu casamento único e inesquecível
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="shadow-soft hover:shadow-elegant transition-all duration-300 bg-white">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-6">
                    <service.icon className="w-8 h-8 text-wedding-navy" />
                  </div>
                  <h3 className="text-xl font-playfair font-semibold text-wedding-navy mb-4">
                    {service.title}
                  </h3>
                  <p className="text-wedding-navy/70 font-inter mb-4">
                    {service.description}
                  </p>
                  <Badge variant="secondary" className="mb-6">
                    {service.price}
                  </Badge>
                  <Button variant="outline" className="w-full" asChild>
                    <Link to="/servicos">Saiba Mais</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-playfair font-bold text-wedding-navy mb-6">
              Alguns dos Nossos Trabalhos
            </h2>
            <p className="text-xl font-inter text-wedding-navy/70 max-w-3xl mx-auto">
              Cada projeto é único, criado especialmente para refletir a personalidade do casal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {portfolioPreview.map((item, index) => (
              <Card key={index} className="group overflow-hidden shadow-soft hover:shadow-elegant transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-wedding-navy/0 group-hover:bg-wedding-navy/20 transition-colors duration-300"></div>
                </div>
                <CardContent className="p-6">
                  <Badge variant="secondary" className="mb-3">{item.category}</Badge>
                  <h3 className="text-xl font-playfair font-semibold text-wedding-navy">
                    {item.title}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button variant="elegant" size="lg" asChild>
              <Link to="/portfolio" className="inline-flex items-center gap-2">
                Ver Portfólio Completo
                <ArrowRight size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-romantic">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-playfair font-bold text-wedding-navy mb-6">
              O que Nossos Clientes Dizem
            </h2>
            <p className="text-xl font-inter text-wedding-navy/70 max-w-3xl mx-auto">
              A satisfação dos nossos clientes é nossa maior recompensa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-soft bg-white">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-wedding-gold text-wedding-gold" />
                    ))}
                  </div>
                  <p className="text-wedding-navy/80 font-inter italic mb-6">
                    "{testimonial.text}"
                  </p>
                  <p className="text-wedding-navy font-playfair font-semibold">
                    {testimonial.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-wedding-navy text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-playfair font-bold mb-6">
            Pronto para Criar Algo Único?
          </h2>
          <p className="text-xl font-inter text-gray-300 mb-8">
            Vamos conversar sobre seus sonhos e transformá-los em realidade através do design
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="elegant" size="lg" asChild>
              <Link to="/contato">Solicitar Orçamento</Link>
            </Button>
            <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-wedding-navy" asChild>
              <Link to="/portfolio">Ver Portfólio</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
