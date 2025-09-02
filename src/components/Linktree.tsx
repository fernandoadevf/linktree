import React from 'react';
import { ChevronRight, Instagram, MessageCircle, Globe, Bot } from 'lucide-react';

interface LinkItem {
  id: string;
  title: string;
  url: string;
  icon: React.ReactNode;
  color: string;
}

const links: LinkItem[] = [
  {
    id: 'instagram',
    title: 'Instagram',
    url: 'https://instagram.com/fernandoarantes.ia',
    icon: <Instagram className="w-5 h-5" />,
    color: '#E4405F'
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    url: 'https://wa.me/5547991036084',
    icon: <MessageCircle className="w-5 h-5" />,
    color: '#25D366'
  },
  {
    id: 'website',
    title: 'Automatize seu Negócio',
    url: 'https://novaai-tecnologia.vercel.app',
    icon: <Globe className="w-5 h-5" />,
    color: '#007ACC'
  },
  {
    id: 'consultoria',
    title: 'Consultoria de IA',
    url: 'https://calendly.com/ainova-adm/consultoria-ia',
    icon: <Bot className="w-5 h-5" />,
    color: '#FF6B6B'
  }
];

const Linktree: React.FC = () => {
  const handleLinkClick = (url: string) => {
    window.open(url, '_blank');
  };

  const renderIcon = (icon: React.ReactNode, color: string) => {
    if (React.isValidElement(icon)) {
      return React.cloneElement(icon, {
        className: "w-5 h-5",
        style: { color }
      } as any);
    }
    return icon;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6 z-10">
        {/* Seção do perfil */}
        <div className="text-center space-y-4">
          <div className="relative">
            <img 
              src="/images/fernando.jpg" 
              alt="Fernando Arantes" 
              className="w-24 h-24 rounded-full mx-auto border-4 border-white/20 shadow-2xl object-cover object-center"
            />
          </div>
          <h1 className="text-2xl font-bold text-white">Fernando Arantes</h1>
          <p className="text-white/80 text-sm leading-relaxed">
            Criando conteúdo, apps e automações que fazem diferença.
          </p>
        </div>

        {/* Player do Spotify */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h3 className="text-white text-center mb-4 text-sm font-medium">
            🎵 Música que mais to escutando essa semana
          </h3>
          <iframe 
            src="https://open.spotify.com/embed/track/62MEz6nR7fEtrUVwGLLNxq?utm_source=generator&theme=0" 
            width="100%" 
            height="152" 
            frameBorder="0" 
            allowFullScreen 
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
            loading="lazy"
            className="rounded-xl shadow-lg"
          />
        </div>

        {/* Links */}
        <div className="space-y-3">
          {links.map((link) => (
            <button
              key={link.id}
              className="w-full h-16 bg-white/10 backdrop-blur-lg border border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all duration-300 group relative overflow-hidden rounded-2xl"
              onClick={() => handleLinkClick(link.url)}
            >
              <span className="flex items-center justify-between w-full px-6">
                <span className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: `${link.color}20` }}>
                    {renderIcon(link.icon, link.color)}
                  </div>
                  <span className="font-medium">{link.title}</span>
                </span>
                
                {/* Efeito de seta que desliza */}
                <div className="relative">
                  <ChevronRight className="w-5 h-5 transition-all duration-500 group-hover:translate-x-1 group-hover:scale-110" />
                </div>
              </span>
              
              {/* Efeito de brilho que desliza */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </button>
          ))}
        </div>

        {/* Footer */}
        <footer className="text-center pt-6">
          <p className="text-white/60 text-xs">
            Feito com ❤️ por{' '}
            <a href="#" className="text-white/80 hover:text-white transition-colors">
              fernandoarantes
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Linktree;
