import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Award, Palette, Check, Maximize2, Copy, Presentation, BadgeCheck, X, Sparkles, Dumbbell, MessageCircle, ArrowRight } from 'lucide-react';
import Header from '../components/Header';

// Dados das Faixas
const RANKS = {
  white: { name: 'Faixa Branca', hex: '#FFFFFF', bg: '#ffffff', glow: 'rgba(255,255,255,0.15)' },
  blue: { name: 'Faixa Azul', hex: '#005CB9', bg: '#005CB9', glow: 'rgba(0, 92, 185, 0.4)', dark: true },
  purple: { name: 'Faixa Roxa', hex: '#440099', bg: '#440099', glow: 'rgba(68, 0, 153, 0.4)', dark: true },
  brown: { name: 'Faixa Marrom', hex: '#603F26', bg: '#603F26', glow: 'rgba(96, 63, 38, 0.4)', dark: true },
  black: { name: 'Faixa Preta', hex: '#000000', bg: '#151515', border: true, glow: 'rgba(220, 38, 38, 0.3)', dark: true }
};

// Seção 1 — Dados Rashguard Competição (Ranked Pro Adulto & Kids)
const rashData = {
  adulto: {
    img: '/uniformes/rashguard-adulto.png',
    badge: 'Competição Adulto',
    title: 'Rashguard Ranked Pro',
    desc: 'Design assimétrico com identificação de graduação por cor. Segue regulamento IBJJF para competições oficiais.',
    spec1: 'Assimétrico',
    spec2: 'IBJJF Legal'
  },
  kids: {
    img: '/uniformes/rashguard-kids.png',
    badge: 'Competição Kids',
    title: 'Rashguard Young',
    desc: 'Modelagem desenvolvida para atletas infantis e juvenis com identificação por cor da faixa, conforto extra e liberdade de movimentos.',
    spec1: 'Design Adaptado',
    spec2: 'Conforto Extra'
  }
};

// Seção 2 — Dados Linha Minimalista (Treino Suplex & Competição Dry Fit)
const minimalistaData = {
  treino: {
    img: '/uniformes/rashguard-minimalista.png',
    badge: 'Treino Diário • Tecido Suplex',
    title: 'Rashguard USGO Minimalista',
    desc: 'Construída em Tecido Suplex Premium de alta elasticidade e resistência ao atrito do tatame. Acabamento all-black stealth com estampa minimalista no peito, monograma dorsal e costuras reforçadas.',
    spec1Title: 'Tecido Suplex Premium',
    spec1Desc: 'Leve, resistente, confortável e secagem rápida',
    spec2Title: 'Acabamento All-Black',
    spec2Desc: 'Mangas pretas e estampa minimalista stealth'
  },
  competicao: {
    img: '/uniformes/rashguard-competicao-minimalista.jpg',
    badge: 'Competição Minimalista • Tecido Dry Fit',
    title: 'Minimalista Competição',
    desc: 'Versão de competição confeccionada em tecido Dry Fit tecnológico ultraleve com respirabilidade avançada. Corpo preto minimalista com mangas raglan na cor da faixa do atleta (Branca, Azul, Roxa, Marrom e Preta).',
    spec1Title: 'Tecido Dry Fit',
    spec1Desc: 'Respirabilidade avançada e secagem ultrarrápida',
    spec2Title: 'Mangas na Cor da Faixa',
    spec2Desc: 'Identificação oficial por graduação (Branca a Preta)'
  }
};

