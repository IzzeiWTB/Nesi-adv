"use client";

import Image from "next/image";
import {
  ArrowRight,
  Award,
  BookOpenText,
  BriefcaseBusiness,
  Building2,
  Camera,
  Check,
  FileText,
  Landmark,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Scale,
  ShieldCheck,
  Target,
  UserRoundCheck,
  UsersRound,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const phoneDisplay = "(21) 2203-1360";
const whatsappUrl =
  "https://wa.me/552122031360?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20do%20meu%20caso.";
const mapsUrl = "https://maps.app.goo.gl/1XycTqm6ZWcUiTGo6?g_st=ac";
const instagramUrl = "https://www.instagram.com/nesiadvogados/";

type PracticeArea = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  details: string[];
};

type Article = {
  id: string;
  title: string;
  category: string;
  practiceAreaId: string;
  summary: string;
  content: string;
  image: string;
  readTime: string;
  date: string;
};

type IconText = [string, string, LucideIcon];
type IconLabel = [string, LucideIcon];

const practiceAreas: PracticeArea[] = [
  {
    id: "imobiliario",
    title: "Direito Imobiliario",
    description: "Compra e venda, incorporacoes, condominios, locacoes, leiloes e retomada de imoveis.",
    icon: Building2,
    details: [
      "Compra e Venda de Imóveis: Assessoria completa em negócios imobiliários, minutas de escrituras e constituição de direitos reais.",
      "Incorporação e Construção: Estruturação jurídica segura de empreendimentos, loteamentos e convenções de condomínio.",
      "Condomínios e Associações de Moradores: Assessoria a síndicos e gestores, regimentos internos e cobrança de inadimplência.",
      "Locações de Imóveis: Ações de despejo, renovatórias, revisionais de aluguel e elaboração de contratos seguros.",
      "Leilões Públicos: Assessoramento na arrematação de imóveis, análise de riscos jurídicos/financeiros e imissão na posse."
    ]
  },
  {
    id: "empresarial",
    title: "Direito Empresarial",
    description: "Apoio preventivo e contencioso para empresas, socios, contratos e operacoes comerciais.",
    icon: BriefcaseBusiness,
    details: [
      "Direito Societário: Constituição de empresas, reestruturação societária, acordo de acionistas e planejamento sucessório empresarial.",
      "Contratos Comerciais: Elaboração e revisão de contratos nacionais e internacionais de fornecimento, engenharia e seguros.",
      "Planejamento Estratégico: Avaliação preventiva de passivos comerciais e estruturação de marcos regulatórios.",
      "Mediação e Arbitragem: Resolução alternativa de conflitos comerciais para evitar processos judiciais demorados."
    ]
  },
  {
    id: "civil",
    title: "Direito Civil",
    description: "Contratos, obrigacoes, responsabilidade civil, familia e sucessoes.",
    icon: FileText,
    details: [
      "Direito das Obrigações: Elaboração de instrumentos contratuais civis e assessoria jurídica em obrigações de fazer/dar.",
      "Responsabilidade Civil: Ações de reparação e indenização por danos materiais, morais, estéticos e lucros cessantes.",
      "Direito de Família: Divórcio consensual ou litigioso, pacto antenupcial, guarda de menores, visitas e pensão alimentícia.",
      "Direito das Sucessões: Elaboração de testamentos, planejamento sucessório familiar, inventários judiciais e extrajudiciais."
    ]
  },
  {
    id: "tributario-administrativo",
    title: "Tributario e Administrativo",
    description: "Orientacao fiscal, procedimentos administrativos, licitacoes e relacoes publicas.",
    icon: Landmark,
    details: [
      "Direito Tributário: Planejamento tributário focado na redução de impostos e auditoria preventiva de procedimentos fiscais.",
      "Contencioso Fiscal: Defesas administrativas e judiciais contra autuações e cobranças tributárias indevidas.",
      "Direito Administrativo: Negociação, elaboração e análise de risco em contratos públicos e assessoria em licitações.",
      "Atuação Regulatória: Representação em processos administrativos junto ao DETRAN/RJ e demais autarquias públicas."
    ]
  },
];

const advantages: IconText[] = [
  ["Atendimento personalizado", "Solucoes juridicas sob medida para cada cliente.", UsersRound],
  ["Estrategia e resultados", "Atuacao preventiva e contenciosa com foco no caso concreto.", Target],
  ["Transparencia e confianca", "Relacoes pautadas por etica, clareza e comprometimento.", ShieldCheck],
  ["Experiencia e excelencia", "Advocacia consolidada, moderna e em constante evolucao.", Scale],
];

