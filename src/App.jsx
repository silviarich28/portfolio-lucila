import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, ArrowRight, Briefcase, Sparkles, BarChart3, Users, Target, Database, ChevronRight, Menu, X, Phone } from "lucide-react";

const NAV = [
  { id: "sobre", label: "Sobre" },
  { id: "experiencia", label: "Experiência" },
  { id: "projetos", label: "Projetos" },
  { id: "resultados", label: "Resultados" },
  { id: "habilidades", label: "Habilidades" },
  { id: "depoimentos", label: "Depoimentos" },
  { id: "contato", label: "Contato" },
];

const EXPERIENCIAS = [
  {
    cargo: "Especialista em CRM & Estratégia",
    empresa: "CVP / Elo",
    periodo: "2023 — Atual",
    pontos: [
      "Liderança em iniciativas de CRM omnicanal e jornadas automatizadas",
      "Integração entre Marketing, CX e TI com foco em resultados",
      "Análises de performance, segmentação por personas e ciclo de vida",
    ],
  },
  {
    cargo: "Marketing & Relacionamento",
    empresa: "Projetos diversos",
    periodo: "2019 — 2023",
    pontos: [
      "Planejamento de campanhas e operações de comunicação",
      "Otimização de cadastros válidos e entregabilidade",
      "Gestão de stakeholders e rituais com squads",
    ],
  },
];

const PROJETOS = [
  {
    titulo: "Revitalização da Jornada Vida",
    resumo:
      "Redesenho completo das comunicações de ciclo de vida, ampliando volume de clientes impactados e cadastros válidos.",
    pilares: ["Lifecycle", "Entregabilidade", "Growth"],
  },
  {
    titulo: "Painel de Resultados CRM",
    resumo:
      "Dashboard de KPIs integrando Marketing Cloud, bases internas e visualização executiva.",
    pilares: ["Dados", "KPIs", "Decisão"],
  },
  {
    titulo: "Campanhas Integradas Elo",
    resumo:
      "Estratégia segmentada por personas, aumentando engajamento e conversão em jornadas.",
    pilares: ["Segmentação", "Personas", "Conversão"],
  },
];

const RESULTADOS = [
  { label: "Clientes impactados", valor: "+1M" },
  { label: "Aumento de engajamento", valor: "+35%" },
  { label: "Campanhas entregues", valor: "+20" },
  { label: "Squads em parceria", valor: "+10" },
];

const HABILIDADES = [
  "Salesforce Marketing Cloud",
  "Estratégia de CRM",
  "Automação de Jornadas",
  "Data & Analytics",
  "Power BI / Excel",
  "Gestão de Projetos",
  "Comunicação Executiva",
  "Marketing Cloud Account Engagement (Pardot)",
  "SQL / ETL Básico",
  "Design de Experimentos (A/B/n)",
];

const DEPOIMENTOS = [
  {
    nome: "Mary – Gerente Executiva de CRM",
    texto:
      "Lucila é extremamente estratégica e colaborativa. Transforma dados em ações de alto impacto.",
  },
  {
    nome: "Keise – Coord. de Estratégia",
    texto:
      "Alia sensibilidade com precisão técnica. Trabalhar com ela é sinônimo de resultado.",
  },
  {
    nome: "Carlos – Diretor de Marketing Digital",
    texto:
      "A capacidade da Lucila de unir dados, tecnologia e experiência do cliente é impressionante.",
  },
  {
    nome: "Ana – Head de Customer Experience",
    texto:
      "Lucila tem uma visão única sobre CRM omnicanal. Ela sabe criar conexões genuínas entre marca e cliente.",
  },
  {
    nome: "Roberto – Gerente de Produto",
    texto:
      "Profissional dedicada e sempre disposta a compartilhar conhecimento. A Lucila eleva o nível de todos ao seu redor.",
  },
  {
    nome: "Patricia – Coord. de Operações",
    texto:
      "A atenção aos detalhes e o foco em resultados da Lucila são excepcionais. Ela transforma desafios complexos em soluções elegantes.",
  },
];

