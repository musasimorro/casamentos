import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Star, Quote, Heart } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Marina & Carlos",
      weddingDate: "Maio 2024",
      service: "Papelaria Completa",
      rating: 5,
      photo: "👰‍♀️👨‍💼",
      testimonial: "Isabella captou perfeitamente nosso estilo! Os convites ficaram lindos e todos os convidados elogiaram. O atendimento foi impecável do início ao fim, sempre muito atenciosa aos detalhes. Recomendamos de olhos fechados!",
      highlight: "Atendimento impecável e atenção aos detalhes"
    },
    {
      id: 2,
      name: "Ana & João",
      weddingDate: "Setembro 2024",
      service: "Convites Digitais + Redes Sociais",
      rating: 5,
      photo: "👩‍🦰👨‍🦱",
      testimonial: "Profissional incrível! Entregou muito além do que esperávamos. O convite digital ficou interativo e lindo, e as artes para Instagram deixaram nosso feed perfeito. A Isabella tem um talento único para capturar a essência do casal.",
      highlight: "Superou todas as expectativas"
    },
    {
      id: 3,
      name: "Sofia & Gabriel",
      weddingDate: "Janeiro 2024",
      service: "Identidade Visual + Convites",
      rating: 5,
      photo: "👸👨‍💻",
      testimonial: "O atendimento foi excepcional e o resultado superou todas as nossas expectativas. O monograma criado ficou simplesmente perfeito e usamos em todos os detalhes do casamento. A qualidade dos materiais e o cuidado com cada detalhe nos impressionaram.",
      highlight: "Qualidade excepcional dos materiais"
    },
    {
      id: 4,
      name: "Lívia & Pedro",
      weddingDate: "Junho 2024",
      service: "Papelaria Romântica",
      rating: 5,
      photo: "👩‍🎓👨‍⚕️",
      testimonial: "Isabella conseguiu traduzir perfeitamente nosso amor em papel! Cada peça da papelaria estava alinhada com nossa personalidade. O processo foi muito tranquilo e ela sempre esteve disponível para esclarecer dúvidas.",
      highlight: "Traduziu perfeitamente nossa personalidade"
    },
    {
      id: 5,
      name: "Clara & Bruno",
      weddingDate: "Março 2024",
      service: "Save the Date + Convites Minimalistas",
      rating: 5,
      photo: "👩‍🎨👨‍🔧",
      testimonial: "Adoramos o estilo minimalista que a Isabella criou para nós! Ela entendeu exatamente o que queríamos: algo elegante, clean e sofisticado. A tipografia escolhida foi perfeita e a qualidade da impressão ficou impecável.",
      highlight: "Design elegante e sofisticado"
    },
    {
      id: 6,
      name: "Fernanda & Ricardo",
      weddingDate: "Outubro 2023",
      service: "Identidade Visual Completa",
      rating: 5,
      photo: "👩‍💼👨‍🍳",
      testimonial: "Trabalho excepcional! A Isabella criou uma identidade visual única para nosso casamento. Desde o logo dos noivos até os últimos detalhes da papelaria, tudo estava perfeitamente coordenado. Recebemos muitos elogios dos convidados.",
      highlight: "Identidade visual única e coordenada"
    }
  ];

  const stats = [
    { number: "200+", label: "Casais Atendidos" },
    { number: "5", label: "Anos de Experiência" },
    { number: "98%", label: "Satisfação dos Clientes" },
    { number: "50+", label: "Projetos por Ano" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-wedding-navy mb-6">
            O que Nossos Clientes Dizem
          </h1>
          <p className="text-xl font-inter text-wedding-navy/70 max-w-3xl mx-auto">
            A satisfação dos nossos clientes é nossa maior conquista. 
            Veja os depoimentos de casais que confiaram em nós para criar momentos únicos.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center shadow-soft">
              <CardContent className="p-6">
                <div className="text-3xl md:text-4xl font-playfair font-bold text-wedding-gold mb-2">
                  {stat.number}
                </div>
                <div className="text-sm font-inter text-wedding-navy/70">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="shadow-elegant hover:shadow-gold transition-all duration-300">
              <CardContent className="p-8">
                {/* Quote Icon */}
                <div className="w-12 h-12 bg-wedding-gold rounded-full flex items-center justify-center mb-6">
                  <Quote className="w-6 h-6 text-wedding-navy" />
                </div>

                {/* Rating */}
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-wedding-gold text-wedding-gold" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-wedding-navy/80 font-inter italic leading-relaxed mb-6">
                  "{testimonial.testimonial}"
                </p>

                {/* Highlight */}
                <Badge variant="secondary" className="mb-6">
                  <Heart className="w-3 h-3 mr-1" />
                  {testimonial.highlight}
                </Badge>

                {/* Client Info */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-wedding-cream rounded-full flex items-center justify-center text-2xl">
                    {testimonial.photo}
                  </div>
                  <div>
                    <h3 className="font-playfair font-semibold text-wedding-navy">
                      {testimonial.name}
                    </h3>
                    <div className="flex flex-col text-sm text-wedding-navy/60 font-inter">
                      <span>{testimonial.weddingDate}</span>
                      <span>{testimonial.service}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-romantic rounded-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl font-playfair font-bold text-wedding-navy mb-6">
            Seja Nosso Próximo Depoimento de Sucesso
          </h2>
          <p className="text-xl font-inter text-wedding-navy/70 mb-8 max-w-2xl mx-auto">
            Estamos ansiosos para conhecer sua história e criar designs únicos 
            que farão seu casamento ser inesquecível. Vamos conversar?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="elegant" size="lg" asChild>
              <Link to="/contato">Solicitar Orçamento</Link>
            </Button>
            <Button variant="romantic" size="lg" asChild>
              <Link to="/portfolio">Ver Nossos Trabalhos</Link>
            </Button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-playfair font-semibold text-wedding-navy mb-8">
            Por que Nossos Clientes nos Escolhem?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-wedding-navy" />
              </div>
              <h4 className="text-lg font-playfair font-semibold text-wedding-navy mb-3">
                Atendimento Personalizado
              </h4>
              <p className="text-wedding-navy/70 font-inter">
                Cada casal recebe atenção exclusiva e designs únicos que refletem sua personalidade.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-wedding-navy" />
              </div>
              <h4 className="text-lg font-playfair font-semibold text-wedding-navy mb-3">
                Qualidade Premium
              </h4>
              <p className="text-wedding-navy/70 font-inter">
                Utilizamos apenas materiais de alta qualidade e técnicas refinadas em todos os projetos.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Quote className="w-8 h-8 text-wedding-navy" />
              </div>
              <h4 className="text-lg font-playfair font-semibold text-wedding-navy mb-3">
                Suporte Completo
              </h4>
              <p className="text-wedding-navy/70 font-inter">
                Acompanhamos você desde a primeira ideia até a entrega final, sempre disponíveis.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Testimonials;