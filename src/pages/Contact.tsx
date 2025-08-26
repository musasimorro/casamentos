import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Instagram, MessageCircle } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    weddingDate: "",
    serviceType: "",
    budget: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui seria implementada a lógica de envio do formulário
    console.log("Formulário enviado:", formData);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "E-mail",
      value: "contato@isabelladesigns.com",
      action: "mailto:contato@isabelladesigns.com"
    },
    {
      icon: Phone,
      title: "Telefone",
      value: "(11) 99999-9999",
      action: "tel:+5511999999999"
    },
    {
      icon: MapPin,
      title: "Localização",
      value: "São Paulo, SP",
      action: null
    },
    {
      icon: Clock,
      title: "Horário de Atendimento",
      value: "Seg-Sex: 9h às 18h",
      action: null
    }
  ];

  const socialMedia = [
    {
      icon: Instagram,
      name: "Instagram",
      handle: "@isabelladesigns",
      url: "https://instagram.com/isabelladesigns"
    },
    {
      icon: MessageCircle,
      name: "WhatsApp",
      handle: "(11) 99999-9999",
      url: "https://wa.me/5511999999999"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-wedding-navy mb-6">
            Vamos Criar Algo Único Juntos
          </h1>
          <p className="text-xl font-inter text-wedding-navy/70 max-w-3xl mx-auto">
            Entre em contato conosco para discutir seu projeto. 
            Adoraríamos ouvir sobre seus sonhos e transformá-los em realidade.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-elegant">
            <CardContent className="p-8">
              <h2 className="text-2xl font-playfair font-bold text-wedding-navy mb-6">
                Solicitar Orçamento
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-wedding-navy font-inter">
                      Nome Completo *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="mt-2"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-wedding-navy font-inter">
                      E-mail *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="mt-2"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone" className="text-wedding-navy font-inter">
                      Telefone
                    </Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="mt-2"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="weddingDate" className="text-wedding-navy font-inter">
                      Data do Casamento
                    </Label>
                    <Input
                      id="weddingDate"
                      type="date"
                      value={formData.weddingDate}
                      onChange={(e) => setFormData({...formData, weddingDate: e.target.value})}
                      className="mt-2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="serviceType" className="text-wedding-navy font-inter">
                      Tipo de Serviço *
                    </Label>
                    <Select onValueChange={(value) => setFormData({...formData, serviceType: value})}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Selecione o serviço" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="convites-impressos">Convites Impressos</SelectItem>
                        <SelectItem value="convites-digitais">Convites Digitais</SelectItem>
                        <SelectItem value="papelaria-completa">Papelaria Completa</SelectItem>
                        <SelectItem value="identidade-visual">Identidade Visual</SelectItem>
                        <SelectItem value="redes-sociais">Artes para Redes Sociais</SelectItem>
                        <SelectItem value="outro">Outro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="budget" className="text-wedding-navy font-inter">
                      Orçamento Aproximado
                    </Label>
                    <Select onValueChange={(value) => setFormData({...formData, budget: value})}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Selecione a faixa" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ate-500">Até R$ 500</SelectItem>
                        <SelectItem value="500-1000">R$ 500 - R$ 1.000</SelectItem>
                        <SelectItem value="1000-2000">R$ 1.000 - R$ 2.000</SelectItem>
                        <SelectItem value="2000-5000">R$ 2.000 - R$ 5.000</SelectItem>
                        <SelectItem value="acima-5000">Acima de R$ 5.000</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="message" className="text-wedding-navy font-inter">
                    Conte-nos mais sobre seu projeto
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="mt-2 min-h-[120px]"
                    placeholder="Descreva seu estilo, inspirações e qualquer detalhe que considere importante..."
                  />
                </div>

                <Button type="submit" variant="elegant" size="lg" className="w-full">
                  Enviar Solicitação
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <Card className="shadow-soft">
              <CardContent className="p-8">
                <h2 className="text-2xl font-playfair font-bold text-wedding-navy mb-6">
                  Informações de Contato
                </h2>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-wedding-gold rounded-full flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-5 h-5 text-wedding-navy" />
                      </div>
                      <div>
                        <h3 className="font-playfair font-semibold text-wedding-navy mb-1">
                          {info.title}
                        </h3>
                        {info.action ? (
                          <a 
                            href={info.action}
                            className="text-wedding-navy/70 font-inter hover:text-wedding-gold transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-wedding-navy/70 font-inter">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="shadow-soft">
              <CardContent className="p-8">
                <h2 className="text-2xl font-playfair font-bold text-wedding-navy mb-6">
                  Redes Sociais
                </h2>
                
                <div className="space-y-4">
                  {socialMedia.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-wedding-cream rounded-lg hover:bg-wedding-beige transition-colors group"
                    >
                      <div className="w-10 h-10 bg-wedding-gold rounded-full flex items-center justify-center">
                        <social.icon className="w-5 h-5 text-wedding-navy" />
                      </div>
                      <div>
                        <h3 className="font-playfair font-semibold text-wedding-navy group-hover:text-wedding-gold transition-colors">
                          {social.name}
                        </h3>
                        <p className="text-wedding-navy/70 font-inter text-sm">
                          {social.handle}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Response Promise */}
            <Card className="shadow-soft bg-gradient-romantic">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-playfair font-bold text-wedding-navy mb-4">
                  Resposta Rápida Garantida
                </h3>
                <p className="text-wedding-navy/70 font-inter mb-4">
                  Respondemos todas as solicitações em até 24 horas úteis. 
                  Para urgências, entre em contato via WhatsApp.
                </p>
                <Button variant="elegant" size="sm" asChild>
                  <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                    WhatsApp Direto
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;