function Container({ id, className = "", children }) {
  return (
    <section id={id} className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24 md:scroll-mt-28 ${className}`}>{children}</section>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerEl = document.getElementById('app-header');
      const headerOffset = headerEl?.offsetHeight ?? 80;
      const y = element.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <div id="app-header" className="fixed top-0 inset-x-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 border-b shadow-sm">
      <Container className="py-3 flex items-center justify-between">
        <a href="#hero" onClick={(e) => { e.preventDefault(); scrollTo('hero'); }} className="font-semibold tracking-tight text-slate-900 text-xl">
          Lucila Manso
        </a>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {NAV.map((item) => (
            <a 
              key={item.id} 
              href={`#${item.id}`} 
              onClick={(e) => { e.preventDefault(); scrollTo(item.id); }}
              className="text-slate-600 hover:text-slate-900 transition"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={(e) => { e.preventDefault(); scrollTo('contato'); }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 transition"
          >
            Falar com Lucila <ArrowRight size={16} />
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-slate-900 hover:text-slate-600 transition"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {/* Mobile Navigation */}
      <motion.div
        initial={false}
        animate={menuOpen ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
        transition={{ duration: 0.2 }}
        className="md:hidden overflow-hidden bg-white/95 backdrop-blur border-b"
      >
        <nav className="px-4 py-4 space-y-3">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => { 
                e.preventDefault(); 
                setMenuOpen(false);
                setTimeout(() => scrollTo(item.id), 220);
              }}
              className="block py-2 text-slate-600 hover:text-slate-900 transition font-medium"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={(e) => { 
              e.preventDefault(); 
              setMenuOpen(false);
              setTimeout(() => scrollTo('contato'), 220);
            }}
            className="flex items-center gap-2 rounded-full px-4 py-3 bg-slate-900 text-white hover:bg-slate-800 transition w-full justify-center mt-2"
          >
            Falar com Lucila <ArrowRight size={16} />
          </a>
        </nav>
      </motion.div>
    </div>
  );
}

function Hero() {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const y = element.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div id="hero" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-100 via-violet-100 to-white" />
      <Container className="pt-28 md:pt-36 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-10 items-center"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="inline-flex items-center gap-2 rounded-full bg-white border px-3 py-1 text-xs text-slate-600 shadow-sm mb-4"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Sparkles size={14} />
              </motion.div>
              Portfólio • Marketing, CRM & Estratégia
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900"
            >
              Especialista em Marketing, CRM & Estratégia de Relacionamento
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-4 text-lg text-slate-600 max-w-prose"
            >
              Transformo dados e estratégias em conexões reais entre marcas e pessoas – com foco em crescimento, experiência e performance.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#projetos" 
                onClick={(e) => { e.preventDefault(); scrollTo('projetos'); }}
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 bg-slate-900 text-white hover:bg-slate-800 transition"
              >
                Ver Projetos <ChevronRight size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contato" 
                onClick={(e) => { e.preventDefault(); scrollTo('contato'); }}
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 bg-white border hover:bg-slate-50 transition"
              >
                E-mail <Mail size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/551199603510"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 bg-white border hover:bg-slate-50 transition"
              >
                WhatsApp <Phone size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://br.linkedin.com/in/lucila-manso-4a37b2bb"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 bg-white border hover:bg-slate-50 transition"
              >
                LinkedIn <Linkedin size={18} />
              </motion.a>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02, rotate: 1 }}
              transition={{ duration: 0.3 }}
              className="aspect-[4/3] rounded-3xl bg-white shadow-xl border overflow-hidden"
            >
              <div className="h-full w-full bg-gradient-to-br from-indigo-200 via-violet-200 to-white flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-center p-8"
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="mx-auto w-24 h-24 rounded-full bg-white/80 border shadow flex items-center justify-center mb-4"
                  >
                    <Users size={32} />
                  </motion.div>
                  <p className="text-slate-700 font-medium">Portfólio profissional de</p>
                  <p className="text-2xl font-semibold text-slate-900">Lucila Manso</p>
                  <p className="text-slate-600 mt-2">Marketing • CRM • Estratégia</p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>
    </div>
  );
}

