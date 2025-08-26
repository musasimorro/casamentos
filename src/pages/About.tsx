import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Palette, Star, Users } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Paixão pelo Detalhe",
      description: "Cada elemento é pensado com carinho e atenção aos mínimos detalhes."
    },
    {
      icon: Palette,
      title: "Criatividade Única",
      description: "Designs exclusivos que refletem a personalidade de cada casal."
    },
    {
      icon: Star,
      title: "Qualidade Premium",
      description: "Utilizamos apenas materiais e técnicas de alta qualidade."
    },
    {
      icon: Users,
      title: "Relacionamento Próximo",
      description: "Construímos uma parceria de confiança com nossos clientes."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-wedding-navy mb-6">
            Sobre Isabella Designs
          </h1>
          <p className="text-xl font-inter text-wedding-navy/70 max-w-3xl mx-auto">
            Uma paixão por criar memórias únicas através do design elegante e personalizado
          </p>
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Text Content */}
          <div>
            <h2 className="text-3xl font-playfair font-semibold text-wedding-navy mb-6">
              Olá, eu sou Isabella!
            </h2>
            
            <div className="space-y-4 font-inter text-wedding-navy/80 leading-relaxed">
              <p>
                Há mais de 5 anos, dedico-me a transformar sonhos em realidade através do design 
                gráfico especializado em casamentos. Minha jornada começou com a paixão por criar 
                peças únicas que contam a história de amor de cada casal.
              </p>
              
              <p>
                Formada em Design Gráfico pela Universidade Mackenzie, especializei-me em papelaria 
                de luxo e identidade visual para eventos. Cada projeto é uma nova aventura, onde 
                busco capturar a essência do casal e traduzi-la em designs elegantes e atemporais.
              </p>
              
              <p>
                Acredito que os detalhes fazem toda a diferença. Por isso, trabalho de forma 
                personalizada, desde a primeira conversa até a entrega final, garantindo que 
                cada elemento reflita perfeitamente o estilo e a personalidade dos noivos.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-playfair font-medium text-wedding-navy mb-4">
                Especializações:
              </h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Convites de Casamento</Badge>
                <Badge variant="secondary">Identidade Visual</Badge>
                <Badge variant="secondary">Papelaria de Luxo</Badge>
                <Badge variant="secondary">Design Digital</Badge>
                <Badge variant="secondary">Branding para Eventos</Badge>
              </div>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="bg-gradient-romantic rounded-lg p-8 shadow-elegant">
              <div className="bg-white rounded-lg p-6 text-center">
                <div className="w-32 h-32 bg-wedding-beige rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl">👩‍🎨</span>
                </div>
                <h3 className="text-xl font-playfair font-semibold text-wedding-navy mb-2">
                  Isabella Santos
                </h3>
                <p className="text-wedding-navy/70 font-inter">
                  Designer Gráfica Especializada em Casamentos
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-playfair font-semibold text-wedding-navy text-center mb-12">
            Nossos Valores
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 shadow-soft hover:shadow-elegant transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-wedding-navy" />
                  </div>
                  <h3 className="text-lg font-playfair font-semibold text-wedding-navy mb-3">
                    {value.title}
                  </h3>
                  <p className="text-wedding-navy/70 font-inter text-sm">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div className="bg-gradient-romantic rounded-lg p-8 md:p-12">
          <h2 className="text-3xl font-playfair font-semibold text-wedding-navy text-center mb-12">
            Como Trabalhamos
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-playfair font-bold text-wedding-navy">1</span>
              </div>
              <h3 className="text-xl font-playfair font-semibold text-wedding-navy mb-3">
                Conversa Inicial
              </h3>
              <p className="text-wedding-navy/70 font-inter">
                Conhecemos vocês, seus sonhos e estilo para criar o briefing perfeito.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-playfair font-bold text-wedding-navy">2</span>
              </div>
              <h3 className="text-xl font-playfair font-semibold text-wedding-navy mb-3">
                Criação e Desenvolvimento
              </h3>
              <p className="text-wedding-navy/70 font-inter">
                Desenvolvemos conceitos únicos e apresentamos propostas alinhadas com sua visão.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-playfair font-bold text-wedding-navy">3</span>
              </div>
              <h3 className="text-xl font-playfair font-semibold text-wedding-navy mb-3">
                Finalização e Entrega
              </h3>
              <p className="text-wedding-navy/70 font-inter">
                Refinamos os detalhes e entregamos materiais prontos para impressão ou uso digital.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;