const reasons: IconLabel[] = [
  ["Atendimento humanizado", UsersRound],
  ["Solucoes estrategicas", Target],
  ["Transparencia total", ShieldCheck],
  ["Agilidade e eficiencia", Zap],
  ["Experiencia consolidada", Award],
  ["Compromisso com resultados", Check],
];

const attorneys = [
  {
    name: "Francisco Padilha Nesi",
    role: "Socio fundador",
    bio: "Advogado formado em 1978, com experiencia em Direito Imobiliario, Civil, Empresarial e Trabalhista.",
    tag: "Desde 1978",
  },
  {
    name: "Francisco Guimaraes Nesi",
    role: "Socio",
    bio: "Pos-graduado pela EMERJ e especializado em Direito Imobiliario pela ABAMI.",
    tag: "OAB/RJ desde 2005",
  },
  {
    name: "Leandro Souza de Morais",
    role: "Advogado",
    bio: "Pos-graduado em Direito Publico e Tributario pela Universidade Candido Mendes.",
    tag: "OAB/RJ desde 2010",
  },
  {
    name: "Pedro Luiz Saraiva Rodrigues",
    role: "Advogado",
    bio: "Especializado em Direito Imobiliario, Registral e Notarial, Consumidor, Publico e Privado.",
    tag: "OAB/RJ desde 2007",
  },
];