function Sobre() {
  const cards = [
    { icon: BarChart3, title: "Orientada a resultados", desc: "KPIs claros, análises acionáveis e foco em conversão/retenção." },
    { icon: Database, title: "Data-driven", desc: "Uso de dados para segmentação, personalização e decisões estratégicas." },
    { icon: Briefcase, title: "Execução com governança", desc: "Gestão de stakeholders, ritos e compliance em ambientes complexos." },
  ];

  return (
    <Container id="sobre" className="py-16">
      <div className="grid md:grid-cols-12 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-5"
        >
          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl border bg-white shadow p-6"
          >
            <div className="flex items-center gap-3 text-slate-700 font-semibold">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Target size={18} />
              </motion.div>
              Sobre Mim
            </div>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Sou especialista em marketing e CRM, com trajetória construída na criação de estratégias que conectam marcas aos clientes de forma
              inteligente e mensurável. Minha atuação une análise de dados, tecnologia e empatia – sempre com foco em performance e experiência do cliente.
            </p>
            <ul className="mt-4 text-slate-600 space-y-2 list-disc list-inside">
              <li>Lifecycle e fidelização</li>
              <li>Jornadas omnicanal e automações</li>
              <li>Orquestração entre times (Marketing, CX e TI)</li>
            </ul>
          </motion.div>
        </motion.div>
        <div className="md:col-span-7 grid gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.05, x: 5 }}
              className="rounded-2xl border bg-white p-5 shadow-sm flex items-start gap-3 cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <card.icon className="mt-1" size={24} />
              </motion.div>
              <div>
                <p className="font-semibold text-slate-900">{card.title}</p>
                <p className="text-slate-600">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Container>
  );
}

function Experiencia() {
  return (
    <Container id="experiencia" className="py-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-2xl md:text-3xl font-bold text-slate-900 mb-8"
      >
        Experiência
      </motion.h2>
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-slate-200" />
        <div className="space-y-10">
          {EXPERIENCIAS.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className={`relative md:grid md:grid-cols-2 gap-10 items-start`}
            >
              <div className={`md:col-span-1 ${idx % 2 === 0 ? "md:order-1" : "md:order-2"}`}>
                <motion.div
                  whileHover={{ scale: 1.03, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border bg-white p-6 shadow-sm"
                >
                  <div className="text-sm text-slate-500">{exp.periodo}</div>
                  <div className="mt-1 font-semibold text-slate-900">{exp.cargo}</div>
                  <div className="text-slate-600">{exp.empresa}</div>
                  <ul className="mt-4 space-y-2 text-slate-600 list-disc list-inside">
                    {exp.pontos.map((p, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: (idx * 0.2) + (i * 0.1) }}
                      >
                        {p}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
              <div className={`hidden md:block md:col-span-1 ${idx % 2 === 0 ? "md:order-2" : "md:order-1"}`}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </Container>
  );
}

function Projetos() {
  return (
    <Container id="projetos" className="py-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-2xl md:text-3xl font-bold text-slate-900 mb-8"
      >
        Projetos
      </motion.h2>
      <div className="grid md:grid-cols-3 gap-6">
        {PROJETOS.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.1, type: "spring", stiffness: 100 }}
            whileHover={{ scale: 1.05, y: -10, rotateY: 5 }}
            className="group rounded-2xl border bg-white p-6 shadow-sm hover:shadow-xl transition cursor-pointer"
          >
            <motion.div
              whileHover={{ x: 5 }}
              className="font-semibold text-slate-900"
            >
              {p.titulo}
            </motion.div>
            <p className="mt-2 text-slate-600 leading-relaxed">{p.resumo}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.pilares.map((tag, t) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: (i * 0.1) + (t * 0.1) }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="text-xs rounded-full border bg-slate-50 px-2.5 py-1 text-slate-700 cursor-pointer"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Container>
  );
}

function Resultados() {
  const [countersVisible, setCountersVisible] = React.useState(false);

  return (
    <Container id="resultados" className="py-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-2xl md:text-3xl font-bold text-slate-900 mb-8"
      >
        Resultados & Impacto
      </motion.h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {RESULTADOS.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ 
              duration: 0.6, 
              delay: i * 0.1,
              type: "spring",
              stiffness: 100
            }}
            whileHover={{ scale: 1.1, rotate: 5, y: -10 }}
            onViewportEnter={() => setCountersVisible(true)}
            className="rounded-2xl border bg-white p-6 shadow-sm text-center cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={countersVisible ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.2, type: "spring", stiffness: 200 }}
              className="text-3xl font-bold text-slate-900"
            >
              {r.valor}
            </motion.div>
            <div className="text-sm text-slate-600 mt-1">{r.label}</div>
          </motion.div>
        ))}
      </div>
    </Container>
  );
}

