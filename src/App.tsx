/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, X, Gavel, 
  CreditCard, Briefcase, 
  ShieldCheck, Heart, 
  UserRound, Phone, 
  Instagram, MessageCircle,
  MapPin, Clock, Mail,
  ChevronRight,
  Shield,
  Award
} from "lucide-react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#inicio" },
    { name: "Sobre Nós", href: "#sobre" },
    { name: "Áreas de Atuação", href: "#areas" },
    { name: "Equipe", href: "#equipe" },
    { name: "Contato", href: "#contato" },
  ];

  const practiceAreas = [
    { title: "Direito Criminal", description: "Defesa técnica em todas as instâncias.", icon: <Gavel className="w-8 h-8 text-gold" /> },
    { title: "Direito Bancário", description: "Revisão de contratos e abusos financeiros.", icon: <CreditCard className="w-8 h-8 text-gold" /> },
    { title: "Direito Trabalhista", description: "Justiça para empregados e empregadores.", icon: <Briefcase className="w-8 h-8 text-gold" /> },
    { title: "Direito Militar", description: "Causas disciplinares e administrativas.", icon: <ShieldCheck className="w-8 h-8 text-gold" /> },
    { title: "Direito Previdenciário", description: "Aposentadorias, revisões e benefícios.", icon: <Clock className="w-8 h-8 text-gold" /> },
    { title: "Direito de Família", description: "Divórcios, guarda e pensão alimentícia.", icon: <Heart className="w-8 h-8 text-gold" /> },
  ];

  const team = {
    advogados: [
      { name: "Dr. Flafson Barbosa", role: "Advogado Presidente", img: "/membro-flafson.png" },
      { name: "Dra. Vitoria Belo", role: "Advogada", img: "/membro-vitoria.png" },
    ],
    diretoria: [
      { name: "Caroline Ribeiro", role: "Diretora", img: "/membro-caroline.png" },
    ],
    auxiliares: [
      { name: "João Victor Santana", role: "Auxiliar Jurídico", img: "/membro-joao.png" },
      { name: "Sergio Tavares", role: "Auxiliar Jurídico", img: "/membro-sergio.png" },
      { name: "Matheus Palagar", role: "Auxiliar Jurídico", img: "/membro-matheus.png" },
      { name: "Stefany Avelar", role: "Auxiliar Jurídica", img: "/membro-stefany.png" },
      { name: "Claudia Lourenço", role: "Auxiliar Jurídica", img: "/membro-claudia.png" },
    ]
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 font-sans">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-black/95 py-4 shadow-2xl backdrop-blur-md" : "bg-transparent py-8"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="#inicio" className="flex items-center gap-3 group">
              <div className="w-14 h-14 relative overflow-hidden flex items-center justify-center rounded-sm">
                <img 
                  src="/monogram.png" 
                  alt="FB Monogram" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement?.classList.add('bg-gold');
                    const span = document.createElement('span');
                    span.className = 'font-display text-2xl font-bold text-black italic';
                    span.innerText = 'FB';
                    e.currentTarget.parentElement?.appendChild(span);
                  }}
                />
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-sm font-display font-bold tracking-[0.3em] text-white leading-none group-hover:text-gold transition-colors duration-300">FLAFSON BARBOSA</span>
                <span className="text-[9px] tracking-[0.5em] font-medium text-gold/60 leading-none mt-2 uppercase italic">Advocacia de Prestígio</span>
              </div>
            </a>
          </div>

          <div className="hidden lg:flex gap-10 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xs uppercase tracking-[0.2em] font-medium hover:text-gold transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contato" 
              className="bg-gold hover:bg-gold-light text-black px-8 py-3 rounded-sm text-xs uppercase tracking-widest font-bold transition-all"
            >
              Fale Conosco
            </a>
          </div>

          <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(true)}>
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-[60] bg-black p-10 flex flex-col"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMenuOpen(false)}>
                <X className="w-10 h-10 text-gold" />
              </button>
            </div>
            <div className="flex flex-col gap-8 mt-20 items-center uppercase tracking-widest text-lg font-serif">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)}>
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000" 
            alt="Justiça" 
            className="w-full h-full object-cover grayscale opacity-50"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="container mx-auto px-6 relative z-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-gold" />
              <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold">Excelência Jurídica desde 2010</span>
            </div>
            
            <h2 className="text-6xl md:text-9xl font-display text-white mb-10 leading-[0.9] tracking-tighter">
              A Defesa que <br/>
              <span className="text-transparent border-t-gold stroke-gold" style={{ WebkitTextStroke: '1px #c5a028' }}>Sua Causa</span> <br/>
              <i className="font-serif font-light text-gold italic">Exige.</i>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-xl font-serif leading-relaxed italic opacity-80">
              Sob a liderança do Dr. Flafson Barbosa, entregamos soluções estratégicas e ética inabalável em cada instância jurídica.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-8">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#areas" 
                className="bg-gold text-black px-14 py-5 rounded-sm text-xs uppercase tracking-[0.3em] font-bold transition-all shadow-2xl text-center"
              >
                Conheça Expertise
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#sobre" 
                className="border border-white/20 hover:border-gold/50 text-white px-14 py-5 rounded-sm text-xs uppercase tracking-[0.3em] font-bold transition-all text-center backdrop-blur-md"
              >
                O Escritório
              </motion.a>
            </div>
          </motion.div>
        </div>
        
        {/* Presidential Badge */}
        <div className="absolute right-0 bottom-20 z-20 hidden xl:flex flex-col items-end gap-2 pr-12 border-r border-gold/20 py-4">
           <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-bold">Advogado Presidente</span>
           <span className="text-white font-display text-2xl italic tracking-widest">Dr. Flafson Barbosa</span>
        </div>

        <div className="absolute bottom-10 left-10 z-20 flex flex-col items-center gap-6 text-white/30">
            <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-gold/30 to-gold" />
            <p className="text-[9px] uppercase tracking-[0.5em] [writing-mode:vertical-lr] rotate-180">Roal para baixo</p>
        </div>
      </section>

      {/* Intro Section */}
      <section id="sobre" className="py-32 bg-[#050505]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
             <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1000" 
                  alt="Assinatura de documentos" 
                  className="rounded-sm shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-10 -right-10 hidden xl:flex flex-col bg-gold text-black p-12 rounded-sm shadow-2xl">
                   <span className="text-5xl font-serif font-bold">15+</span>
                   <span className="text-xs uppercase font-bold tracking-widest mt-2">Anos de <br/>Experiência</span>
                </div>
             </div>
             <div>
                <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold mb-6 block">Sobre Nós</span>
                <h3 className="text-4xl md:text-5xl font-serif text-white mb-10 leading-tight">Confiança, Experiência e Resultados Tangíveis.</h3>
                <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                  O escritório do <b>Dr. Flafson Barbosa</b> é referência em advocacia de alta performance. 
                  Atuamos com seriedade e dedicação em diferentes ramos do direito, oferecendo soluções 
                  jurídicas personalizadas para cada cliente.
                </p>
                <div className="grid sm:grid-cols-2 gap-8">
                   <div className="flex gap-4">
                      <Shield className="text-gold w-6 h-6 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-white mb-2">Segurança</h4>
                        <p className="text-sm text-gray-500 font-light">Resguardamos seus interesses com rigor técnico.</p>
                      </div>
                   </div>
                   <div className="flex gap-4">
                      <Award className="text-gold w-6 h-6 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-white mb-2">Excelência</h4>
                        <p className="text-sm text-gray-500 font-light">Busca constante por resultados acima da média.</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section id="areas" className="py-32 bg-[#0a0a0a]">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold mb-6 block">Especialidades</span>
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-8">Áreas de Atuação</h3>
            <div className="w-20 h-1 bg-gold mx-auto mb-8" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map((area, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-[#111] p-12 border border-white/5 group hover:border-gold/30 transition-all duration-300 rounded-sm"
              >
                <div className="mb-8 transform group-hover:scale-110 transition-transform duration-300">
                  {area.icon}
                </div>
                <h4 className="text-xl font-serif text-white mb-4 italic group-hover:text-gold transition-colors">{area.title}</h4>
                <p className="text-gray-500 leading-relaxed font-light mb-8">
                  {area.description}
                </p>
                <a href="#contato" className="text-[10px] uppercase font-bold tracking-[0.2em] text-white group-hover:text-gold flex items-center gap-2">
                  Saiba Mais <ChevronRight className="w-3 h-3" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="equipe" className="py-32 bg-[#050505]">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold mb-6 block">Membros</span>
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-8">Nossa Equipe de Especialistas</h3>
            <p className="text-gray-400 font-light leading-relaxed italic text-lg opacity-80">
              "Profissionais qualificados prontos para defender seus direitos com excelência."
            </p>
          </div>

          {/* Presidência */}
          <div className="mb-24">
            <h4 className="text-xs uppercase tracking-[0.5em] font-bold text-gold border-b border-gold/20 pb-4 mb-16 inline-block">Presidência</h4>
            <div className="grid sm:grid-cols-2 gap-12 max-w-5xl">
              {team.advogados.slice(0, 1).map((membro, idx) => (
                <div key={idx} className="group relative">
                  <div className="aspect-[4/5] overflow-hidden bg-black grayscale group-hover:grayscale-0 transition-all duration-700 flex items-center justify-center">
                    <img 
                      src={membro.img} 
                      alt={membro.name} 
                      className="w-full h-full object-cover bg-black" 
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const div = e.currentTarget.parentElement;
                        if(div) {
                          div.classList.add('flex', 'items-center', 'justify-center', 'bg-gold/10');
                          const icon = document.createElement('div');
                          icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-gold/20"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>';
                          div.appendChild(icon);
                        }
                      }}
                    />
                  </div>
                  <div className="mt-8">
                    <h5 className="text-2xl font-serif text-white mb-1">{membro.name}</h5>
                    <p className="text-xs text-gold uppercase tracking-widest font-bold">{membro.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Diretoria */}
          <div className="mb-24">
            <h4 className="text-xs uppercase tracking-[0.5em] font-bold text-gold border-b border-gold/20 pb-4 mb-16 inline-block">Diretoria</h4>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
              {team.diretoria.map((membro, idx) => (
                <div key={idx} className="group">
                  <div className="aspect-square bg-black overflow-hidden grayscale group-hover:grayscale-0 transition-all mb-4 rounded-sm flex items-center justify-center">
                    <img 
                      src={membro.img} 
                      alt={membro.name} 
                      className="w-full h-full object-cover bg-black" 
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const div = e.currentTarget.parentElement;
                        if(div) {
                          div.classList.add('flex', 'items-center', 'justify-center', 'bg-gold/10');
                          const icon = document.createElement('div');
                          icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-gold/20"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>';
                          div.appendChild(icon);
                        }
                      }}
                    />
                  </div>
                  <h5 className="text-sm font-serif text-white font-medium italic mb-1">{membro.name}</h5>
                  <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">{membro.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Corpo Jurídico */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.5em] font-bold text-gold border-b border-gold/20 pb-4 mb-16 inline-block">Corpo Jurídico</h4>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
              {[team.advogados[1], ...team.auxiliares].map((membro, idx) => (
                <div key={idx} className="group">
                  <div className="aspect-square bg-black overflow-hidden grayscale group-hover:grayscale-0 transition-all mb-4 rounded-sm flex items-center justify-center">
                    <img 
                      src={membro.img} 
                      alt={membro.name} 
                      className="w-full h-full object-cover bg-black" 
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const div = e.currentTarget.parentElement;
                        if(div) {
                          div.classList.add('flex', 'items-center', 'justify-center', 'bg-gold/10');
                          const icon = document.createElement('div');
                          icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-gold/20"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>';
                          div.appendChild(icon);
                        }
                      }}
                    />
                  </div>
                  <h5 className="text-sm font-serif text-white font-medium italic mb-1">{membro.name}</h5>
                  <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">{membro.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contato" className="py-40 relative overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px]" />
           <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-4xl md:text-7xl font-serif text-white mb-10 leading-[1.1]">
              Precisando de Apoio Jurídico Especializado?
            </h3>
            <p className="text-xl text-gray-400 mb-16 font-light max-w-2xl mx-auto leading-relaxed">
              Estamos prontos para ouvir sua causa e defender seus direitos com excelência, estratégica e total confidencialidade.
            </p>
            <div className="grid sm:grid-cols-3 gap-12 mb-20">
               <div className="flex flex-col items-center gap-4">
                  <div className="w-14 h-14 bg-[#111] flex items-center justify-center rounded-full border border-white/5">
                      <Phone className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h5 className="text-white uppercase text-[10px] tracking-widest font-bold mb-1">Telefone</h5>
                    <p className="text-sm text-gray-400">(21) 99173-5421</p>
                  </div>
               </div>
               <div className="flex flex-col items-center gap-4">
                  <div className="w-14 h-14 bg-[#111] flex items-center justify-center rounded-full border border-white/5">
                      <Mail className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h5 className="text-white uppercase text-[10px] tracking-widest font-bold mb-1">Email</h5>
                    <p className="text-sm text-gray-400">contato@flafsonbarbosa.adv.br</p>
                  </div>
               </div>
               <div className="flex flex-col items-center gap-4">
                  <div className="w-14 h-14 bg-[#111] flex items-center justify-center rounded-full border border-white/5">
                      <MapPin className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h5 className="text-white uppercase text-[10px] tracking-widest font-bold mb-1">Localização</h5>
                    <p className="text-sm text-gray-400">Rio de Janeiro, RJ</p>
                  </div>
               </div>
            </div>
            
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://api.whatsapp.com/send/?phone=5521991735421"
              target="_blank"
              className="bg-gold text-black px-16 py-6 rounded-sm text-sm uppercase tracking-[0.2em] font-bold inline-flex items-center gap-4 shadow-[0_0_30px_rgba(197,160,40,0.3)] transition-all"
            >
              Fale com um advogado agora
              <MessageCircle className="w-5 h-5" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 bg-black border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-20 items-center mb-20">
             <div className="flex flex-col gap-6">
                <img 
                  src="/logo-full.png" 
                  alt="Flafson Barbosa Advocacia" 
                  className="w-64 grayscale brightness-125 mb-4"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const div = document.createElement('div');
                    div.className = 'flex flex-col gap-1';
                    div.innerHTML = `
                      <span class="text-xl font-display font-bold text-white tracking-[0.2em]">FLAFSON BARBOSA</span>
                      <span class="text-[9px] text-gold tracking-[0.4em] uppercase font-bold">Advocacia de Prestígio</span>
                    `;
                    e.currentTarget.parentElement?.appendChild(div);
                  }}
                />
                <p className="text-gray-500 text-sm font-serif italic max-w-xs leading-relaxed opacity-70">
                  Comprometidos com a excelência jurídica e a defesa intransigente dos direitos de nossos clientes.
                </p>
             </div>
             
             <div className="flex flex-col gap-2 items-center lg:items-start">
               <h5 className="text-gold uppercase text-[10px] tracking-[0.4em] font-bold mb-6">Navegação</h5>
               <div className="grid grid-cols-2 gap-x-16 gap-y-4">
                  {navLinks.map(link => (
                    <a key={link.name} href={link.href} className="text-xs text-gray-400 hover:text-gold transition-colors">{link.name}</a>
                  ))}
               </div>
             </div>

             <div className="text-center lg:text-right">
                <h5 className="text-gold uppercase text-[10px] tracking-[0.4em] font-bold mb-6">Contatos Oficiais</h5>
                <p className="text-gray-400 text-sm mb-2 font-display italic">contato@flafsonbarbosa.adv.br</p>
                <p className="text-gray-400 text-sm font-display italic tracking-widest">(21) 99173-5421</p>
             </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
              <p className="text-gray-600 text-[10px] uppercase tracking-[0.2em] font-bold">
                © 2025 Dr. Flafson Barbosa Advocacia. Todos os direitos reservados.
              </p>
              <div className="flex gap-8">
                 <a href="#" className="text-[9px] text-gray-600 uppercase tracking-widest hover:text-gold transition-colors">Termos de Uso</a>
                 <a href="#" className="text-[9px] text-gray-600 uppercase tracking-widest hover:text-gold transition-colors">Privacidade</a>
              </div>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-10 right-10 z-[100] flex flex-col gap-4">
        <motion.a 
          whileHover={{ scale: 1.1 }}
          href="https://www.instagram.com/drflafsonbarbosa?igsh=MWE3OWI0Zm1ueGFyaQ==" 
          target="_blank"
          className="w-14 h-14 bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] rounded-full flex items-center justify-center shadow-lg text-white"
        >
          <Instagram />
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.1 }}
          href="https://api.whatsapp.com/send/?phone=5521991735421" 
          target="_blank"
          className="w-14 h-14 bg-green-550 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg text-white"
        >
          <MessageCircle />
        </motion.a>
      </div>
    </div>
  );
}
