import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, ChevronDown, MapPin, Phone, Instagram, ArrowRight, Search, Shield, Target, Globe, Navigation, Shirt } from 'lucide-react';
import Header from './components/Header';

// Dados das Unidades — MVP: Uberlândia
const UNITS_DATA = [
  { id: 1, name: "Academia USGO Jiu-Jitsu Uberlândia", city: "Uberlândia", state: "MG", address: "Av. Dr. Misael Rodrigues de Castro, 2865 - Santa Mônica, Uberlândia - MG, 38408-184", phone: "(34) 99186-1253", mapQuery: "Academia USGO Jiu-Jitsu Uberlândia", featured: true, lat: -18.9299917, lng: -48.2259204 },
  { id: 2, name: "Eliezer Fight Team", city: "Uberlândia", state: "MG", address: "Av. Dr. Rofles Cecílio - Marta Helena, Uberlândia - MG, 38402-037", phone: "(34) 99183-8775", mapQuery: "Eliezer Fight Team Uberlândia", featured: false, lat: -18.8790348, lng: -48.2704181 },
];

// ===== CUSTOM HOOKS =====

// Hook para detectar quando elemento entra na viewport
function useInView(options = {}) {
  const [isInView, setIsInView] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated) {
        setIsInView(true);
        setHasAnimated(true);
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated, options]);

  return [ref, isInView];
}

// Hook de debounce para otimizar a busca
function useDebounce(value, delay = 150) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

// ===== COMPONENTS =====

