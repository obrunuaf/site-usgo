import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { 
  ShieldCheck, 
  FileText, 
  Lock, 
  ArrowLeft, 
  ArrowUp, 
  CheckCircle2, 
  Scale, 
  ExternalLink 
} from 'lucide-react';

export default function TermoPage() {
  const [activeTab, setActiveTab] = useState('termos'); // 'termos' | 'privacidade'
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-[#07090e] text-zinc-200 selection:bg-red-600 selection:text-white">
      {/* Header institucional */}
      <Header />

      <main className="pt-28 pb-20">
        <div className="container max-w-5xl px-6 mx-auto">
          {/* Breadcrumb / Voltar */}
          <div className="mb-8">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-zinc-400 uppercase transition-colors hover:text-red-500"
            >
              <ArrowLeft size={14} /> Voltar para o Início
            </Link>
          </div>

          {/* Cabeçalho da Página */}
          <div className="pb-8 mb-10 border-b border-zinc-800/80">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-red-500 uppercase bg-red-500/10 border border-red-500/20">
              <Scale size={14} /> Documentação Legal
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl md:text-5xl">
              Termos de Uso <span className="text-red-600">&</span> Privacidade
            </h1>
            <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-2xl">
              Transparência, integridade e conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) para todos os visitantes e membros da USGO Jiu-Jitsu.
            </p>
          </div>

          {/* Seletor de Abas */}
          <div className="flex gap-2 p-1.5 mb-10 bg-zinc-900/80 border border-zinc-800 rounded-none max-w-md">
            <button
              onClick={() => setActiveTab('termos')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-bold tracking-wider uppercase transition-all ${
                activeTab === 'termos'
                  ? 'bg-red-600 text-white shadow-lg shadow-red-950/40'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <FileText size={15} /> Termos de Uso
            </button>
            <button
              onClick={() => setActiveTab('privacidade')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-bold tracking-wider uppercase transition-all ${
                activeTab === 'privacidade'
                  ? 'bg-red-600 text-white shadow-lg shadow-red-950/40'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Lock size={15} /> Privacidade (LGPD)
            </button>
          </div>

          {/* Conteúdo: Termos de Uso */}
          {activeTab === 'termos' && (
            <div className="space-y-8 text-zinc-300">
              <section className="p-6 sm:p-8 bg-zinc-900/40 border border-zinc-800/80">
                <h2 className="flex items-center gap-2 text-xl font-bold tracking-wide text-white uppercase mb-4">
                  <CheckCircle2 size={18} className="text-red-500" /> 1. Finalidade do Website
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
                  O website oficial da <strong className="text-zinc-200">USGO Jiu-Jitsu</strong> (disponível em <span className="text-red-400">usgo.com.br</span>) possui finalidade estritamente institucional, informativa e de divulgação esportiva. Ele apresenta a história da equipe liderada pelo Mestre Arthur Claudino, a localização das academias e escolas parceiras em Uberlândia - MG, os horários e normas de uniformização.
                </p>
              </section>

              <section className="p-6 sm:p-8 bg-zinc-900/40 border border-zinc-800/80">
                <h2 className="flex items-center gap-2 text-xl font-bold tracking-wide text-white uppercase mb-4">
                  <CheckCircle2 size={18} className="text-red-500" /> 2. Propriedade Intelectual e Uso de Imagem
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-400 mb-3">
                  Todo o conteúdo deste site — incluindo, mas não se limitando a: logomarcas da USGO, insígnias, fotos dos treinos e graduações, vídeos, ilustrações técnicas de uniformes e textos — é de propriedade exclusiva da USGO Jiu-Jitsu ou utilizado sob devida licença e consentimento.
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
                  É expressamente proibida a cópia, reprodução, modificação ou redistribuição comercial de qualquer conteúdo sem a prévia autorização formal por escrito da liderança da academia.
                </p>
              </section>

              <section className="p-6 sm:p-8 bg-zinc-900/40 border border-zinc-800/80">
                <h2 className="flex items-center gap-2 text-xl font-bold tracking-wide text-white uppercase mb-4">
                  <CheckCircle2 size={18} className="text-red-500" /> 3. Matrículas e Gestão de Alunos (Dojoro)
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-400 mb-3">
                  Este website não realiza transações financeiras de mensalidades nem atua como portal direto de matrículas. A gestão de alunos, controle de presenças, faixas/graus e formalização de termos de responsabilidade esportiva e física são administrados centralmente através do sistema seguro <strong className="text-zinc-200">Dojoro</strong>.
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
                  Para iniciar suas aulas práticas, todo novo praticante deve comparecer à recepção de uma das unidades para realizar sua aula experimental e preencher seu cadastro oficial de matrícula.
                </p>
              </section>

              <section className="p-6 sm:p-8 bg-zinc-900/40 border border-zinc-800/80">
                <h2 className="flex items-center gap-2 text-xl font-bold tracking-wide text-white uppercase mb-4">
                  <CheckCircle2 size={18} className="text-red-500" /> 4. Links Externos e Comunicação
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
                  O site disponibiliza links diretos de redirecionamento para o canal de atendimento no WhatsApp, perfis oficiais no Instagram (@usgoudia e @eliezerfightteam) e rotas no Google Maps. A USGO preza pela segurança desses canais oficiais e recomenda que os visitantes verifiquem sempre o número oficial de contato antes de compartilhar dados sensíveis.
                </p>
              </section>
            </div>
          )}

          {/* Conteúdo: Política de Privacidade (LGPD) */}
          {activeTab === 'privacidade' && (
            <div className="space-y-8 text-zinc-300">
              <section className="p-6 sm:p-8 bg-zinc-900/40 border border-zinc-800/80">
                <h2 className="flex items-center gap-2 text-xl font-bold tracking-wide text-white uppercase mb-4">
                  <ShieldCheck size={18} className="text-red-500" /> 1. Compromisso com a Privacidade (LGPD)
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
                  A USGO Jiu-Jitsu adota com rigor as diretrizes da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018). Nosso compromisso é tratar informações com total transparência, minimização de dados e segurança da informação.
                </p>
              </section>

              <section className="p-6 sm:p-8 bg-zinc-900/40 border border-zinc-800/80">
                <h2 className="flex items-center gap-2 text-xl font-bold tracking-wide text-white uppercase mb-4">
                  <ShieldCheck size={18} className="text-red-500" /> 2. Dados Coletados na Navegação
                </h2>
                <div className="space-y-3 text-sm sm:text-base text-zinc-400">
                  <p>
                    <strong className="text-zinc-200">• Navegação Anônima:</strong> Você pode navegar por todas as seções institucionais do site sem fornecer qualquer informação pessoal identificável.
                  </p>
                  <p>
                    <strong className="text-zinc-200">• Cookies Técnicos:</strong> Utilizamos apenas armazenamento local essencial para o funcionamento técnico da aplicação (PWA/cache) e preferências de navegação. Não utilizamos cookies invasivos de rastreamento de terceiros para publicidade direcionada.
                  </p>
                  <p>
                    <strong className="text-zinc-200">• Contato via WhatsApp:</strong> Ao clicar no botão de contato direto, você será redirecionado ao aplicativo do WhatsApp, onde seu nome e número de telefone são compartilhados unicamente para responder à sua solicitação de informações sobre turmas e treinos.
                  </p>
                </div>
              </section>

              <section className="p-6 sm:p-8 bg-zinc-900/40 border border-zinc-800/80">
                <h2 className="flex items-center gap-2 text-xl font-bold tracking-wide text-white uppercase mb-4">
                  <ShieldCheck size={18} className="text-red-500" /> 3. Tratamento de Dados de Menores de Idade
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
                  Em conformidade com o art. 14 da LGPD e com o Estatuto da Criança e do Adolescente (ECA), informações de alunos menores de idade são coletadas exclusivamente com o consentimento específico e em destaque dado por pelo menos um dos pais ou responsável legal, através do processo presencial de matrícula gerido no sistema Dojoro.
                </p>
              </section>

              <section className="p-6 sm:p-8 bg-zinc-900/40 border border-zinc-800/80">
                <h2 className="flex items-center gap-2 text-xl font-bold tracking-wide text-white uppercase mb-4">
                  <ShieldCheck size={18} className="text-red-500" /> 4. Direitos do Titular e Contato
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-400 mb-4">
                  Você tem o direito de solicitar a confirmação da existência de tratamento, o acesso aos seus dados, a correção de dados incompletos ou a revogação de consentimentos a qualquer momento.
                </p>
                <div className="p-4 bg-zinc-950 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-zinc-500 font-bold">Canal de Atendimento e DPO</span>
                    <span className="text-sm text-zinc-200 font-semibold">Coordenação USGO Uberlândia - MG</span>
                  </div>
                  <a
                    href="https://wa.me/5534991861253?text=Olá!%20Gostaria%20de%20falar%20sobre%20privacidade%20e%20dados%20na%20USGO."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-red-600 text-white text-xs font-bold uppercase tracking-wider transition-colors border border-zinc-700 hover:border-red-600"
                  >
                    Falar com a Coordenação <ExternalLink size={13} />
                  </a>
                </div>
              </section>
            </div>
          )}

          {/* Rodapé Interno da Página */}
          <div className="pt-10 mt-16 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>© 2026 USGO Jiu-Jitsu. Todos os direitos reservados.</p>
            <div className="flex gap-4">
              <Link to="/" className="hover:text-red-500 transition-colors">Início</Link>
              <span>•</span>
              <Link to="/uniformes" className="hover:text-red-500 transition-colors">Manual de Uniformes</Link>
            </div>
          </div>
        </div>
      </main>

      {/* Botão flutuante Voltar ao Topo */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Voltar ao topo"
          className="fixed z-50 p-3 text-white transition-all bg-red-600 rounded-full shadow-lg bottom-8 right-8 hover:bg-red-700 hover:scale-110"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
