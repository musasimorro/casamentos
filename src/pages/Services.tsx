import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Check, Heart, Palette, Users, Smartphone, PrinterIcon, Image } from "lucide-react";

const Services = () => {
  const packages = [
    {
      name: "Convites Elegantes",
      icon: PrinterIcon,
      description: "Perfeito para casais que desejam convites únicos e impressos",
      price: "A partir de R$ 8,00",
      priceDetail: "por unidade",
      features: [
        "Design personalizado exclusivo",
        "Escolha de papel premium",
        "Até 3 revisões incluídas",
        "Arquivo para impressão em alta resolução",
        "Envelope personalizado (opcional)",
        "Assessoria na escolha da gráfica"
      ],
      color: "bg-wedding-cream",
      popular: false
    },
    {
      name: "Papelaria Completa",
      icon: Heart,
      description: "Solução completa para seu casamento dos sonhos",
      price: "A partir de R$ 1.200,00",
      priceDetail: "pacote completo",
      features: [
        "Convites de casamento",
        "Save the date",
        "Menu personalizado",
        "Cartões de agradecimento",
        "Tags para lembrancinhas",
        "Placa de bem-vindos",
        "Identidade visual coordenada",
        "Suporte completo até o casamento"
      ],
      color: "bg-gradient-gold",
      popular: true
    },
    {
      name: "Digital Premium",
      icon: Smartphone,
      description: "Convites digitais modernos e interativos",
      price: "A partir de R$ 300,00",
      priceDetail: "pacote digital",
      features: [
        "Convite digital animado",
        "Site do casamento (página única)",
        "Confirmação de presença online",
        "Posts para redes sociais",
        "Stories personalizados",
        "QR Code para acesso",
        "Suporte técnico incluso"
      ],
      color: "bg-wedding-beige",
      popular: false
    }
  ];

  const additionalServices = [
    {
      icon: Palette,
      title: "Identidade Visual Exclusiva",
      description: "Monograma ou logo dos noivos para usar em todos os materiais",
      price: "A partir de R$ 500,00"
    },
    {
      icon: Image,
      title: "Artes para Redes Sociais",
      description: "Posts, stories e filtros personalizados para Instagram",
      price: "A partir de R$ 200,00"
    },
    {
      icon: Users,
      title: "Consultoria de Design",
      description: "Orientação completa sobre papelaria e identidade visual",
      price: "R$ 150,00/hora"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-wedding-navy mb-6">
            Nossos Serviços
          </h1>
          <p className="text-xl font-inter text-wedding-navy/70 max-w-3xl mx-auto">
            Escolha o pacote ideal para tornar seu casamento único e inesquecível. 
            Todos os serviços incluem atendimento personalizado e qualidade premium.
          </p>
        </div>

        {/* Main Packages */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {packages.map((pkg, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden shadow-elegant hover:scale-105 transition-all duration-300 ${
                pkg.popular ? 'ring-2 ring-wedding-gold' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-wedding-gold text-wedding-navy">
                    Mais Popular
                  </Badge>
                </div>
              )}
              
              <CardContent className="p-8">
                <div className={`w-16 h-16 ${pkg.color} rounded-full flex items-center justify-center mb-6`}>
                  <pkg.icon className="w-8 h-8 text-wedding-navy" />
                </div>
                
                <h3 className="text-2xl font-playfair font-bold text-wedding-navy mb-3">
                  {pkg.name}
                </h3>
                
                <p className="text-wedding-navy/70 font-inter mb-6">
                  {pkg.description}
                </p>
                
                <div className="mb-8">
                  <div className="text-3xl font-playfair font-bold text-wedding-navy">
                    {pkg.price}
                  </div>
                  <div className="text-sm text-wedding-navy/60 font-inter">
                    {pkg.priceDetail}
                  </div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3 text-sm font-inter">
                      <Check className="w-5 h-5 text-wedding-gold flex-shrink-0 mt-0.5" />
                      <span className="text-wedding-navy/80">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant={pkg.popular ? "elegant" : "outline"} 
                  className="w-full" 
                  asChild
                >
                  <Link to="/contato">Solicitar Orçamento</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Services */}
        <div className="mb-20">
          <h2 className="text-3xl font-playfair font-bold text-wedding-navy text-center mb-12">
            Serviços Adicionais
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <Card key={index} className="shadow-soft hover:shadow-elegant transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <service.icon className="w-6 h-6 text-wedding-navy" />
                  </div>
                  <h3 className="text-lg font-playfair font-semibold text-wedding-navy mb-3">
                    {service.title}
                  </h3>
                  <p className="text-wedding-navy/70 font-inter text-sm mb-4">
                    {service.description}
                  </p>
                  <Badge variant="outline" className="mb-4">
                    {service.price}
                  </Badge>
                  <Button variant="ghost" size="sm" className="w-full" asChild>
                    <Link to="/contato">Consultar</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div className="bg-gradient-romantic rounded-lg p-8 md:p-12 mb-20">
          <h2 className="text-3xl font-playfair font-bold text-wedding-navy text-center mb-12">
            Como Funciona Nosso Processo
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-playfair font-bold text-wedding-navy">1</span>
              </div>
              <h3 className="text-lg font-playfair font-semibold text-wedding-navy mb-3">
                Briefing Inicial
              </h3>
              <p className="text-wedding-navy/70 font-inter text-sm">
                Conversa para entender seu estilo, preferências e necessidades específicas.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-playfair font-bold text-wedding-navy">2</span>
              </div>
              <h3 className="text-lg font-playfair font-semibold text-wedding-navy mb-3">
                Desenvolvimento
              </h3>
              <p className="text-wedding-navy/70 font-inter text-sm">
                Criação dos primeiros conceitos e apresentação das propostas iniciais.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-playfair font-bold text-wedding-navy">3</span>
              </div>
              <h3 className="text-lg font-playfair font-semibold text-wedding-navy mb-3">
                Revisões
              </h3>
              <p className="text-wedding-navy/70 font-inter text-sm">
                Ajustes e refinamentos até chegarmos ao resultado perfeito.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-playfair font-bold text-wedding-navy">4</span>
              </div>
              <h3 className="text-lg font-playfair font-semibold text-wedding-navy mb-3">
                Entrega Final
              </h3>
              <p className="text-wedding-navy/70 font-inter text-sm">
                Finalização e entrega de todos os arquivos ou materiais impressos.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-playfair font-bold text-wedding-navy text-center mb-12">
            Perguntas Frequentes
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <Card className="shadow-soft">
              <CardContent className="p-6">
                <h3 className="text-lg font-playfair font-semibold text-wedding-navy mb-3">
                  Qual o prazo de entrega dos projetos?
                </h3>
                <p className="text-wedding-navy/70 font-inter">
                  O prazo varia conforme a complexidade do projeto. Convites simples: 7-10 dias úteis. 
                  Papelaria completa: 15-20 dias úteis. Projetos digitais: 5-7 dias úteis.
                </p>
              </CardContent>
            </Card>
            
            <Card className="shadow-soft">
              <CardContent className="p-6">
                <h3 className="text-lg font-playfair font-semibold text-wedding-navy mb-3">
                  Vocês fazem a impressão dos materiais?
                </h3>
                <p className="text-wedding-navy/70 font-inter">
                  Fornecemos os arquivos prontos para impressão e indicamos gráficas parceiras. 
                  Também podemos coordenar todo o processo de impressão, se desejado.
                </p>
              </CardContent>
            </Card>
            
            <Card className="shadow-soft">
              <CardContent className="p-6">
                <h3 className="text-lg font-playfair font-semibold text-wedding-navy mb-3">
                  Quantas revisões estão incluídas?
                </h3>
                <p className="text-wedding-navy/70 font-inter">
                  Todos os nossos pacotes incluem até 3 rodadas de revisão. 
                  Revisões adicionais podem ser solicitadas com custo adicional.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center p-8 bg-wedding-navy rounded-lg text-white">
          <h2 className="text-3xl font-playfair font-bold mb-4">
            Pronto para Começar?
          </h2>
          <p className="text-xl font-inter text-gray-300 mb-6">
            Entre em contato conosco e vamos criar algo único para o seu casamento
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="elegant" size="lg" asChild>
              <Link to="/contato">Solicitar Orçamento Gratuito</Link>
            </Button>
            <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-wedding-navy" asChild>
              <Link to="/portfolio">Ver Nossos Trabalhos</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Services;