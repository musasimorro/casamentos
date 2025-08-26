import { Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-wedding-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-playfair font-semibold mb-4">
              Isabella Designs
            </h3>
            <p className="text-gray-300 font-inter leading-relaxed">
              Criando memórias únicas através de designs elegantes e personalizados 
              para o seu dia especial.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-playfair font-medium mb-4">Contato</h4>
            <div className="space-y-2 text-gray-300 font-inter">
              <p>contato@isabelladesigns.com</p>
              <p>(11) 99999-9999</p>
              <p>São Paulo, SP</p>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-playfair font-medium mb-4">Redes Sociais</h4>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-gray-300 hover:text-wedding-gold">
                <Instagram size={20} />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-300 hover:text-wedding-gold">
                <MessageCircle size={20} />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-300 hover:text-wedding-gold">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10s10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
                </svg>
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-wedding-navy-light mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 font-inter text-sm">
              © 2024 Isabella Designs. Todos os direitos reservados.
            </p>
            <p className="text-gray-300 font-inter text-sm mt-2 md:mt-0">
              Design com ❤️ para casais especiais
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;