const articles: Article[] = [
  {
    id: "reforma-tributaria",
    title: "Reforma Tributária: o que muda para empresas e empreendedores",
    category: "Tributário",
    practiceAreaId: "tributario-administrativo",
    summary: "Entenda os impactos das novas diretrizes fiscais e como adequar o planejamento da sua empresa.",
    content: "A Reforma Tributária traz profundas mudanças na estrutura de impostos no Brasil. A unificação de tributos federais, estaduais e municipais sob a forma de novos impostos (como o IBS e a CBS) visa simplificar a arrecadação, mas também exige um período de transição que requer atenção redobrada das lideranças corporativas.\n\nPara as empresas, é essencial revisar desde já as planilhas de custos e a cadeia de fornecedores, uma vez que alíquotas diferenciadas e regimes específicos serão aplicados a determinados setores. Ajustes operacionais no faturamento e parametrização fiscal precisarão ser revistos.\n\nA assessoria jurídica preventiva desempenha papel central nesse cenário, permitindo que a empresa ajuste seus planejamentos tributários antes que as novas regras entrem plenamente em vigor, reduzindo custos operacionais e evitando autuações desnecessárias durante a transição regulatória.",
    image: "/visual-office.webp",
    readTime: "4 min de leitura",
    date: "20 de Maio de 2024"
  },
  {
    id: "planejamento-sucessorio",
    title: "Planejamento sucessório: proteção patrimonial e segurança familiar",
    category: "Sucessões",
    practiceAreaId: "civil",
    summary: "Como organizar a transmissão de bens de forma preventiva, reduzindo custos tributários e conflitos familiares.",
    content: "O planejamento sucessório é um conjunto de estratégias jurídicas que visa organizar a transferência de patrimônio de uma pessoa ainda em vida para seus herdeiros. Realizar esse processo de forma preventiva reduz significativamente a incidência de ITCMD (imposto de transmissão) e evita processos de inventário longos e desgastantes.\n\nFerramentas como a constituição de holdings familiares, doações com reserva de usufruto, testamentos bem estruturados e previdência privada permitem que a transição ocorra de forma pacífica e planejada. Isso é especialmente importante em empresas familiares, onde a transição da gestão pode afetar a saúde financeira do negócio.\n\nA orientação jurídica personalizada assegura que a vontade do patriarca ou matriarca seja cumprida dentro da legalidade, blindando os ativos familiares e garantindo a harmonia e o sustento de todas as gerações futuras.",
    image: "/visual-lady-justice.webp",
    readTime: "5 min de leitura",
    date: "15 de Maio de 2024"
  },
  {
    id: "contratos-empresariais",
    title: "Contratos empresariais: boas práticas para evitar litígios",
    category: "Empresarial",
    practiceAreaId: "empresarial",
    summary: "Dicas fundamentais na elaboração de contratos comerciais para mitigar riscos e blindar as operações da empresa.",
    content: "Contratos empresariais mal redigidos ou informais são uma das principais fontes de disputas no judiciário brasileiro. Para evitar litígios custosos e preservar a saúde financeira e comercial do negócio, as empresas devem adotar boas práticas de governança contratual.\n\nIsso inclui a delimitação exata do objeto do contrato, das obrigações de cada parte e das metas de entrega. Regras precisas para rescisão unilateral e bilateral, prazos detalhados e penalidades claras para atrasos e descumprimentos trazem estabilidade jurídica ao negócio.\n\nAlém disso, a inserção de cláusulas de resolução alternativa de conflitos, como mediação e arbitragem, pode acelerar a solução de eventuais divergências de forma confidencial. Contar com uma assessoria técnica especializada na elaboração e revisão desses instrumentos é essencial para blindar juridicamente as transações cotidianas.",
    image: "/visual-hero-building.webp",
    readTime: "3 min de leitura",
    date: "10 de Maio de 2024"
  },
  {
    id: "compra-venda-imoveis",
    title: "Compra e venda de imóveis: cuidados essenciais na due diligence",
    category: "Imobiliário",
    practiceAreaId: "imobiliario",
    summary: "Os passos vitais para garantir uma aquisição imobiliária segura, livre de dívidas e pendências judiciais.",
    content: "A compra de um imóvel envolve altos valores e, portanto, exige uma análise rigorosa de riscos conhecida como due diligence imobiliária. Antes de qualquer assinatura ou transferência de sinal, deve-se realizar uma investigação completa.\n\nEssa auditoria consiste em extrair a certidão de ônus reais atualizada para verificar a existência de gravames, hipotecas, penhoras ou alienações fiduciárias. Igualmente importante é analisar a regularidade fiscal do imóvel e dos vendedores, emitindo certidões negativas de ações cíveis, trabalhistas, federais e tributárias.\n\nA presença de ações judiciais contra o vendedor pode comprometer a transação caso a venda seja considerada fraude à execução. Um parecer jurídico prévio detalha todos os riscos envolvidos e protege o comprador de perder o patrimônio e os recursos investidos.",
    image: "/visual-hero-building.webp",
    readTime: "4 min de leitura",
    date: "05 de Maio de 2024"
  },
  {
    id: "condominios-conflitos",
    title: "Condomínios: prevenção e resolução de conflitos internos",
    category: "Imobiliário",
    practiceAreaId: "imobiliario",
    summary: "Como a adequação de convenções e regimentos internos assegura uma convivência pacífica e gestão jurídica segura.",
    content: "A convivência coletiva em condomínios é um terreno fértil para desentendimentos que envolvem barulho, vagas de garagem, obras, uso de áreas comuns e inadimplência. A melhor forma de prevenir essas disputas é manter a Convenção Condominial e o Regimento Interno atualizados e alinhados com o Código Civil.\n\nRegras claras, justas e proporcionais evitam decisões arbitrárias do síndico e trazem segurança legal para as penalidades aplicadas. Além disso, quando ocorrem conflitos entre moradores, a mediação amigável e as notificações extrajudiciais bem redigidas devem anteceder qualquer medida judicial, poupando tempo e preservando a boa convivência social.\n\nA assessoria jurídica preventiva auxilia síndicos e administradoras na redação dessas normas, na cobrança amigável de inadimplência e na condução legal de assembleias importantes.",
    image: "/visual-lady-justice.webp",
    readTime: "4 min de leitura",
    date: "28 de Abril de 2024"
  }
];