// Componente de imagem com skeleton loader
function ImageWithLoader({ src, alt, className, onError, ...props }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-full h-full">
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 skeleton" />
      )}
      <img
        src={src}
        alt={alt}
        className={`${className} ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
        onLoad={() => setIsLoaded(true)}
        onError={(e) => {
          setHasError(true);
          setIsLoaded(true);
          if (onError) onError(e);
        }}
        {...props}
      />
    </div>
  );
}

// Componente de Lightbox para galeria
function Lightbox({ image, alt, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose}>
        <X size={24} />
      </button>
      <img src={image} alt={alt} className="lightbox-image" />
    </div>
  );
}

// Componente animado na scroll
function AnimatedSection({ children, className = '', animation = 'animate-fade-in-up', delay = '' }) {
  const [ref, isInView] = useInView();
  
  return (
    <div 
      ref={ref} 
      className={`${className} ${isInView ? `${animation} ${delay}` : 'opacity-0'}`}
      style={{ opacity: isInView ? undefined : 0 }}
    >
      {children}
    </div>
  );
}

// Componente FAQ com animação suave
function FaqItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="overflow-hidden border border-white/10 bg-zinc-950/50">
      <button 
        onClick={onToggle} 
        aria-expanded={isOpen}
        className="flex justify-between items-center p-6 w-full text-left transition-colors hover:bg-zinc-800"
      >
        <span className="text-lg font-bold text-zinc-200">{question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDown className={isOpen ? 'text-red-600' : 'text-zinc-500'} />
        </span>
      </button>
      <div 
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="p-6 pt-0 leading-relaxed border-t text-zinc-400 border-white/5">
            {answer}
          </div>
        </div>
      </div>
    </div>
  );
}



export default function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const location = useLocation();

  
  // IMAGENS DA PASTA PUBLIC
  const images = {
    logo: "/logo-branca.webp",
    heroBg: "/MG_4085.webp",
    legacyCard: "/arthur-card.webp"
  };

  const [selectedUnit, setSelectedUnit] = useState(UNITS_DATA[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const unitsListRef = useRef(null);

  useEffect(() => {
    document.title = 'USGO Jiu-Jitsu | Academia de Brazilian Jiu-Jitsu';
  }, []);

  useEffect(() => {
    const targetId = location.state?.scrollTo || location.hash?.replace('#', '');
    if (targetId) {
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [location.state, location.hash]);

  // Calculate distance between two points (Haversine formula)
  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Geolocation - find nearest unit
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          
          // Find nearest unit
          let nearestUnit = UNITS_DATA[0];
          let minDistance = Infinity;
          
          UNITS_DATA.forEach(unit => {
            const distance = calculateDistance(latitude, longitude, unit.lat, unit.lng);
            if (distance < minDistance) {
              minDistance = distance;
              nearestUnit = unit;
            }
          });
          
          setSelectedUnit(nearestUnit);
          
          // Scroll the units list to show the nearest unit card
          setTimeout(() => {
            // For desktop: scroll the container vertically
            if (unitsListRef.current) {
              const container = unitsListRef.current;
              const unitCard = container.querySelector(`#unit-card-${nearestUnit.id}`);
              if (unitCard) {
                const containerRect = container.getBoundingClientRect();
                const cardRect = unitCard.getBoundingClientRect();
                const scrollOffset = cardRect.top - containerRect.top + container.scrollTop;
                const centerOffset = (containerRect.height / 2) - (cardRect.height / 2);
                container.scrollTo({ top: scrollOffset - centerOffset, behavior: 'smooth' });
              }
            }
            
            // For mobile: scroll horizontally ONLY within the cards container (not the page)
            const mobileContainer = document.querySelector('.units-mobile-scroll');
            const mobileCard = document.getElementById(`unit-card-${nearestUnit.id}`);
            if (mobileContainer && mobileCard) {
              const containerRect = mobileContainer.getBoundingClientRect();
              const cardRect = mobileCard.getBoundingClientRect();
              const scrollOffset = cardRect.left - containerRect.left + mobileContainer.scrollLeft;
              const centerOffset = (containerRect.width / 2) - (cardRect.width / 2);
              mobileContainer.scrollTo({ left: scrollOffset - centerOffset, behavior: 'smooth' });
            }
          }, 800);
        },
        () => {
          // User denied or error - keep default selection
          console.log('Geolocation não disponível ou negada');
        },
        { timeout: 5000, enableHighAccuracy: false }
      );
    }
  }, []);

  // Scroll handler for back to top
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqData = [
    { question: "Qual a idade mínima para começar?", answer: "Nossa metodologia Kids aceita crianças a partir de 4 anos de idade, com foco em disciplina e coordenação motora." },
    { question: "Preciso ter experiência prévia?", answer: "Não. Temos turmas específicas para iniciantes onde ensinamos os fundamentos básicos com total segurança." },
    { question: "Quais são os horários de treino?", answer: "Oferecemos horários flexíveis de manhã, tarde e noite. Consulte a unidade mais próxima em 'Escolas' para a grade detalhada." },
    { question: "É obrigatório usar o kimono da equipe?", answer: "Sim. Para manter a padronização, disciplina e segurança, o uso do uniforme oficial USGO é obrigatório em todas as aulas." },
  ];

  const galleryImages = [
    { src: "/MG_4312.webp", alt: "Competição", className: "col-span-2 row-span-2" },
    { src: "/kids.jpeg", alt: "Kids", className: "col-span-1 row-span-1" },
    { src: "/dojo.jpeg", alt: "Dojo", className: "col-span-1 row-span-2" },
    { src: "/MG_4085.webp", alt: "Detalhe", className: "col-span-1 row-span-1" },
  ];

  // Debounce search term for better performance
  const debouncedSearchTerm = useDebounce(searchTerm, 150);
  
  const filteredUnits = useMemo(() => {
    if (!debouncedSearchTerm) return UNITS_DATA;
    const search = debouncedSearchTerm.toLowerCase();
    return UNITS_DATA.filter(unit => 
      unit.name.toLowerCase().includes(search) ||
      unit.city.toLowerCase().includes(search) ||
      unit.address.toLowerCase().includes(search)
    );
  }, [debouncedSearchTerm]);

  return (
    <div className="min-h-screen font-sans text-white bg-zinc-950 selection:bg-red-600 selection:text-white">
      
      {/* Lightbox */}
      {lightboxImage && (
        <Lightbox 
          image={lightboxImage.src} 
          alt={lightboxImage.alt} 
          onClose={() => setLightboxImage(null)} 
        />
      )}

      {/* Unified Header Component */}
      <Header 
        scrollToSection={scrollToSection}
        showBackToTop={showBackToTop}
        onScrollToTop={scrollToTop}
      />

      {/* Hero Section */}
      <section id="inicio" className="flex overflow-hidden relative justify-center items-center h-screen">
        <div className="absolute inset-0 z-0">
          <ImageWithLoader 
            src={images.heroBg} 
            alt="USGO Hero Background" 
            className="object-cover object-center w-full h-full"
          />
          <div className="absolute inset-0 bg-zinc-950/80"></div>
          <div className="absolute inset-0 bg-gradient-to-r to-transparent from-zinc-950 via-zinc-950/50"></div>
        </div>

        <div className="container relative z-10 px-6 pt-20 mx-auto">
          <div className="max-w-5xl">
            <div className="inline-flex gap-3 items-center mb-6 animate-fade-in">
               <div className="h-[2px] w-12 bg-red-600"></div>
               <span className="text-red-500 font-bold uppercase tracking-[0.3em] text-sm">Brazilian Jiu-Jitsu</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8 text-white animate-fade-in-up">
              Mais que um time,<br/>
              uma <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">Família.</span>
            </h1>
            <p className="py-2 pl-6 mb-12 max-w-2xl text-lg font-light border-l-4 delay-200 md:text-2xl text-zinc-300 border-white/20 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              Liderada por Arthur Claudino. Excelência técnica, valores inegociáveis e um ambiente forjado para o seu crescimento.
            </p>
            <div className="flex flex-col gap-5 delay-300 sm:flex-row animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <button onClick={() => scrollToSection('escolas')} className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 text-sm font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(220,38,38,0.3)] hover:shadow-[0_15px_40px_rgba(220,38,38,0.4)] hover:-translate-y-1">
                <MapPin size={18} />
                Encontrar Escola
              </button>
              <button onClick={() => scrollToSection('sobre')} className="px-10 py-5 text-sm font-bold tracking-widest text-white uppercase border transition-all border-white/20 hover:bg-white hover:text-black hover:-translate-y-1">
                Conhecer a História
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator - hidden on mobile */}
        <div className="hidden scroll-indicator sm:flex" onClick={() => scrollToSection('sobre')}>
          <span>Scroll</span>
          <div className="scroll-indicator-arrow"></div>
        </div>
      </section>

      {/* Legacy Section */}
      <section id="sobre" className="relative py-24 bg-zinc-900">
        <div className="container px-6 mx-auto">
          <div className="grid gap-12 items-center lg:grid-cols-12">
            <AnimatedSection className="relative lg:col-span-5" animation="animate-slide-in-left">
              <div className="relative z-10 aspect-[3/4] rounded-sm overflow-hidden bg-zinc-800 transition-all duration-700 shadow-2xl image-hover-zoom">
                 <ImageWithLoader 
                    src={images.legacyCard} 
                    className="object-cover w-full h-full" 
                    alt="Arthur Claudino - Fundador USGO" 
                    loading="lazy"
                 />
                 <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t to-transparent from-black/90">
                    <h3 className="text-2xl italic font-black uppercase">Arthur Claudino</h3>
                    <p className="text-xs font-bold tracking-widest text-red-500 uppercase">Fundador & Head Coach</p>
                 </div>
              </div>
              <div className="hidden absolute -top-10 -left-10 z-0 w-full h-full border-2 border-red-600/20 lg:block"></div>
            </AnimatedSection>

            <AnimatedSection className="lg:col-span-7" animation="animate-slide-in-right">
              <h2 className="mb-4 text-sm font-bold tracking-widest text-red-600 uppercase">Sobre Nós</h2>
              <h3 className="mb-8 text-4xl font-black tracking-tighter leading-none text-white uppercase md:text-5xl">
                "Coragem e<br/> Paz Interior"
              </h3>
              <div className="space-y-6 text-lg leading-relaxed text-zinc-400">
                <p><span className="font-bold text-white">A USGO nasceu de um propósito claro:</span> utilizar o Jiu-Jitsu não apenas como defesa pessoal, mas como uma ferramenta poderosa de transformação humana.</p>
                <p>"Alguns chegam em nossas escolas em busca de desenvolver confiança, aptidão física e inteligência. Outros procuram gerar um senso de coragem e paz interior. Na USGO, entregamos tudo isso através de um método testado e aprovado."</p>
              </div>
              <div className="grid grid-cols-1 gap-6 mt-8 md:grid-cols-3">
                 <div className="p-6 border transition-colors bg-zinc-950 border-zinc-800 hover:border-red-600/50 group">
                    <Target className="mb-3 text-red-600 transition-transform group-hover:scale-110" />
                    <h4 className="mb-2 text-sm font-bold uppercase">Metodologia</h4>
                    <p className="text-xs text-zinc-500">Ensino progressivo e seguro.</p>
                 </div>
                 <div className="p-6 border transition-colors bg-zinc-950 border-zinc-800 hover:border-red-600/50 group">
                    <Shield className="mb-3 text-red-600 transition-transform group-hover:scale-110" />
                    <h4 className="mb-2 text-sm font-bold uppercase">Ambiente</h4>
                    <p className="text-xs text-zinc-500">Respeito e disciplina acima de tudo.</p>
                 </div>
                 <div className="p-6 border transition-colors bg-zinc-950 border-zinc-800 hover:border-red-600/50 group">
                    <Globe className="mb-3 text-red-600 transition-transform group-hover:scale-110" />
                    <h4 className="mb-2 text-sm font-bold uppercase">Comunidade</h4>
                    <p className="text-xs text-zinc-500">Uma rede global de suporte.</p>
                 </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Filiações Section */}
      <section id="filiacoes" className="py-20 bg-zinc-950">
        <div className="container px-6 mx-auto">
          <AnimatedSection className="mb-12 text-center">
            <h2 className="text-4xl italic font-black tracking-tighter text-white uppercase md:text-5xl">
              Filiações
            </h2>
          </AnimatedSection>
          
          {/* Logos das Federações */}
          <AnimatedSection className="flex flex-wrap gap-8 justify-center items-center mb-8 md:gap-12" animation="animate-fade-in" delay="delay-200">
            <img src="/filiacoes/sport-jj-logo.webp" alt="Sport Jiu-Jitsu" loading="lazy" className="object-contain h-14 opacity-80 transition-all md:h-20 hover:opacity-100 hover:scale-110" />
            <img src="/filiacoes/UAE.webp" alt="UAE JJF" loading="lazy" className="object-contain h-14 opacity-80 transition-all md:h-20 hover:opacity-100 hover:scale-110" />
            <img src="/filiacoes/Sjjsaf.webp" alt="SJJSAF" loading="lazy" className="object-contain h-14 opacity-80 transition-all md:h-20 hover:opacity-100 hover:scale-110" />
            <div className="p-2 bg-white rounded-lg transition-transform hover:scale-110">
              <img src="/filiacoes/fsmjj.webp" alt="FSMJJ" loading="lazy" className="object-contain h-10 md:h-16" />
            </div>
          </AnimatedSection>
          
          {/* Segunda linha de logos */}
          <AnimatedSection className="flex flex-wrap gap-8 justify-center items-center md:gap-12" animation="animate-fade-in" delay="delay-300">
            <img src="/filiacoes/IBJJF.webp" alt="IBJJF" loading="lazy" className="object-contain h-14 opacity-80 transition-all md:h-20 hover:opacity-100 hover:scale-110" />
            <img src="/filiacoes/cbjj.webp" alt="CBJJ" loading="lazy" className="object-contain h-14 opacity-80 transition-all md:h-20 hover:opacity-100 hover:scale-110" />
          </AnimatedSection>
        </div>
      </section>

      {/* Uniformes CTA Section */}
      <section className="overflow-hidden relative py-20 bg-zinc-900">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br via-transparent from-red-900/20 to-zinc-950"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-600/10 via-transparent to-transparent"></div>
        
        <div className="container relative z-10 px-6 mx-auto">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            {/* Text Content */}
            <AnimatedSection className="text-center lg:text-left" animation="animate-fade-in-up">
              <div className="inline-flex gap-3 items-center mb-4">
                <Shirt className="text-red-600" size={24} />
                <span className="text-xs font-bold tracking-widest text-red-600 uppercase">Identidade Visual</span>
              </div>
              <h2 className="mb-6 text-4xl font-black tracking-tighter text-white uppercase md:text-5xl">
                Padrão de<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">Excelência</span>
              </h2>
              <p className="mb-8 max-w-xl text-lg text-zinc-400 lg:max-w-none">
                Conheça o manual completo de uniformização da USGO. Rashguard Ranked, Camisetas Casuais, Linha Técnica e muito mais.
              </p>
              <Link 
                to="/uniformes" 
                className="inline-flex gap-3 items-center px-8 py-4 text-sm font-bold tracking-wider text-white uppercase bg-red-600 transition-all duration-300 hover:bg-red-700 hover:-translate-y-1 shadow-[0_10px_30px_rgba(220,38,38,0.3)] hover:shadow-[0_15px_40px_rgba(220,38,38,0.4)]"
              >
                <Shirt size={18} />
                Ver Manual de Uniformes
                <ArrowRight size={18} />
              </Link>
            </AnimatedSection>

            {/* Image Grid Preview */}
            <AnimatedSection className="relative" animation="animate-slide-in-right">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="overflow-hidden relative rounded-lg aspect-square bg-zinc-800 group">
                    <img 
                      src="/uniformes/rashguard-adulto.webp" 
                      alt="Rashguard Ranked Pro USGO" 
                      loading="lazy"
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="flex absolute inset-0 items-end p-4 bg-gradient-to-t to-transparent from-black/70">
                      <span className="text-xs font-bold tracking-wider text-white uppercase">Ranked Pro</span>
                    </div>
                  </div>
                  <div className="relative overflow-hidden rounded-lg aspect-[4/3] bg-zinc-800 group">
                    <img 
                      src="/uniformes/casual.webp" 
                      alt="Camiseta Casual USGO" 
                      loading="lazy"
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="flex absolute inset-0 items-end p-4 bg-gradient-to-t to-transparent from-black/70">
                      <span className="text-xs font-bold tracking-wider text-white uppercase">Casual</span>
                    </div>
                  </div>
                </div>
                <div className="pt-8 space-y-4">
                  <div className="relative overflow-hidden rounded-lg aspect-[4/3] bg-zinc-800 group">
                    <img 
                      src="/uniformes/rashguard-minimalista.webp" 
                      alt="Rashguard USGO Minimalista" 
                      loading="lazy"
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="flex absolute inset-0 items-end p-4 bg-gradient-to-t to-transparent from-black/70">
                      <span className="text-xs font-bold tracking-wider text-white uppercase">Minimalista</span>
                    </div>
                  </div>
                  <div className="overflow-hidden relative rounded-lg aspect-square bg-zinc-800 group">
                    <img 
                      src="/uniformes/tecnico-novo.webp" 
                      alt="Uniforme Técnico Oficial USGO" 
                      loading="lazy"
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="flex absolute inset-0 items-end p-4 bg-gradient-to-t to-transparent from-black/70">
                      <span className="text-xs font-bold tracking-wider text-white uppercase">Técnico</span>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Units Section */}
      <section id="escolas" className="relative py-16 bg-white md:py-24 text-zinc-950">
        <div className="container px-4 mx-auto md:px-6">
          <AnimatedSection className="mb-8 md:mb-12">
            <div className="text-center md:text-left">
              <h2 className="mb-2 text-sm font-bold tracking-widest text-red-600 uppercase">Nossas Unidades</h2>
              <h3 className="text-3xl font-black tracking-tighter uppercase md:text-5xl">Encontre sua Escola</h3>
            </div>
            <div className="mt-6 md:mt-4">
               <div className="relative w-full md:w-80 md:ml-auto">
                 <input 
                   type="text" 
                   placeholder="Buscar cidade..." 
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                   className="p-4 pr-12 w-full text-sm font-bold uppercase rounded-lg border-none transition-shadow outline-none bg-zinc-100 placeholder:text-zinc-400 focus:ring-2 focus:ring-red-600" 
                 />
                 <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
               </div>
            </div>
          </AnimatedSection>

          {/* Mobile: Horizontal scroll cards + Map below */}
          <div className="space-y-6 lg:hidden">
            {/* Horizontal scrolling cards */}
            <div className="flex overflow-x-auto gap-4 px-4 pb-4 -mx-4 units-mobile-scroll snap-x snap-mandatory scrollbar-hide">
              {filteredUnits.length > 0 ? (
                filteredUnits.map((unit) => (
                  <div 
                    key={unit.id}
                    id={`unit-card-${unit.id}`}
                    onClick={() => setSelectedUnit(unit)}
                    className={`flex-shrink-0 w-[280px] p-5 rounded-xl border-2 transition-all cursor-pointer snap-start ${
                      selectedUnit.id === unit.id 
                        ? 'bg-zinc-900 text-white border-red-600 shadow-xl' 
                        : 'bg-zinc-50 border-zinc-200'
                    }`}
                  >
                    {unit.featured && (
                      <span className="inline-block text-[10px] bg-red-600 text-white px-2 py-1 font-bold uppercase rounded mb-2">Matriz</span>
                    )}
                    <h4 className="text-lg font-black leading-tight uppercase">{unit.name}</h4>
                    <div className="flex gap-2 items-center mt-2 text-xs font-semibold uppercase opacity-70">
                       <MapPin size={12} /> {unit.city} - {unit.state}
                    </div>
                    <p className={`text-sm mt-3 ${selectedUnit.id === unit.id ? 'text-zinc-400' : 'text-zinc-500'}`}>{unit.address}</p>
                    <div className={`mt-4 text-xs font-bold uppercase ${
                      selectedUnit.id === unit.id ? 'text-red-400' : 'text-red-600'
                    }`}>
                       {selectedUnit.id === unit.id ? '✓ Selecionado' : 'Selecionar →'}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 w-full text-center rounded-xl bg-zinc-100">
                  <p className="text-sm font-bold uppercase text-zinc-500">Nenhuma unidade encontrada.</p>
                </div>
              )}
            </div>
            
            {/* Mobile Map */}
            <div className="relative rounded-xl overflow-hidden shadow-lg border border-zinc-200 h-[300px]">
              <iframe 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                scrolling="no" 
                title={selectedUnit.name}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(selectedUnit.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full"
              ></iframe>
            </div>
            
            {/* Mobile action card */}
            <div className="p-5 text-white rounded-xl bg-zinc-900" key={selectedUnit.id}>
              <div className="flex gap-3 items-start mb-4">
                <div className="flex flex-shrink-0 justify-center items-center w-10 h-10 bg-red-600 rounded-lg">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-black uppercase">{selectedUnit.name}</h4>
                  <p className="text-sm text-zinc-400">{selectedUnit.address}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedUnit.mapQuery)}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex gap-2 justify-center items-center px-4 py-3 text-xs font-bold text-white uppercase bg-red-600 rounded-lg transition-colors hover:bg-red-700"
                >
                   <Navigation size={16} /> Rota
                </a>
                <a 
                  href={`tel:${selectedUnit.phone}`}
                  className="flex gap-2 justify-center items-center px-4 py-3 text-xs font-bold uppercase bg-white rounded-lg transition-colors text-zinc-900 hover:bg-zinc-100"
                >
                   <Phone size={16} /> Ligar
                </a>
              </div>
            </div>
          </div>

          {/* Desktop: Grid layout */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-8 h-[600px]">
             <div ref={unitsListRef} className="overflow-y-auto pr-2 space-y-4 lg:col-span-1 custom-scrollbar">
                {filteredUnits.length > 0 ? (
                  filteredUnits.map((unit, index) => (
                    <div 
                      key={unit.id}
                      id={`unit-card-${unit.id}`}
                      onClick={() => setSelectedUnit(unit)}
                      className={`p-6 border transition-all cursor-pointer group relative animate-fade-in-up ${
                        selectedUnit.id === unit.id 
                          ? 'bg-zinc-900 text-white border-zinc-900 shadow-xl scale-[1.02]' 
                          : 'bg-zinc-50 border-zinc-200 hover:border-red-600 hover:shadow-lg'
                      }`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      {unit.featured && (
                        <span className="absolute top-4 right-4 text-[10px] bg-red-600 text-white px-2 py-1 font-bold uppercase rounded-sm">Matriz</span>
                      )}
                      <h4 className="mb-1 text-xl font-black uppercase">{unit.name}</h4>
                      <div className="flex gap-2 items-center mb-4 text-xs font-bold tracking-wider uppercase opacity-70">
                         <MapPin size={12} /> {unit.city} - {unit.state}
                      </div>
                      <p className={`text-sm mb-4 ${selectedUnit.id === unit.id ? 'text-zinc-400' : 'text-zinc-600'}`}>{unit.address}</p>
                      <div className={`flex items-center gap-2 text-xs font-bold uppercase ${
                        selectedUnit.id === unit.id ? 'text-red-500' : 'text-red-600'
                      }`}>
                         {selectedUnit.id === unit.id ? 'Visualizando no Mapa' : 'Ver no Mapa'} 
                         {selectedUnit.id !== unit.id && <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center bg-zinc-100">
                    <p className="text-sm font-bold uppercase text-zinc-500">Nenhuma unidade encontrada.</p>
                  </div>
                )}
             </div>

             <div className="relative border shadow-inner lg:col-span-2 bg-zinc-100 border-zinc-200">
                <iframe 
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  scrolling="no" 
                  marginHeight="0" 
                  marginWidth="0" 
                  title={selectedUnit.name}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(selectedUnit.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full"
                ></iframe>
                
                <div className="flex absolute right-6 bottom-6 left-6 flex-col gap-4 justify-between items-center p-6 bg-white border-l-4 border-red-600 shadow-2xl md:flex-row animate-scale-in" key={selectedUnit.id}>
                   <div>
                      <h4 className="text-lg font-black uppercase text-zinc-900">{selectedUnit.name}</h4>
                      <p className="text-sm text-zinc-500">{selectedUnit.address}</p>
                   </div>
                   <div className="flex gap-3 w-full md:w-auto">
                      <a 
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedUnit.mapQuery)}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-3 font-bold uppercase text-xs hover:bg-red-700 transition-all hover:-translate-y-0.5"
                      >
                         <Navigation size={16} /> Traçar Rota
                      </a>
                      <a 
                        href={`tel:${selectedUnit.phone}`}
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-zinc-900 text-white px-6 py-3 font-bold uppercase text-xs hover:bg-black transition-all hover:-translate-y-0.5"
                      >
                         <Phone size={16} /> Ligar
                      </a>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-24 bg-zinc-950">
        <div className="container px-6 mx-auto">
          <AnimatedSection className="mb-12 text-center">
            <h2 className="mb-2 text-sm font-bold tracking-widest text-red-600 uppercase">Lifestyle</h2>
            <h3 className="text-4xl font-black tracking-tighter text-white uppercase">Galeria USGO</h3>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 h-[600px]">
            {galleryImages.map((image, index) => (
              <div 
                key={index}
                className={`${image.className} relative group overflow-hidden cursor-pointer image-hover-zoom`}
                onClick={() => setLightboxImage(image)}
              >
                <ImageWithLoader 
                  src={image.src} 
                  alt={image.alt} 
                  loading="lazy"
                  className="object-cover w-full h-full opacity-70 transition-opacity duration-300 group-hover:opacity-100" 
                />
                <div className="flex absolute inset-0 items-end p-6 bg-gradient-to-t via-transparent to-transparent opacity-0 transition-opacity duration-300 from-black/80 group-hover:opacity-100">
                  <span className="font-bold tracking-widest text-white uppercase">{image.alt}</span>
                </div>
                <div className="flex absolute inset-0 justify-center items-center opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="p-3 text-white bg-red-600 rounded-full transition-transform duration-300 transform scale-0 group-hover:scale-100">
                    <Search size={20} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a 
              href="https://www.instagram.com/usgoudia/" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex gap-2 items-center pb-1 text-xs font-bold tracking-widest uppercase border-b border-transparent transition-all text-zinc-500 hover:text-white hover:border-white"
            >
              <Instagram size={16} />
              Ver Mais Fotos no Instagram
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 border-t bg-zinc-900 border-white/5">
         <div className="container px-6 mx-auto max-w-3xl">
            <AnimatedSection className="mb-16 text-center">
               <h2 className="mb-2 text-sm font-bold tracking-widest text-red-600 uppercase">Dúvidas</h2>
               <h3 className="text-4xl font-black tracking-tighter text-white uppercase">Perguntas Frequentes</h3>
            </AnimatedSection>
            <div className="space-y-4">
               {faqData.map((faq, index) => (
                  <AnimatedSection key={index} animation="animate-fade-in-up" delay={`delay-${(index + 1) * 100}`}>
                    <FaqItem 
                      question={faq.question}
                      answer={faq.answer}
                      isOpen={openFaqIndex === index}
                      onToggle={() => toggleFaq(index)}
                    />
                  </AnimatedSection>
               ))}
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-zinc-900">
        <div className="container flex flex-col gap-6 items-center px-6 mx-auto">
           <div className="flex gap-4">
              <a href="https://www.instagram.com/usgoudia/" target="_blank" rel="noreferrer" className="flex justify-center items-center w-10 h-10 text-white transition-all bg-zinc-900 hover:bg-red-600 hover:scale-110" aria-label="Instagram Prof. Vilmar"><Instagram size={18} /></a>
              <a href="https://www.instagram.com/eliezerfightteam/" target="_blank" rel="noreferrer" className="flex justify-center items-center w-10 h-10 text-white transition-all bg-zinc-900 hover:bg-red-600 hover:scale-110" aria-label="Instagram Prof. Eliezer"><Instagram size={18} /></a>
           </div>
           <div className="text-center">
               <span className="text-2xl italic font-black tracking-tighter text-white uppercase">USGO<span className="text-red-600">Jiu-Jitsu</span></span>
               <div className="flex flex-wrap justify-center items-center gap-3 mt-2 text-xs tracking-widest uppercase text-zinc-500">
                 <Link to="/uniformes" className="transition-colors hover:text-red-500">Manual de Uniformes</Link>
                 <span className="text-zinc-700">•</span>
                 <Link to="/termo" className="transition-colors hover:text-red-500">Termos & Privacidade</Link>
               </div>
               <p className="mt-2 text-xs tracking-widest uppercase text-zinc-600">© 2026 Todos os direitos reservados.</p>
           </div>
           
        </div>
      </footer>
    </div>
  );
}