function Habilidades() {
  return (
    <Container id="habilidades" className="py-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-2xl md:text-3xl font-bold text-slate-900 mb-8"
      >
        Habilidades & Ferramentas
      </motion.h2>
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {HABILIDADES.map((h, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.06 }}
            whileHover={{ y: -3, scale: 1.02 }}
            className="rounded-lg border bg-white px-4 py-3 text-slate-700 shadow-sm hover:shadow-md transition cursor-pointer"
          >
            {h}
          </motion.div>
        ))}
      </div>
    </Container>
  );
}

function Depoimentos() {
  return (
    <Container id="depoimentos" className="py-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-2xl md:text-3xl font-bold text-slate-900 mb-8"
      >
        Depoimentos
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-6">
        {DEPOIMENTOS.map((d, i) => (
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border bg-white p-6 shadow-sm"
          >
            <p className="text-slate-700 leading-relaxed">"{d.texto}"</p>
            <footer className="mt-4 text-sm text-slate-500">— {d.nome}</footer>
          </motion.blockquote>
        ))}
      </div>
    </Container>
  );
}

function Contato() {
  const [formData, setFormData] = React.useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = React.useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    const validEmail = /[^\s@]+@[^\s@]+\.[^\s@]+/.test(email);

    if (!name.trim() || !validEmail || !message.trim()) {
      setFeedback('Por favor, preencha todos os campos corretamente.');
      return;
    }

    setFeedback('Mensagem enviada! Obrigado pelo contato.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Container id="contato" className="py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border bg-white p-8 shadow"
      >
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl md:text-3xl font-bold text-slate-900"
        >
          Contato
        </motion.h2>
        <p className="mt-2 text-slate-600">Vamos conversar sobre oportunidades, projetos ou parcerias.</p>
        <form onSubmit={handleSubmit} className="mt-6 grid md:grid-cols-2 gap-4">
          <motion.input
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileFocus={{ scale: 1.02, borderColor: "#0f172a" }}
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="rounded-xl border p-3 outline-none focus:ring-2 focus:ring-slate-900/20 transition" 
            placeholder="Nome" 
          />
          <motion.input
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileFocus={{ scale: 1.02, borderColor: "#0f172a" }}
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="rounded-xl border p-3 outline-none focus:ring-2 focus:ring-slate-900/20 transition" 
            placeholder="E-mail" 
          />
          <motion.textarea
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileFocus={{ scale: 1.02, borderColor: "#0f172a" }}
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="md:col-span-2 rounded-xl border p-3 h-32 outline-none focus:ring-2 focus:ring-slate-900/20 transition" 
            placeholder="Mensagem" 
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-2 flex flex-wrap gap-3 items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 bg-slate-900 text-white hover:bg-slate-800 transition"
            >
              Enviar mensagem <ArrowRight size={18} />
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:lucila_manso@hotmail.com"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 bg-white border hover:bg-slate-50 transition"
            >
              <Mail size={18} /> lucila_manso@hotmail.com
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://br.linkedin.com/in/lucila-manso-4a37b2bb"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 bg-white border hover:bg-slate-50 transition"
            >
              <Linkedin size={18} /> LinkedIn
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/551199603510"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 bg-white border hover:bg-slate-50 transition"
            >
              <Phone size={18} /> WhatsApp
            </motion.a>
          </motion.div>
          {feedback && (
            <motion.p
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`md:col-span-2 text-sm ${feedback.includes('Por favor') ? 'text-red-600' : 'text-green-600'}`}
            >
              {feedback}
            </motion.p>
          )}
        </form>
      </motion.div>
    </Container>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t bg-white">
      <Container className="text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Lucila Manso — Marketing, CRM & Estratégia
      </Container>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Sobre />
        <Experiencia />
        <Projetos />
        <Resultados />
        <Habilidades />
        <Depoimentos />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}