const triageQuestions = [
  {
    question: "Qual area mais se aproxima do seu problema?",
    options: ["Imobiliario", "Civil/Contratos", "Empresarial", "Trabalhista", "Familia/Sucessoes"],
  },
  {
    question: "O assunto tem prazo ou audiencia marcada?",
    options: ["Sim, e urgente", "Ainda nao", "Nao sei informar"],
  },
  {
    question: "Voce prefere o primeiro contato por telefone ou WhatsApp?",
    options: ["WhatsApp", "Telefone"],
  },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cookieVisible, setCookieVisible] = useState(true);
  const [formSent, setFormSent] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [triageStep, setTriageStep] = useState(0);
  const [triageAnswers, setTriageAnswers] = useState<string[]>([]);
  const [selectedArea, setSelectedArea] = useState<PracticeArea | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const currentQuestion = triageQuestions[triageStep];
  const triageComplete = triageStep >= triageQuestions.length;
  const triageSummary = useMemo(() => triageAnswers.filter(Boolean).join(" | "), [triageAnswers]);

  function handleLeadSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormSent(true);
  }

  function answerTriage(answer: string) {
    setTriageAnswers((answers) => [...answers, answer]);
    setTriageStep((step) => step + 1);
  }

  const navItems = [
    ["Home", "#inicio"],
    ["Sobre", "#sobre"],
    ["Areas", "#areas"],
    ["Equipe", "#equipe"],
    ["Conteudos", "#conteudos"],
    ["Contato", "#contato"],
  ];

  return (
    <main className="min-h-screen bg-[#f5f2eb] text-[#1a1a1a]">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#0f0f10]/88 text-white backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#inicio" className="flex items-center gap-3" aria-label="Nesi Advogados">
            <span className="relative h-12 w-12 overflow-hidden rounded bg-black">
              <Image src="/nesi-logo.png" alt="" fill sizes="48px" className="object-cover" priority />
            </span>
            <span className="font-serif text-2xl tracking-[0.08em] text-[#c8a46c]">NESI</span>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-bold uppercase tracking-[0.12em] text-white/72 lg:flex">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className="border-b border-transparent py-2 transition hover:border-[#c8a46c] hover:text-white">
                {label}
              </a>
            ))}
          </nav>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden h-11 items-center gap-2 rounded border border-[#c8a46c]/70 px-4 text-xs font-bold uppercase tracking-[0.12em] text-[#c8a46c] transition hover:bg-[#c8a46c] hover:text-black md:inline-flex"
          >
            Contato
            <ArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-white/15 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Abrir menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#0f0f10] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map(([label, href]) => (
                <a key={href} href={href} className="rounded px-2 py-3 text-sm font-semibold uppercase tracking-[0.1em]" onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <section id="inicio" className="relative min-h-svh overflow-hidden bg-[#0f0f10] pt-20 text-white">
        <Image
          src="/visual-hero-building.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-58"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,15,16,.96)_0%,rgba(15,15,16,.82)_38%,rgba(15,15,16,.24)_100%)]" />
        <div className="relative mx-auto grid min-h-[calc(100svh-80px)] max-w-7xl items-center px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-[#c8a46c]">
              Advocacia estrategica
              <span className="h-px w-24 bg-[#c8a46c]" />
            </div>
            <h1 className="font-serif text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">
              Seguranca juridica para proteger o que realmente <span className="text-[#c8a46c]">importa.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/74 sm:text-lg">
              Atuacao tecnica, estrategica e personalizada para pessoas e empresas que buscam solucoes juridicas eficientes e resultados reais.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-3 rounded bg-[#0f0f10] px-6 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-2xl ring-1 ring-white/15 transition hover:bg-[#c8a46c] hover:text-black"
              >
                Falar com um advogado
                <ArrowRight className="h-4 w-4 text-[#c8a46c]" />
              </a>
              <a
                href="#sobre"
                className="inline-flex h-12 items-center justify-center gap-3 rounded px-2 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:text-[#c8a46c]"
              >
                Conheca o escritorio
                <ArrowRight className="h-4 w-4 text-[#c8a46c]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#111111] text-white">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#c8a46c]/30 px-4 sm:px-6 md:grid-cols-4 md:divide-x md:divide-y-0 lg:px-8">
          {advantages.map(([title, text, Icon]) => (
            <div key={title as string} className="px-4 py-10 text-center">
              <Icon className="mx-auto h-10 w-10 text-[#c8a46c]" />
              <h2 className="mt-5 text-sm font-bold uppercase tracking-[0.08em]">{title}</h2>
              <p className="mx-auto mt-3 max-w-48 text-sm leading-6 text-white/62">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="sobre" className="bg-[#f7f5ef]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
          <div className="self-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c8a46c]">Sobre o escritorio</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Excelencia. Estrategia. Compromisso.
            </h2>
            <div className="mt-6 h-px w-16 bg-[#c8a46c]" />
            <p className="mt-6 text-lg leading-8 text-[#5f5b55]">
              O Nesi Advogados Associados atua desde 1996 com atendimento individualizado,
              rigor tecnico e contato direto com os profissionais responsaveis pela carteira do cliente.
            </p>
            <p className="mt-4 leading-8 text-[#5f5b55]">
              A banca atende pessoas fisicas e empresas em demandas consultivas e contenciosas,
              combinando agilidade, precisao e custos operacionais adequados.
            </p>
            <a href="#areas" className="mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#9b753d]">
              Saiba mais
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="relative min-h-[440px] overflow-hidden rounded bg-[#111]">
            <Image src="/visual-office.webp" alt="Ambiente de escritorio Nesi Advogados" fill sizes="(max-width: 1024px) 100vw, 620px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-8 left-8 text-[#c8a46c]">
              <div className="font-serif text-5xl tracking-[0.08em]">NESI</div>
              <div className="mt-1 text-xs uppercase tracking-[0.36em]">Advogados</div>
            </div>
          </div>
        </div>
      </section>

      <section id="areas" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-4">
                <h2 className="text-sm font-bold uppercase tracking-[0.14em]">Areas de atuacao</h2>
                <span className="h-px w-20 bg-[#c8a46c]" />
              </div>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-[#5f5b55]">
                Solucoes juridicas completas para prevencao, negociacao e contencioso. Clique em uma area para ver mais detalhes.
              </p>
            </div>
            <a href="#contato" className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#9b753d] hover:text-[#c8a46c] transition">
              Falar com um advogado
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {practiceAreas.map((area) => {
              const Icon = area.icon;
              return (
                <article
                  key={area.id}
                  onClick={() => setSelectedArea(area)}
                  className="group rounded border border-black/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <Icon className="h-10 w-10 text-[#c8a46c]" />
                    <h3 className="mt-8 text-lg font-bold uppercase leading-6">{area.title}</h3>
                    <p className="mt-4 min-h-24 text-sm leading-7 text-[#5f5b55]">{area.description}</p>
                  </div>
                  <button
                    type="button"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#9b753d] group-hover:text-[#c8a46c] transition cursor-pointer"
                  >
                    Ver detalhes
                    <ArrowRight className="h-4 w-4 text-[#c8a46c] transition group-hover:translate-x-1" />
                  </button>
                </article>
              );
            })}
          </div>

          <div className="my-16 h-px bg-black/10" id="conteudos" />

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-4">
                <h2 className="text-sm font-bold uppercase tracking-[0.14em]">Conteudos juridicos</h2>
                <span className="h-px w-20 bg-[#c8a46c]" />
              </div>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-[#5f5b55]">
                Artigos e informativos preparados pela nossa equipe para auxiliar na seguranca juridica do seu dia a dia.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article key={article.id} className="rounded border border-black/10 bg-white shadow-sm flex flex-col justify-between overflow-hidden transition hover:shadow-md">
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#111]">
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover grayscale hover:grayscale-0 transition duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#9b753d]">{article.category}</p>
                      <span className="text-[10px] text-zinc-400">{article.date}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold leading-7 text-[#1a1a1a] line-clamp-2">{article.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#5f5b55] line-clamp-3">{article.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#9b753d] hover:text-[#c8a46c] transition cursor-pointer"
                  >
                    Leia mais
                    <ArrowRight className="h-4 w-4 text-[#c8a46c]" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f5ef]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[.95fr_1.05fr] lg:px-8">
          <div>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">Por que escolher a Nesi Advogados?</h2>
            <div className="mt-6 h-px w-16 bg-[#c8a46c]" />
            <div className="mt-10 grid grid-cols-2 gap-px bg-black/10">
              {reasons.map(([label, Icon]) => (
                <div key={label as string} className="bg-[#f7f5ef] p-6 text-center">
                  <Icon className="mx-auto h-8 w-8 text-[#c8a46c]" />
                  <p className="mt-4 text-sm font-semibold">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[540px] overflow-hidden rounded bg-[#111]">
            <Image src="/visual-lady-justice.webp" alt="Simbolo de justica" fill sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute bottom-8 left-8 max-w-sm text-white">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c8a46c]">Advocacia estrategica</p>
              <p className="mt-3 text-2xl font-semibold">Tecnica juridica com clareza para decisoes importantes.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="equipe" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-4">
                <h2 className="text-sm font-bold uppercase tracking-[0.14em]">Nossa equipe</h2>
                <span className="h-px w-20 bg-[#c8a46c]" />
              </div>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-[#5f5b55]">
                Profissionais com trajetoria em direito imobiliario, civil, empresarial, tributario e contencioso.
              </p>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#5f5b55]">
              Numeros completos de inscricao na OAB podem ser adicionados quando enviados.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {attorneys.map((attorney) => (
              <article key={attorney.name} className="overflow-hidden rounded bg-[#101010] text-white shadow-sm">
                <div className="flex aspect-[4/4.4] items-center justify-center bg-gradient-to-b from-zinc-200 to-zinc-500">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#101010] font-serif text-3xl text-[#c8a46c]">
                    {attorney.name
                      .split(" ")
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join("")}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold uppercase">{attorney.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-[#c8a46c]">{attorney.tag}</p>
                  <p className="mt-1 text-sm text-white/70">{attorney.role}</p>
                  <p className="mt-4 text-sm leading-6 text-white/62">{attorney.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="bg-[#111] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
          <div>
            <div className="flex items-center gap-4 text-[#c8a46c]">
              <h2 className="text-sm font-bold uppercase tracking-[0.14em]">Fale conosco</h2>
              <span className="h-px w-20 bg-[#c8a46c]" />
            </div>
            <p className="mt-6 max-w-md text-lg leading-8 text-white/70">
              Estamos prontos para entender sua necessidade e indicar o melhor caminho juridico.
            </p>
            <div className="mt-8 space-y-5 text-sm">
              <a href="tel:+552122031360" className="flex items-center gap-4">
                <Phone className="h-5 w-5 text-[#c8a46c]" />
                {phoneDisplay}
              </a>
              <a href={instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4">
                <Camera className="h-5 w-5 text-[#c8a46c]" />
                @nesiadvogados
              </a>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 text-[#c8a46c]" />
                Avenida das Americas, 4200, bloco 04, grupo 201, Barra da Tijuca, Rio de Janeiro
              </a>
            </div>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-9 inline-flex h-12 items-center justify-center gap-3 rounded border border-[#c8a46c] px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#c8a46c] transition hover:bg-[#c8a46c] hover:text-black">
              Falar pelo WhatsApp
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>

          <form onSubmit={handleLeadSubmit} className="rounded border border-white/10 bg-white p-5 text-black shadow-2xl sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-bold">
                Nome
                <input className="h-12 w-full rounded border border-black/15 bg-white px-4 font-normal outline-none transition focus:border-[#c8a46c]" name="name" required />
              </label>
              <label className="space-y-2 text-sm font-bold">
                Telefone
                <input className="h-12 w-full rounded border border-black/15 bg-white px-4 font-normal outline-none transition focus:border-[#c8a46c]" name="phone" required />
              </label>
              <label className="space-y-2 text-sm font-bold sm:col-span-2">
                Area do problema
                <select className="h-12 w-full rounded border border-black/15 bg-white px-4 font-normal outline-none transition focus:border-[#c8a46c]" name="area" required defaultValue="">
                  <option value="" disabled>Selecione uma area</option>
                  <option>Imobiliario</option>
                  <option>Civil ou contratos</option>
                  <option>Empresarial</option>
                  <option>Consumidor</option>
                  <option>Tributario ou administrativo</option>
                  <option>Familia, sucessoes ou trabalho</option>
                </select>
              </label>
              <label className="space-y-2 text-sm font-bold sm:col-span-2">
                Resumo do caso
                <textarea className="min-h-32 w-full rounded border border-black/15 bg-white px-4 py-3 font-normal outline-none transition focus:border-[#c8a46c]" name="message" required />
              </label>
            </div>
            <label className="mt-5 flex gap-3 text-sm leading-6 text-[#5f5b55]">
              <input type="checkbox" required className="mt-1 h-4 w-4 accent-[#c8a46c]" />
              Autorizo o contato para retorno da solicitacao e tratamento dos dados conforme finalidade juridica indicada.
            </label>
            <button type="submit" className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded bg-[#111] px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#c8a46c] hover:text-black sm:w-auto">
              Enviar solicitacao
              <ArrowRight className="h-4 w-4" />
            </button>
            {formSent && (
              <p className="mt-4 rounded bg-[#f7f5ef] px-4 py-3 text-sm font-semibold text-[#856331]">
                Solicitacao registrada nesta interface. Para envio imediato, use o WhatsApp ou conecte este formulario a um webhook.
              </p>
            )}
          </form>
        </div>
        <iframe
          title="Mapa da Nesi Advogados Associados"
          className="h-[330px] w-full border-0 grayscale"
          loading="lazy"
          src="https://www.google.com/maps?q=Avenida%20das%20Americas%204200%20Bloco%2004%20grupo%20201%20Barra%20da%20Tijuca%20Rio%20de%20Janeiro&output=embed"
        />
      </section>

      <footer className="bg-[#0b0b0c] px-4 py-8 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-serif text-xl tracking-[0.12em] text-[#c8a46c]">NESI ADVOGADOS</div>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-white/55">
              CNPJ 08.306.501/0001-02. Conteudo informativo, sem promessa de resultado.
              Atendimento condicionado a analise de conflito de interesses e formalizacao profissional.
            </p>
          </div>
          <div className="flex gap-3">
            <a href={`${basePath}/nesi-apresentacao-visual.pdf`} target="_blank" rel="noreferrer" className="flex h-11 items-center gap-2 rounded border border-white/15 px-4 text-sm text-white/75">
              <BookOpenText className="h-4 w-4" />
              PDF
            </a>
            <a href={instagramUrl} target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center rounded border border-white/15" aria-label="Instagram">
              <Camera className="h-5 w-5" />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center rounded border border-white/15" aria-label="WhatsApp">
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#0f6b4f] text-white shadow-xl shadow-black/25 transition hover:bg-[#0b543e]"
        aria-label="Falar pelo WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      <div className="fixed bottom-24 right-5 z-50">
        {chatOpen && (
          <div className="mb-3 w-[min(360px,calc(100vw-40px))] rounded border border-black/10 bg-white p-4 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">Triagem inicial</p>
                <p className="mt-1 text-sm text-[#625d55]">Respostas ajudam a direcionar o primeiro contato.</p>
              </div>
              <button type="button" onClick={() => setChatOpen(false)} className="rounded p-1 hover:bg-black/5" aria-label="Fechar triagem">
                <X className="h-4 w-4" />
              </button>
            </div>
            {!triageComplete ? (
              <div className="mt-4">
                <p className="text-sm font-semibold">{currentQuestion.question}</p>
                <div className="mt-3 grid gap-2">
                  {currentQuestion.options.map((option) => (
                    <button key={option} type="button" onClick={() => answerTriage(option)} className="rounded border border-black/10 px-3 py-2 text-left text-sm transition hover:border-[#c8a46c] hover:bg-[#f7f5ef]">
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <div className="rounded bg-[#f7f5ef] p-3 text-sm text-[#625d55]">{triageSummary}</div>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded bg-[#0f6b4f] px-4 font-semibold text-white">
                  Continuar no WhatsApp
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        )}
        <button type="button" onClick={() => setChatOpen((open) => !open)} className="flex h-12 items-center gap-2 rounded bg-[#111] px-4 font-semibold text-white shadow-xl">
          <UserRoundCheck className="h-5 w-5" />
          Triagem
        </button>
      </div>

      {cookieVisible && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white p-4 shadow-2xl md:bottom-4 md:left-4 md:right-auto md:max-w-xl md:rounded md:border">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <ShieldCheck className="hidden h-6 w-6 shrink-0 text-[#c8a46c] sm:block" />
            <p className="text-sm leading-6 text-[#625d55]">
              Usamos cookies essenciais e dados enviados no formulario apenas para contato e analise inicial da solicitacao.
            </p>
            <button type="button" onClick={() => setCookieVisible(false)} className="h-10 rounded bg-[#111] px-4 text-sm font-semibold text-white">
              Entendi
            </button>
          </div>
        </div>
      )}

      {/* Practice Area Detail Modal */}
      {selectedArea && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md transition-all duration-300"
          onClick={() => setSelectedArea(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-lg bg-[#f7f5ef] border border-[#c8a46c]/40 p-6 sm:p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              className="absolute top-4 right-4 p-2 rounded-full text-zinc-400 hover:text-black hover:bg-black/5 transition cursor-pointer"
              onClick={() => setSelectedArea(null)}
              aria-label="Fechar modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-4 border-b border-black/10 pb-4">
              <span className="p-3 rounded bg-[#0f0f10] text-[#c8a46c]">
                {(() => {
                  const Icon = selectedArea.icon;
                  return <Icon className="h-8 w-8" />;
                })()}
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9b753d]">Área de Atuação</p>
                <h3 className="font-serif text-2xl font-bold uppercase text-[#1a1a1a]">{selectedArea.title}</h3>
              </div>
            </div>

            {/* Description */}
            <p className="mt-6 text-base leading-relaxed text-[#5f5b55] italic">
              {selectedArea.description}
            </p>

            {/* Sub-services list */}
            <div className="mt-8">
              <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-[#1a1a1a] mb-4">Serviços e Especialidades</h4>
              <ul className="space-y-4">
                {selectedArea.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-7 text-[#5f5b55]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8a46c]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Articles */}
            {(() => {
              const related = articles.filter(a => a.practiceAreaId === selectedArea.id);
              if (related.length === 0) return null;
              return (
                <div className="mt-8 border-t border-black/10 pt-6">
                  <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-[#1a1a1a] mb-4">Artigos & Informativos Relacionados</h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {related.map(art => (
                      <div
                        key={art.id}
                        onClick={() => {
                          setSelectedArticle(art);
                        }}
                        className="p-4 rounded border border-black/10 bg-white hover:border-[#c8a46c] transition cursor-pointer flex flex-col justify-between"
                      >
                        <div>
                          <span className="text-[10px] uppercase font-bold text-[#9b753d] tracking-wider">{art.category}</span>
                          <h5 className="text-sm font-bold text-[#1a1a1a] mt-1 line-clamp-2">{art.title}</h5>
                        </div>
                        <span className="text-[11px] text-[#9b753d] font-bold uppercase tracking-wider mt-3 inline-flex items-center gap-1 hover:text-[#c8a46c]">
                          Ler Artigo <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 border-t border-black/10 pt-6">
              <a
                href={`https://wa.me/552122031360?text=Olá, gostaria de falar com um especialista em ${selectedArea.title}.`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex h-12 items-center justify-center gap-2 rounded bg-[#0f6b4f] px-6 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-md hover:bg-[#0b543e] transition cursor-pointer"
              >
                Falar com Especialista
                <MessageCircle className="h-4 w-4" />
              </a>
              <button
                type="button"
                className="inline-flex h-12 items-center justify-center rounded border border-black/15 px-6 text-xs font-bold uppercase tracking-[0.12em] text-zinc-700 hover:bg-black/5 transition cursor-pointer"
                onClick={() => setSelectedArea(null)}
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md transition-all duration-300"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-lg bg-[#f7f5ef] border border-[#c8a46c]/30 shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              className="absolute top-4 right-4 z-10 p-2 rounded-full text-white bg-black/40 hover:bg-black/60 transition cursor-pointer"
              onClick={() => setSelectedArticle(null)}
              aria-label="Fechar modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Cover image */}
            <div className="relative aspect-[21/9] w-full bg-[#111] overflow-hidden">
              <Image
                src={selectedArticle.image}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 768px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#f7f5ef] via-[#f7f5ef]/40 to-black/50" />
            </div>

            {/* Content area */}
            <div className="px-6 pb-8 pt-4 sm:px-10 sm:pb-10">
              <div className="flex flex-wrap items-center gap-4 text-xs">
                <span className="rounded bg-[#c8a46c]/20 px-3 py-1 font-bold uppercase tracking-wider text-[#9b753d]">
                  {selectedArticle.category}
                </span>
                <span className="text-zinc-500">{selectedArticle.date}</span>
                <span className="h-1 w-1 rounded-full bg-zinc-300" />
                <span className="text-zinc-500">{selectedArticle.readTime}</span>
              </div>

              <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-bold leading-snug text-[#1a1a1a]">
                {selectedArticle.title}
              </h3>

              <div className="my-6 h-px bg-black/10" />

              {/* Body text */}
              <div className="prose prose-zinc max-w-none text-[#5f5b55] text-sm leading-7 space-y-4 whitespace-pre-wrap">
                {selectedArticle.content}
              </div>

              {/* Call to action */}
              <div className="mt-8 border-t border-black/10 pt-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#1a1a1a]">Ficou com alguma dúvida?</p>
                  <p className="text-xs text-[#5f5b55]">Fale com Dr. Nesi e equipe sobre este tema.</p>
                </div>
                <a
                  href={`https://wa.me/552122031360?text=Olá, li o artigo "${selectedArticle.title}" e gostaria de tirar uma dúvida.`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex h-11 items-center justify-center gap-2 rounded bg-[#0f6b4f] px-5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow hover:bg-[#0b543e] transition cursor-pointer"
                >
                  Tirar Dúvidas no WhatsApp
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