export default function UniformesPage() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState(null);

  // Estado Seção 1 - Ranked Pro
  const [rashguardType, setRashguardType] = useState('adulto');
  const [selectedRank, setSelectedRank] = useState('blue');
  const [copied, setCopied] = useState(false);

  // Estado Seção 2 - Minimalista (Treino Suplex / Competição Dry Fit)
  const [minimalistaType, setMinimalistaType] = useState('treino');

  // Título da aba
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Uniformes Oficiais | USGO Jiu-Jitsu';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ESC para fechar lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && lightboxSrc) {
        setLightboxSrc(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxSrc]);

  // Bloquear scroll quando lightbox aberto
  useEffect(() => {
    if (lightboxSrc) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [lightboxSrc]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyColor = () => {
    const text = RANKS[selectedRank].hex;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const currentRashguard = rashData[rashguardType] || rashData.adulto;
  const currentMinimalista = minimalistaData[minimalistaType] || minimalistaData.treino;
  const currentRank = RANKS[selectedRank];

  return (
    <div className="min-h-screen bg-[#050505] text-gray-100 antialiased overflow-x-hidden selection:bg-red-600 selection:text-white">
      {/* Unified Header */}
      <Header
        showBackToTop={showBackToTop}
        onScrollToTop={scrollToTop}
      />

      {/* Lightbox */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            className="absolute top-6 right-6 z-50 p-2 text-white rounded-full transition-colors hover:text-red-500 bg-black/50"
            onClick={() => setLightboxSrc(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={lightboxSrc}
            alt="Ampliação"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl select-none"
            draggable="false"
          />
        </div>
      )}

      <main className="pt-20">
        {/* Hero Section */}
        <section className="overflow-hidden relative py-20 md:py-32 lg:py-40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900/40 via-[#050505] to-[#050505] pointer-events-none"></div>

          <div className="relative z-10 px-6 mx-auto max-w-7xl text-center">
            <div className="inline-flex items-center gap-3 py-1.5 px-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8">
              <span className="flex relative w-2 h-2">
                <span className="inline-flex absolute w-full h-full bg-red-500 rounded-full opacity-75 animate-ping"></span>
                <span className="inline-flex relative w-2 h-2 bg-red-500 rounded-full"></span>
              </span>
              <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">Manual 2026</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
              Padrão de<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">Excelência</span>
            </h1>

            <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-400 md:text-xl">
              Guia oficial de uniformização da USGO. Conheça as quatro linhas visuais que representam nossa equipe.
            </p>

            {/* Atalhos rápidos */}
            <div className="flex flex-wrap gap-3 justify-center items-center mb-8">
              {[
                { id: 'rashguard', label: 'Ranked Pro' },
                { id: 'treino', label: 'Minimalista' },
                { id: 'casual', label: 'Linha Casual' },
                { id: 'tecnico', label: 'Linha Técnica' },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 text-xs font-bold tracking-wider text-gray-300 uppercase rounded-full border transition-all bg-white/5 border-white/10 hover:border-red-500/60 hover:bg-red-600/15 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <a
              href="https://wa.me/5534991861253?text=Ol%C3%A1!%20Gostaria%20de%20consultar%20tamanhos%20e%20encomendar%20uniformes%20oficiais%20da%20USGO."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex gap-2.5 items-center px-6 py-3.5 text-xs font-black tracking-wider text-white uppercase rounded-full transition-all bg-[#25d366] hover:bg-[#1da851] shadow-lg shadow-emerald-950/40"
            >
              <MessageCircle className="w-4 h-4" />
              Consultar Tamanhos & Encomendar
            </a>
          </div>
        </section>

        {/* 1. SEÇÃO RASHGUARD COMPETIÇÃO (RANKED PRO - ADULTO & KIDS) */}
        <section id="rashguard" className="py-20 md:py-32 bg-[#080808] border-t border-white/5 scroll-mt-20">
          <div className="px-6 mx-auto max-w-7xl">
            <div className="flex flex-col gap-12 items-center lg:flex-row lg:gap-24">
              {/* Image */}
              <div className="relative w-full lg:w-1/2">
                <div
                  className="overflow-hidden relative rounded-3xl border shadow-2xl border-white/10 cursor-zoom-in group"
                  onClick={() => setLightboxSrc(currentRashguard.img)}
                >
                  <img
                    src={currentRashguard.img}
                    alt={currentRashguard.title}
                    className="object-cover w-full transition-transform duration-500 group-hover:scale-105"
                    draggable="false"
                  />
                  <div className="absolute top-4 right-4 p-2 rounded-full opacity-0 transition-opacity bg-black/70 group-hover:opacity-100">
                    <Maximize2 className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Type Selector */}
                <div className="flex gap-3 justify-center mt-6">
                  <button
                    onClick={() => setRashguardType('adulto')}
                    className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                      rashguardType === 'adulto'
                        ? 'bg-red-600 text-white shadow-lg shadow-red-950/40'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Adulto
                  </button>
                  <button
                    onClick={() => setRashguardType('kids')}
                    className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                      rashguardType === 'kids'
                        ? 'bg-red-600 text-white shadow-lg shadow-red-950/40'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Kids
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-8 w-full lg:w-1/2">
                <div>
                  <div className="inline-flex items-center gap-3 text-red-500 font-bold tracking-[0.2em] uppercase text-xs mb-4">
                    <span className="w-8 h-[1px] bg-red-600"></span>
                    {currentRashguard.badge}
                  </div>
                  <h2 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl">{currentRashguard.title}</h2>
                  <p className="text-lg leading-relaxed text-gray-400">
                    {currentRashguard.desc}
                  </p>
                </div>

                {/* Rank Selector */}
                <div className="bg-[rgba(18,18,18,0.7)] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
                  <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.25em] mb-4 flex items-center gap-3">
                    <Palette className="w-4 h-4" />
                    Selecione sua Faixa
                  </h3>

                  <div className="flex flex-wrap gap-3 mb-6">
                    {Object.entries(RANKS).map(([key, rank]) => (
                      <button
                        key={key}
                        onClick={() => setSelectedRank(key)}
                        className={`w-10 h-10 rounded-full transition-all ${
                          selectedRank === key ? 'ring-2 ring-red-500 ring-offset-2 ring-offset-[#121212] scale-110' : ''
                        } ${rank.border ? 'border-2 border-white/30' : ''}`}
                        style={{ backgroundColor: rank.bg }}
                        title={rank.name}
                      />
                    ))}
                  </div>

                  <div className="flex gap-4 items-center p-4 rounded-xl bg-black/30">
                    <div
                      className="w-12 h-12 rounded-lg"
                      style={{ backgroundColor: currentRank.bg, boxShadow: `0 0 20px ${currentRank.glow}` }}
                    ></div>
                    <div className="flex-1">
                      <p className="font-bold text-white">{currentRank.name}</p>
                      <p className="text-sm text-gray-500">{currentRank.hex}</p>
                    </div>
                    <button
                      onClick={copyColor}
                      className="p-2 rounded-lg transition-colors bg-white/5 hover:bg-white/10"
                    >
                      {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-gray-400" />}
                    </button>
                  </div>
                </div>

                {/* Specs */}
                <div className="flex gap-4">
                  <div className="flex-1 p-4 rounded-xl border bg-white/5 border-white/10">
                    <Award className="mb-2 w-6 h-6 text-red-500" />
                    <p className="font-bold text-white">{currentRashguard.spec1}</p>
                  </div>
                  <div className="flex-1 p-4 rounded-xl border bg-white/5 border-white/10">
                    <Check className="mb-2 w-6 h-6 text-green-500" />
                    <p className="font-bold text-white">{currentRashguard.spec2}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. SEÇÃO LINHA MINIMALISTA (TREINO SUPLEX & COMPETIÇÃO DRY FIT) */}
        <section id="treino" className="py-20 md:py-32 bg-[#050505] border-t border-white/5 scroll-mt-20">
          <div className="px-6 mx-auto max-w-7xl">
            <div className="flex flex-col gap-12 items-center lg:flex-row-reverse lg:gap-24">
              {/* Image */}
              <div className="relative w-full lg:w-1/2">
                <div
                  className="overflow-hidden relative rounded-3xl border shadow-2xl border-white/10 cursor-zoom-in group"
                  onClick={() => setLightboxSrc(currentMinimalista.img)}
                >
                  <img
                    src={currentMinimalista.img}
                    alt={currentMinimalista.title}
                    className="object-cover w-full transition-transform duration-500 group-hover:scale-105"
                    draggable="false"
                  />
                  <div className="absolute top-4 right-4 p-2 rounded-full opacity-0 transition-opacity bg-black/70 group-hover:opacity-100">
                    <Maximize2 className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Version Selector */}
                <div className="flex flex-wrap gap-3 justify-center mt-6">
                  <button
                    onClick={() => setMinimalistaType('treino')}
                    className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                      minimalistaType === 'treino'
                        ? 'bg-red-600 text-white shadow-lg shadow-red-950/40'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Treino • Suplex
                  </button>
                  <button
                    onClick={() => setMinimalistaType('competicao')}
                    className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                      minimalistaType === 'competicao'
                        ? 'bg-red-600 text-white shadow-lg shadow-red-950/40'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Competição • Dry Fit
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-8 w-full lg:w-1/2">
                <div>
                  <div className="inline-flex items-center gap-3 text-red-500 font-bold tracking-[0.2em] uppercase text-xs mb-4">
                    <span className="w-8 h-[1px] bg-red-600"></span>
                    {currentMinimalista.badge}
                  </div>
                  <h2 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl">{currentMinimalista.title}</h2>
                  <p className="text-lg leading-relaxed text-gray-400">
                    {currentMinimalista.desc}
                  </p>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="p-5 rounded-xl border bg-white/5 border-white/10">
                    <Sparkles className="mb-2 w-6 h-6 text-red-500" />
                    <p className="font-bold text-white">{currentMinimalista.spec1Title}</p>
                    <p className="mt-1 text-xs text-gray-400">{currentMinimalista.spec1Desc}</p>
                  </div>
                  <div className="p-5 rounded-xl border bg-white/5 border-white/10">
                    <Dumbbell className="mb-2 w-6 h-6 text-green-500" />
                    <p className="font-bold text-white">{currentMinimalista.spec2Title}</p>
                    <p className="mt-1 text-xs text-gray-400">{currentMinimalista.spec2Desc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SEÇÃO LINHA CASUAL */}
        <section id="casual" className="py-20 md:py-32 bg-[#080808] border-t border-white/5 scroll-mt-20">
          <div className="px-6 mx-auto max-w-7xl">
            <div className="flex flex-col gap-12 items-center lg:flex-row lg:gap-24">
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div
                  className="overflow-hidden relative rounded-3xl border shadow-2xl border-white/10 cursor-zoom-in group"
                  onClick={() => setLightboxSrc('/uniformes/casual.jpeg')}
                >
                  <img
                    src="/uniformes/casual.jpeg"
                    alt="Camiseta Casual USGO"
                    className="object-cover w-full transition-transform duration-500 group-hover:scale-105"
                    draggable="false"
                  />
                  <div className="absolute top-4 right-4 p-2 rounded-full opacity-0 transition-opacity bg-black/70 group-hover:opacity-100">
                    <Maximize2 className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-8 w-full lg:w-1/2">
                <div>
                  <div className="inline-flex items-center gap-3 text-red-500 font-bold tracking-[0.2em] uppercase text-xs mb-4">
                    <span className="w-8 h-[1px] bg-red-600"></span>
                    Uso Diário • 100% Algodão
                  </div>
                  <h2 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl">Linha Casual</h2>
                  <p className="text-lg leading-relaxed text-gray-400">
                    Camisetas exclusivas confeccionadas em 100% Algodão Premium unissex. Toque macio, alta respirabilidade e modelagem do P ao G5 (Plus Size) para vestir a armadura da USGO no dia a dia.
                  </p>
                </div>

                <ul className="space-y-4">
                  <li className="flex gap-4 p-4 rounded-xl border bg-white/5 border-white/10">
                    <Check className="w-6 h-6 text-green-500 shrink-0" />
                    <div>
                      <p className="font-bold text-white">Camiseta 100% Algodão Premium</p>
                      <p className="text-sm text-gray-500">Algodão penteado macio, gola redonda e estampa frontal/dorsal em silk de alta durabilidade</p>
                    </div>
                  </li>
                  <li className="flex gap-4 p-4 rounded-xl border bg-white/5 border-white/10">
                    <Check className="w-6 h-6 text-green-500 shrink-0" />
                    <div>
                      <p className="font-bold text-white">Grade Completa — Do P ao G5</p>
                      <p className="text-sm text-gray-500">Modelagem unissex inclusiva com opções plus size reais (G1 ao G5)</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SEÇÃO LINHA TÉCNICA */}
        <section id="tecnico" className="py-20 md:py-32 bg-[#050505] border-t border-white/5 scroll-mt-20">
          <div className="px-6 mx-auto max-w-7xl">
            <div className="flex flex-col gap-12 items-center lg:flex-row-reverse lg:gap-24">
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div
                  className="overflow-hidden relative rounded-3xl border shadow-2xl border-white/10 cursor-zoom-in group"
                  onClick={() => setLightboxSrc('/uniformes/tecnico-novo.png')}
                >
                  <img
                    src="/uniformes/tecnico-novo.png"
                    alt="Uniforme Técnico Oficial - Professor USGO"
                    className="object-cover w-full transition-transform duration-500 group-hover:scale-105"
                    draggable="false"
                  />
                  <div className="absolute top-4 right-4 p-2 rounded-full opacity-0 transition-opacity bg-black/70 group-hover:opacity-100">
                    <Maximize2 className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-8 w-full lg:w-1/2">
                <div>
                  <div className="inline-flex items-center gap-3 text-red-500 font-bold tracking-[0.2em] uppercase text-xs mb-4">
                    <span className="w-8 h-[1px] bg-red-600"></span>
                    Staff & Professores • 100% Algodão
                  </div>
                  <h2 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl">Linha Técnica</h2>
                  <p className="text-lg leading-relaxed text-gray-400">
                    Uniforme oficial para professores e instrutores da USGO Jiu-Jitsu. Confeccionada em 100% Algodão de alta gramatura com identificação visual oficial no padrão da equipe.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-4 p-5 rounded-xl border bg-white/5 border-white/10">
                    <Presentation className="w-8 h-8 text-red-500 shrink-0" />
                    <div>
                      <p className="font-bold text-white">Camiseta Oficial Professor</p>
                      <p className="text-sm text-gray-500">100% Algodão unissex, estampa dorsal PROFESSOR em silk HD e brasão frontal no peito</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-5 rounded-xl border bg-white/5 border-white/10">
                    <BadgeCheck className="w-8 h-8 text-red-500 shrink-0" />
                    <div>
                      <p className="font-bold text-white">Padrão Técnico & Grade P ao G5</p>
                      <p className="text-sm text-gray-500">Conforto para instruções presenciais e eventos com grade estendida</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Encomenda de Uniformes */}
        <section className="py-16 md:py-24 bg-[#080808] border-t border-white/5">
          <div className="px-6 mx-auto max-w-4xl text-center">
            <div className="p-8 rounded-3xl border md:p-12 bg-gradient-to-br from-white/[0.04] to-transparent border-white/10">
              <span className="inline-block mb-3 text-xs font-bold tracking-[0.2em] text-red-500 uppercase">
                Pedidos & Disponibilidade
              </span>
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
                Quer encomendar seu uniforme USGO?
              </h2>
              <p className="mx-auto mb-8 max-w-xl text-base text-gray-400">
                Consulte tamanhos disponíveis em estoque (P ao G5) ou reserve no próximo lote diretamente pelo WhatsApp da academia.
              </p>
              <a
                href="https://wa.me/5534991861253?text=Ol%C3%A1!%20Gostaria%20de%20consultar%20tamanhos%20e%20encomendar%20uniformes%20oficiais%20da%20USGO."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex gap-3 items-center px-8 py-4 text-sm font-black tracking-wider text-white uppercase rounded-full transition-all bg-red-600 hover:bg-red-700 shadow-xl shadow-red-950/40"
              >
                <MessageCircle className="w-5 h-5" />
                Falar pelo WhatsApp
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 pb-28 bg-black border-t border-white/10 md:pb-20">
          <div className="flex flex-col gap-8 justify-between items-center px-6 mx-auto max-w-7xl md:flex-row md:pr-28">
            <div className="flex gap-4 items-center">
              <img
                src="/logo-branca.webp"
                alt="USGO Jiu-Jitsu"
                className="object-contain w-auto h-12 opacity-70"
                draggable="false"
              />
              <div className="flex flex-col">
                <span className="text-xs font-bold tracking-widest text-white uppercase">USGO JIU-JITSU</span>
                <span className="text-[10px] text-gray-600 tracking-wider">Manual de Uniformização</span>
              </div>
            </div>

            <div className="text-center md:text-right">
              <div className="flex flex-wrap gap-3 justify-center items-center mb-1 text-xs tracking-wider uppercase md:justify-end text-zinc-500">
                <Link to="/" className="transition-colors hover:text-red-500">Início</Link>
                <span className="text-zinc-700">•</span>
                <Link to="/termo" className="transition-colors hover:text-red-500">Termos & Privacidade</Link>
              </div>
              <p className="text-xs tracking-wide text-gray-500">© 2026 USGO Jiu-Jitsu. Todos os direitos reservados.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
