import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import weddingStationery from "@/assets/wedding-stationery.jpg";
import digitalInvitation from "@/assets/digital-invitation.jpg";

const Portfolio = () => {
  const portfolioItems = [
    {
      id: 1,
      title: "Convite Elegante - Marina & Carlos",
      category: "Convites Impressos",
      description: "Convite clássico com detalhes em dourado e tipografia elegante",
      image: weddingStationery,
      tags: ["Elegante", "Dourado", "Clássico"]
    },
    {
      id: 2,
      title: "Convite Digital Interativo - Ana & João",
      category: "Convites Digitais",
      description: "Convite digital com animações e confirmação online",
      image: digitalInvitation,
      tags: ["Digital", "Interativo", "Moderno"]
    },
    {
      id: 3,
      title: "Identidade Visual Completa - Sofia & Gabriel",
      category: "Identidade Visual",
      description: "Monograma personalizado e aplicações completas",
      image: weddingStationery,
      tags: ["Identidade", "Monograma", "Completo"]
    },
    {
      id: 4,
      title: "Papelaria Romântica - Isabela & Rafael",
      category: "Papelaria Personalizada",
      description: "Menu, cartões e lembrancinhas com tema romântico",
      image: weddingStationery,
      tags: ["Romântico", "Personalizado", "Completo"]
    },
    {
      id: 5,
      title: "Posts para Instagram - Lívia & Pedro",
      category: "Redes Sociais",
      description: "Feed coordenado com stories e posts promocionais",
      image: digitalInvitation,
      tags: ["Instagram", "Stories", "Digital"]
    },
    {
      id: 6,
      title: "Save the Date Minimalista - Clara & Bruno",
      category: "Convites Impressos",
      description: "Design clean com tipografia sofisticada",
      image: weddingStationery,
      tags: ["Minimalista", "Clean", "Sofisticado"]
    }
  ];

  const categories = [
    "Todos",
    "Convites Impressos",
    "Convites Digitais", 
    "Identidade Visual",
    "Papelaria Personalizada",
    "Redes Sociais"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-wedding-navy mb-6">
            Nosso Portfólio
          </h1>
          <p className="text-xl font-inter text-wedding-navy/70 max-w-3xl mx-auto">
            Cada projeto é único, assim como o amor de cada casal. 
            Veja alguns dos trabalhos que criamos com carinho e dedicação.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Badge
              key={category}
              variant="outline"
              className="px-4 py-2 cursor-pointer hover:bg-wedding-gold hover:text-wedding-navy hover:border-wedding-gold transition-colors"
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <Card key={item.id} className="group overflow-hidden shadow-soft hover:shadow-elegant transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-wedding-navy/0 group-hover:bg-wedding-navy/20 transition-colors duration-300"></div>
              </div>
              
              <CardContent className="p-6">
                <div className="mb-3">
                  <Badge variant="secondary" className="text-xs">
                    {item.category}
                  </Badge>
                </div>
                
                <h3 className="text-xl font-playfair font-semibold text-wedding-navy mb-2">
                  {item.title}
                </h3>
                
                <p className="text-wedding-navy/70 font-inter mb-4">
                  {item.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 p-8 bg-gradient-romantic rounded-lg">
          <h2 className="text-3xl font-playfair font-semibold text-wedding-navy mb-4">
            Pronto para criar algo único?
          </h2>
          <p className="text-lg font-inter text-wedding-navy/70 mb-6">
            Vamos conversar sobre o seu projeto e transformar seus sonhos em realidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contato"
              className="inline-flex items-center justify-center h-11 px-8 bg-gradient-gold text-wedding-navy font-medium rounded-md hover:shadow-gold transition-all"
            >
              Solicitar Orçamento
            </a>
            <a
              href="https://wa.me/5511999999999"
              className="inline-flex items-center justify-center h-11 px-8 bg-wedding-cream text-wedding-navy border border-wedding-beige font-medium rounded-md hover:bg-wedding-beige transition-all"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;