import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import {
  ArrowRight, Search, Smartphone, MessageCircle, LayoutTemplate,
  Building2, AppWindow, Check, ChevronDown, ChevronLeft, ChevronRight, Code, Palette, Cpu,
  Target, Zap, SlidersHorizontal,
} from "lucide-react";
import { whatsappLink } from "@/lib/site-config";
import { AvoraIntelligence } from "@/components/avora-intelligence";

const TITLE = "AVORA — Landing pages, sites institucionais e apps para empreendedores";
const DESC =
  "Landing pages a partir de R$600, sites institucionais de R$1.000 a R$2.000 e aplicativos simples. Peça seu diagnóstico gratuito.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#002D54" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "AVORA",
          description: DESC,
          areaServed: "BR",
          makesOffer: [
            { "@type": "Offer", name: "Landing page", priceCurrency: "BRL", price: "600" },
            { "@type": "Offer", name: "Site institucional", priceCurrency: "BRL", priceSpecification: { "@type": "PriceSpecification", minPrice: 1000, maxPrice: 2000, priceCurrency: "BRL" } },
            { "@type": "Offer", name: "Aplicativo simples", priceCurrency: "BRL", price: "500" },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const CTA = "Quero atrair mais clientes";

function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add("is-visible");
            io.disconnect();
          }
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="fx-reveal">
      {children}
    </div>
  );
}

const marqueeItens = ["Landing Pages", "Sites Institucionais", "Sites de Quiz", "Aplicativos", "São José dos Campos", "Todo o Brasil", "Diagnóstico gratuito"];

function Marquee() {
  const items = [...marqueeItens, ...marqueeItens];
  return (
    <div aria-hidden className="fx-marquee border-y border-primary/30 bg-primary/10 py-3">
      <div className="fx-marquee-track">
        {items.map((t, i) => (
          <span key={i} className="mx-6 flex items-center gap-6 whitespace-nowrap text-sm font-bold uppercase tracking-widest text-primary">
            {t} <span className="text-foreground/40">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Reveal><AvoraIntelligence /></Reveal>
        <Reveal><PortfolioReal /></Reveal>
        <Reveal><LandingDestaque /></Reveal>
        <Reveal><InstitucionalDestaque /></Reveal>
        <Reveal><AppsDestaque /></Reveal>
        <Reveal><QuizDestaque /></Reveal>
        <Reveal><Demos /></Reveal>
        <Reveal><CarrosselSites /></Reveal>
        <Reveal><Especialidades /></Reveal>
        <Reveal><Diferenciais /></Reveal>
        <Reveal><Fundador /></Reveal>
        <Reveal><Ofertas /></Reveal>
        <Reveal><Comparativo /></Reveal>
        <Reveal><Processo /></Reveal>
        <Reveal><Faq /></Reveal>
        <Reveal><Agendamento /></Reveal>
        <Reveal><Diagnostico /></Reveal>
      </main>
      <a href={whatsappLink("Olá! Gostaria de conversar sobre um projeto na AVORA.") ?? "#diagnostico"} aria-label="Conversar pelo WhatsApp" className="fixed bottom-4 right-4 z-40 flex h-12 w-12 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow"><span aria-hidden className="fx-pulse-ring" /><MessageCircle aria-hidden /></a>
      <footer className="border-t border-border px-5 pb-24 pt-10 text-center text-sm text-muted-foreground sm:pb-10">
        <p className="flex items-center gap-2 font-display font-extrabold text-foreground"><img src="./favicon.svg" alt="" className="h-7 w-7 rounded-md" />AVORA</p>
        <p className="mt-2">Landing pages, sites institucionais, sites de quiz e apps para empreendedores.</p>
        <nav aria-label="Cidades atendidas" className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
          <a href="./criacao-de-sites-sao-jose-dos-campos.html" className="inline-flex min-h-11 items-center hover:text-foreground hover:underline">Criação de sites em São José dos Campos</a>
          <a href="./criacao-de-sites-jacarei.html" className="inline-flex min-h-11 items-center hover:text-foreground hover:underline">Criação de sites em Jacareí</a>
          <a href="./criacao-de-sites-taubate.html" className="inline-flex min-h-11 items-center hover:text-foreground hover:underline">Criação de sites em Taubaté</a>
        </nav>
        <p className="mt-4">© {new Date().getFullYear()} AVORA</p>
      </footer>
    </div>
  );
}

function Header() {
  const [open,setOpen]=useState(false);
  const links=[["#avora-intelligence","Avora Intelligence"],["#ofertas","Serviços e preços"],["#portfolio","Portfólio"],["#processo","Como funciona"],["#faq","Dúvidas"]];
  return <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3">
      <a href="#conteudo" onClick={()=>setOpen(false)} className="flex items-center gap-2 font-display text-lg font-black tracking-tight"><img src="./favicon.svg" alt="" className="h-8 w-8 rounded-lg" />AVORA</a>
      <nav aria-label="Principal" className="hidden gap-6 text-sm text-muted-foreground md:flex">{links.map(([href,label])=><a key={href} href={href} className="hover:text-foreground">{label}</a>)}</nav>
      <div className="flex shrink-0 items-center gap-2"><a href="#diagnostico" onClick={()=>setOpen(false)} className="rounded-full bg-primary px-3 py-3 text-xs font-bold text-primary-foreground sm:text-sm">Orçamento</a><button type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={open?"Fechar menu":"Abrir menu"} onClick={()=>setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-xl border border-border md:hidden">{open?<span aria-hidden className="text-2xl">×</span>:<span aria-hidden className="text-xl">☰</span>}</button></div>
    </div>
    <nav id="mobile-nav" aria-label="Menu móvel" hidden={!open} className="border-t border-border px-4 pb-4 md:hidden">{links.map(([href,label])=><a key={href} href={href} onClick={()=>setOpen(false)} className="block border-b border-border py-4 text-sm font-semibold">{label}</a>)}</nav>
  </header>;
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-12 md:pb-24 md:pt-20">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />
      <div aria-hidden className="fx-float-slow pointer-events-none absolute left-[8%] top-24 h-24 w-24 rounded-full bg-primary/30 blur-2xl" />
      <div aria-hidden className="fx-float-slower pointer-events-none absolute bottom-10 right-[12%] h-16 w-16 rounded-full bg-primary/25 blur-xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="fx-hero-in">
          <p className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium uppercase tracking-widest text-primary">
            <Search className="h-3.5 w-3.5" aria-hidden /> Presença digital que vende
          </p>
          <h1 className="mt-5 text-[2.1rem] font-black leading-[1.08] sm:text-5xl lg:text-6xl">
            Quando seu cliente pesquisa no Google, ele encontra <span className="fx-shimmer-text">você</span> ou seu concorrente?
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Criamos landing pages para transformar interesse em pedidos de orçamento, sites institucionais para valorizar sua marca e aplicativos para simplificar a rotina de empreendedores.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#diagnostico" className="fx-shine inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-bold text-primary-foreground shadow-glow hover:opacity-90">
              {CTA} <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
            <a href="#ofertas" className="inline-flex items-center justify-center rounded-full border border-border px-7 py-4 text-base font-semibold hover:bg-muted">
              Ver preços
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Especialidade em landing pages · a partir de R$600.</p>
        </div>
        <DeviceMockup />
      </div>
    </section>
  );
}

function DeviceMockup() {
  return (
    <div className="fx-hero-in-delay relative mx-auto w-full max-w-xl">
      <div className="fx-glow-pulse overflow-hidden rounded-2xl border border-primary/30 bg-card shadow-glow">
        <div className="flex items-center justify-between border-b border-border px-5 py-3 text-xs text-muted-foreground"><span>● ● ●</span><span>AVORA</span></div>
        <div className="relative overflow-hidden bg-light p-8 text-light-foreground sm:p-12">
          <div aria-hidden className="fx-spin-slow absolute -right-16 -top-16 h-64 w-64 rounded-full border-[40px] border-primary/30" />
          <p className="relative text-xs font-bold tracking-widest">DESIGN. TECNOLOGIA. PRESENÇA.</p>
          <p className="relative mt-12 max-w-sm font-display text-4xl font-black leading-none sm:text-5xl">O futuro do seu negócio começa aqui.</p>
          <p className="relative mt-5 max-w-xs text-sm">Uma experiência digital criada para conectar pessoas e marcas.</p>
          <a href="#portfolio" className="relative mt-8 inline-flex rounded-full bg-light-foreground px-5 py-3 text-sm font-bold text-light">Explore os projetos ↗</a>
        </div>
        <div className="grid grid-cols-3 divide-x divide-border text-center text-xs font-semibold"><span className="p-4">DESIGN</span><span className="p-4">WEB</span><span className="p-4">APPS</span></div>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Estudo visual AVORA</p>
    </div>
  );
}

const diferenciais = [
  { icon: Code, t: "Desenvolvimento personalizado", d: "Cada projeto é construído do zero para o seu negócio, sem modelo pronto genérico." },
  { icon: Palette, t: "Design profissional", d: "Layout moderno, alinhado à identidade da sua marca e pensado para passar confiança." },
  { icon: MessageCircle, t: "Atendimento direto", d: "Você fala direto com quem desenvolve o projeto, sem intermediários e sem enrolação." },
  { icon: Cpu, t: "Tecnologia moderna", d: "Ferramentas e tecnologias atuais para um site rápido, seguro e fácil de atualizar." },
  { icon: Smartphone, t: "Experiência mobile", d: "O site é pensado primeiro para o celular, de onde vem a maior parte dos seus clientes." },
  { icon: Target, t: "Foco em conversão", d: "Cada página é estruturada para transformar visitas em pedidos de orçamento e contatos." },
  { icon: Zap, t: "Agilidade no desenvolvimento", d: "Processo enxuto e comunicação direta para colocar seu projeto no ar sem demora." },
  { icon: SlidersHorizontal, t: "Soluções adaptadas ao negócio", d: "Recursos e estrutura escolhidos conforme o que o seu negócio realmente precisa." },
];

function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">{kicker}</p>
      <h2 className="mt-3 text-3xl font-black sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Diferenciais() {
  return (
    <section id="diferenciais" aria-labelledby="d-t" className="scroll-mt-20 bg-light px-5 py-14 sm:py-20 text-light-foreground">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Diferenciais</p>
          <h2 id="d-t" className="mt-3 text-3xl font-black sm:text-4xl">Por que empresas escolhem a Avora</h2>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {diferenciais.map(({ icon: Icon, t, d }) => (
            <li key={t} className="fx-card rounded-2xl border border-light-foreground/10 p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-light-foreground text-primary"><Icon className="h-5 w-5" aria-hidden /></span>
              <h3 className="mt-4 text-lg font-extrabold">{t}</h3>
              <p className="mt-2 text-sm text-light-foreground/75">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function LandingDestaque() {
  return <section aria-labelledby="lp-title" className="border-y border-border px-5 py-14 sm:py-20">
    <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Nossa especialidade · Landing pages</p>
        <h2 id="lp-title" className="mt-4 text-3xl font-black sm:text-5xl">Você atrai a atenção. Sua página ajuda a transformar interesse em clientes.</h2>
        <p className="mt-5 text-lg text-muted-foreground">Não desperdice o interesse de quem chega pelo Instagram, Google ou anúncios. Apresente sua oferta, esclareça dúvidas e facilite o pedido de orçamento em uma única página.</p>
        <ul className="mt-6 space-y-3">{["Uma oferta clara e uma ação principal","Design adaptado ao celular","Contato direto pelo WhatsApp","Estrutura para campanhas e mensuração"].map(item=><li key={item} className="flex items-center gap-3"><Check className="h-5 w-5 shrink-0 text-primary" aria-hidden />{item}</li>)}</ul>
        <p className="mt-7 text-sm text-muted-foreground">Projetos a partir de <strong className="text-foreground">R$600</strong>. Valor final conforme escopo.</p>
        <a href="#diagnostico" className="mt-5 flex w-full items-center justify-center rounded-full bg-primary px-7 py-4 font-bold text-primary-foreground sm:inline-flex sm:w-auto">Quero minha landing page <ArrowRight className="ml-2 h-5 w-5" aria-hidden /></a>
      </div>
      <figure className="mb-6 overflow-hidden rounded-3xl border border-primary/30">
        <img src="./site-landing.jpg" alt="Exemplo de landing page escura com dourado, com destaque para os serviços e botão de WhatsApp" width="1920" height="1280" loading="lazy" className="aspect-[3/2] w-full object-cover" />
        <figcaption className="bg-card px-4 py-2 text-xs text-muted-foreground">Exemplo ilustrativo de landing page</figcaption>
      </figure>
      <div className="rounded-3xl border border-primary/30 bg-card p-7 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Como funciona</p>
        {[
          ["01","Atenção","O cliente chega pelo seu anúncio, perfil ou busca."],
          ["02","Interesse","A página apresenta seu serviço e responde às principais dúvidas."],
          ["03","Contato","O visitante encontra um caminho claro para solicitar orçamento."]
        ].map(([n,t,d])=><div key={n} className="mt-6 flex gap-4 border-t border-border pt-6"><span className="font-display text-2xl font-black text-primary">{n}</span><div><h3 className="text-xl font-bold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div></div>)}
      </div>
    </div>
  </section>;
}

function InstitucionalDestaque() {
  return <section aria-labelledby="institucional-title" className="bg-light px-5 py-14 sm:py-20 text-light-foreground">
    <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
      <figure className="mb-6 overflow-hidden rounded-2xl border border-light-foreground/15">
        <img src="./site-institucional.jpg" alt="Exemplo de site institucional escuro com dourado, com apresentação da empresa, serviços e contato" width="1920" height="1280" loading="lazy" className="aspect-[3/2] w-full object-cover" />
        <figcaption className="bg-white px-4 py-2 text-xs text-neutral-600">Exemplo ilustrativo de site institucional</figcaption>
      </figure>
      <div className="overflow-hidden rounded-2xl border border-light-foreground/15 bg-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 px-6 py-4 text-xs font-bold"><span>ESTÚDIO / EMPRESA</span><span>Sobre · Serviços · Contato</span></div>
        <div className="bg-light p-8 text-white sm:p-12"><p className="text-xs uppercase tracking-widest text-primary">Presença profissional</p><p className="mt-8 font-display text-4xl font-black">Uma marca. Uma história. Um endereço digital.</p><p className="mt-5 text-sm text-neutral-300">Conheça nossa empresa e nossas soluções.</p></div>
        <div className="grid grid-cols-2 gap-4 p-6">{["Nossa história","Nossos serviços","Diferenciais","Fale conosco"].map(t=><div key={t} className="rounded-lg border border-black/10 p-4 text-sm font-semibold">{t}</div>)}</div>
        <p className="px-6 pb-5 text-xs text-neutral-600">Exemplo conceitual de estrutura institucional.</p>
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-white/70">Sites institucionais</p>
        <h2 id="institucional-title" className="mt-4 text-3xl font-black sm:text-5xl">Sua empresa precisa transmitir confiança antes mesmo do primeiro contato.</h2>
        <p className="mt-5 text-lg text-white/80">Tenha um endereço digital próprio para apresentar sua história, seus serviços e seus diferenciais. Ajude quem pesquisa sua empresa a entender por que escolher você.</p>
        <ul className="mt-6 space-y-3">{["Páginas sobre a empresa, serviços e contato","Identidade visual alinhada à sua marca","Design responsivo e estrutura técnica para SEO","Canais de atendimento e formulário de contato"].map(t=><li key={t} className="flex items-center gap-3"><Check className="h-5 w-5 shrink-0 text-primary" aria-hidden />{t}</li>)}</ul>
        <p className="mt-7 text-sm text-white/80">Investimento de <strong>R$1.000 a R$2.000</strong>, conforme escopo.</p>
        <a href="#diagnostico" className="mt-5 inline-flex items-center rounded-full bg-primary px-7 py-4 font-bold text-primary-foreground">Quero meu site institucional <ArrowRight className="ml-2 h-5 w-5" aria-hidden /></a>
      </div>
    </div>
  </section>;
}

function AppsDestaque() {
  const [slot,setSlot] = useState("");
  return <section aria-labelledby="apps-title" className="px-5 py-14 sm:py-20">
    <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Apps para empreendedores</p>
        <h2 id="apps-title" className="mt-4 text-3xl font-black sm:text-5xl">Menos tarefas repetitivas. Mais tempo para seu negócio.</h2>
        <p className="mt-5 text-lg text-muted-foreground">Criamos ferramentas digitais sob medida para organizar agendamentos, apresentar serviços e simplificar processos do dia a dia.</p>
        <ul className="mt-6 space-y-3">{["Agendas e solicitações de atendimento","Catálogos digitais de serviços","Formulários e organização de informações","Interfaces adaptadas ao celular"].map(t=><li key={t} className="flex items-center gap-3"><Check className="h-5 w-5 shrink-0 text-primary" aria-hidden />{t}</li>)}</ul>
        <p className="mt-7 text-sm text-muted-foreground">Projetos simples a partir de <strong className="text-foreground">R$500</strong>. Integrações e funcionalidades avançadas sob orçamento.</p>
        <a href="#diagnostico" className="mt-5 inline-flex items-center rounded-full bg-primary px-7 py-4 font-bold text-primary-foreground">Quero meu aplicativo <ArrowRight className="ml-2 h-5 w-5" aria-hidden /></a>
      </div>
      <figure className="mx-auto mb-6 w-full max-w-sm overflow-hidden rounded-[2rem] border border-primary/30">
        <img src="./site-app.jpg" alt="Exemplo de aplicativo de agendamento em celular, com serviços, datas e horários" width="1008" height="2128" loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
        <figcaption className="bg-card px-4 py-2 text-xs text-muted-foreground">Exemplo ilustrativo de aplicativo</figcaption>
      </figure>
      <div className="mx-auto w-full max-w-sm rounded-[2rem] border border-primary/30 bg-card p-6 shadow-glow">
        <p className="text-xs uppercase tracking-widest text-primary">Demonstração interativa</p>
        <h3 className="mt-4 text-2xl font-black">Minha agenda</h3>
        <p className="mt-2 text-sm text-muted-foreground">Experimente selecionar um horário fictício.</p>
        <div className="mt-6 grid gap-3">{["Segunda · 09:00","Terça · 14:00","Quarta · 16:00"].map(t=><button key={t} type="button" aria-pressed={slot===t} onClick={()=>setSlot(t)} className={`rounded-xl border p-4 text-left font-semibold ${slot===t?"border-primary bg-primary text-primary-foreground":"border-border"}`}>{t}</button>)}</div>
        <p aria-live="polite" className="mt-5 text-sm text-muted-foreground">{slot?"Horário selecionado: "+slot+" (simulação).":"Nenhum horário selecionado."}</p>
        <p className="mt-4 text-xs text-muted-foreground">Exemplo conceitual. Nenhum agendamento real é realizado.</p>
      </div>
    </div>
  </section>;
}

function Fundador() {
  return (
    <section id="fundador" aria-labelledby="fundador-t" className="scroll-mt-20 px-5 py-14 sm:py-20">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[auto_1fr]">
        <img src="./fundador.jpg" alt="Fábio Sousa, fundador da AVORA" width="402" height="600" loading="lazy" className="aspect-[2/3] w-56 rounded-2xl border-2 border-primary object-cover sm:w-64" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Quem está por trás</p>
          <h2 id="fundador-t" className="mt-3 text-3xl font-black sm:text-4xl">Quem faz o seu projeto</h2>
          <p className="mt-4 text-muted-foreground">Fábio Sousa, fundador da AVORA. Você fala direto com quem desenvolve o seu site ou aplicativo, sem intermediários. Do diagnóstico à entrega, o atendimento é com o fundador.</p>
          <a href="#diagnostico" className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">
            {CTA}
          </a>
        </div>
      </div>
    </section>
  );
}

const ofertas = [
  { icon: LayoutTemplate, nome: "Landing pages", preco: "a partir de R$600", prazo: "3 a 5 dias úteis", desc: "Nossa especialidade: uma página dedicada a apresentar sua oferta e facilitar pedidos de orçamento vindos de anúncios, redes sociais ou buscas.", itens: ["Página única focada em conversão", "Botão de WhatsApp", "Estrutura para SEO e design responsivo"], destaque: true },
  { icon: Building2, nome: "Sites institucionais", preco: "R$1.000 a R$2.000", prazo: "7 a 10 dias úteis", desc: "Site completo com páginas de serviços, sobre e contato para fortalecer sua marca.", itens: ["Várias páginas", "Estrutura para o Google", "Formulário de contato"], destaque: false },
  { icon: AppWindow, nome: "Apps para empreendedores", preco: "a partir de R$500", prazo: "10 a 20 dias úteis", desc: "Ferramentas sob medida, como agendamentos ou catálogos. Escopo sob avaliação.", itens: ["Funciona no navegador e celular", "Escopo definido com você", "Valor final após avaliação"], destaque: false },
];

function Ofertas() {
  return (
    <section id="ofertas" aria-labelledby="o-t" className="scroll-mt-20 px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Ofertas</p>
          <h2 id="o-t" className="mt-3 text-3xl font-black sm:text-4xl">Escolha a solução ideal para seu negócio</h2>
          <p className="mt-4 text-muted-foreground">Valores de referência. O orçamento final depende do seu projeto.</p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {ofertas.map(({ icon: Icon, nome, preco, prazo, desc, itens, destaque }) => (
            <article key={nome} className={`fx-card flex flex-col rounded-2xl border p-7 ${destaque ? "border-primary bg-card shadow-glow" : "border-border bg-card"}`}>
              <Icon className="h-7 w-7 text-primary" aria-hidden />
              <h3 className="mt-4 text-xl font-extrabold">{nome}</h3>
              <p className="mt-2 font-display text-3xl font-black text-primary">{preco}</p>
              <p className="mt-1 text-sm font-semibold">Entrega em {prazo}</p>
              <p className="mt-3 text-sm text-muted-foreground">{desc}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {itens.map((i) => <li key={i} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />{i}</li>)}
              </ul>
              <a href="#diagnostico" className={`mt-7 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold ${destaque ? "bg-primary text-primary-foreground" : "border border-border hover:bg-muted"}`}>
                {CTA}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const demos = [
  { seg: "Estética e saúde", marca: "Maison Studio", titulo: "Cuidado que revela sua melhor versão.", texto: "Conheça tratamentos e encontre o atendimento ideal para você.", servicos: ["Avaliação personalizada", "Cuidados faciais", "Bem-estar"], cor: "#e8d6c5", tinta: "#342a26" },
  { seg: "Advocacia", marca: "Almeida Legal", titulo: "Clareza para decisões importantes.", texto: "Conheça as áreas de atuação e solicite atendimento jurídico.", servicos: ["Direito civil", "Direito empresarial", "Consultoria"], cor: "#233343", tinta: "#ffffff" },
  { seg: "Imobiliário", marca: "Horizonte", titulo: "Encontre um lugar para sua próxima história.", texto: "Explore opções de imóveis e organize sua busca.", servicos: ["Apartamentos", "Casas", "Imóveis comerciais"], cor: "#dce4d5", tinta: "#263b32" },
  { seg: "Aplicativos", marca: "Agenda Studio", titulo: "Sua agenda, mais simples.", texto: "Experimente uma interface de agendamento pelo celular.", servicos: ["Segunda · 09:00", "Terça · 14:00", "Quarta · 16:00"], cor: "#e3ddf4", tinta: "#32284a" },
];

function PortfolioVisual({index}:{index:number}) {
  return <svg viewBox="0 0 480 300" role="img" aria-label={["Ilustração de produtos de estética","Ilustração de escritório jurídico","Ilustração de residência contemporânea","Ilustração de aplicativo de agenda"][index]} className="h-auto w-full rounded-2xl">
    {index===0?<><rect width="480" height="300" fill="#c4a58f"/><circle cx="350" cy="90" r="115" fill="#ead8c6"/><rect x="35" y="225" width="410" height="75" rx="8" fill="#a58370"/><rect x="95" y="105" width="105" height="135" rx="18" fill="#f4e9dc"/><rect x="118" y="76" width="59" height="38" rx="5" fill="#59443a"/><rect x="238" y="145" width="130" height="95" rx="12" fill="#e8d7c4"/><rect x="238" y="130" width="130" height="23" rx="5" fill="#655044"/><path d="M395 230 Q370 130 435 45 M405 160 Q345 120 350 70" stroke="#59674e" strokeWidth="6" fill="none"/><text x="147" y="177" textAnchor="middle" fill="#59443a" fontSize="14" letterSpacing="3">MAISON</text></>:index===1?<><rect width="480" height="300" fill="#142331"/><rect x="28" y="25" width="220" height="220" fill="#526676"/><path d="M138 25V245 M28 135H248" stroke="#a6b4bc" strokeWidth="4"/><rect x="0" y="235" width="480" height="65" fill="#694e39"/><rect x="270" y="45" width="175" height="180" fill="#253b4b"/>{[0,1,2,3,4].map(i=><rect key={i} x={280+i*30} y={80+i%2*15} width="22" height={130-i%2*15} fill={i%2?"#a58a5a":"#536e80"}/>)}<path d="M130 235V185H345V235" fill="#b99b76"/><rect x="195" y="150" width="100" height="65" rx="5" fill="#d5d9db"/><rect x="210" y="165" width="70" height="38" fill="#233343"/></>:index===2?<><rect width="480" height="300" fill="#aebfbe"/><circle cx="390" cy="52" r="32" fill="#f5e5c0"/><path d="M0 230 Q130 185 260 230 T480 220V300H0Z" fill="#718b70"/><path d="M75 110L245 50L410 110V250H75Z" fill="#eae2d5"/><path d="M55 115L245 40L430 115" stroke="#384746" strokeWidth="13" fill="none"/><rect x="102" y="132" width="118" height="90" fill="#607e83"/><rect x="250" y="132" width="130" height="90" fill="#607e83"/><path d="M161 132V222 M315 132V222" stroke="#eae2d5" strokeWidth="5"/><path d="M205 300L245 250H290L340 300" fill="#c4b8a5"/></>:<><rect width="480" height="300" fill="#bcb0e3"/><circle cx="370" cy="90" r="100" fill="#dcd3f6"/><rect x="145" y="15" width="190" height="270" rx="25" fill="#302745"/><rect x="155" y="27" width="170" height="246" rx="17" fill="#faf8ff"/><text x="172" y="61" fontSize="16" fontWeight="bold" fill="#302745">Minha agenda</text>{[0,1,2].map(i=><g key={i}><rect x="170" y={80+i*50} width="140" height="39" rx="8" fill="#e6dff7"/><circle cx="184" cy={99+i*50} r="5" fill="#7359ad"/><text x="198" y={104+i*50} fontSize="12" fill="#302745">{["09:00 · Avaliação","14:00 · Atendimento","16:00 · Reunião"][i]}</text></g>)}<rect x="170" y="235" width="140" height="24" rx="12" fill="#7359ad"/></>}
  </svg>;
}

const portfolioReal = [
  {
    nome: "Criativo Magnético",
    categoria: "Landing page · Página de vendas",
    descricao: "Página de vendas do curso do Fabio Sousa, em domínio próprio, apresentando os 8 módulos do método e levando o visitante ao checkout.",
    url: "https://criativomagneticon1.com.br/",
    dominio: "criativomagneticon1.com.br",
    img: "./portfolio/criativo-magnetico.svg",
    alt: "Tela inicial do site Criativo Magnético, com a chamada Sua própria ideia merece atenção",
  },
  {
    nome: "AIRV Engenharia",
    categoria: "Site institucional",
    descricao: "Site de automação industrial, projetos elétricos e segurança do trabalho, com portfólio de projetos como a rotativa Harris M200, a Rama na Colômbia e um centro de medição condominial.",
    url: "https://airv-safety-and-systems.lovable.app/",
    dominio: "airv-safety-and-systems.lovable.app",
    img: "./portfolio/airv-engenharia.svg",
    alt: "Tela inicial do site AIRV Engenharia, sobre automação, projetos elétricos e segurança do trabalho",
  },
  {
    nome: "Crescer Certo",
    categoria: "Landing page · Quiz de captação",
    descricao: "Quiz de captação de menos de 2 minutos para descobrir o perfil de quem quer ganhar dinheiro com produtos de saúde, bem-estar e perfumaria comprados todo mês.",
    url: "https://crescercerto.lovable.app",
    dominio: "crescercerto.lovable.app",
    img: "./portfolio/crescer-certo.svg",
    alt: "Tela inicial do quiz Crescer Certo, Descubra se você tem o perfil para ganhar dinheiro com produtos que as pessoas já compram todo mês",
  },
];

function PortfolioReal() {
  const [i,setI]=useState(0);
  const [pausado,setPausado]=useState(false);
  useEffect(()=>{
    if(pausado) return;
    const t=setInterval(()=>setI(v=>(v+1)%portfolioReal.length),6000);
    return ()=>clearInterval(t);
  },[pausado]);
  const ir=(n:number)=>setI((n+portfolioReal.length)%portfolioReal.length);
  return (
    <section id="portfolio" className="scroll-mt-20 px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="Portfólio" title="Projetos reais no ar" sub="Sites publicados que você pode abrir e conhecer agora. Abaixo, as demonstrações por segmento continuam identificadas como fictícias." />
        <div className="relative mt-10 overflow-hidden rounded-3xl border border-border bg-card shadow-glow" onMouseEnter={()=>setPausado(true)} onMouseLeave={()=>setPausado(false)} onFocus={()=>setPausado(true)} onBlur={()=>setPausado(false)} onTouchStart={()=>setPausado(true)}>
          <div className="flex transition-transform duration-700 ease-out" style={{transform:`translateX(-${i*100}%)`}}>
            {portfolioReal.map((projeto) => (
              <figure key={projeto.nome} className="w-full shrink-0">
                <a href={projeto.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir o site ${projeto.nome} em nova aba`} className="block">
                  <img src={projeto.img} alt={projeto.alt} width="1200" height="700" loading="lazy" className="aspect-[12/7] w-full object-cover object-top" />
                </a>
                <figcaption className="px-6 py-6 sm:px-8">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">{projeto.categoria}</p>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-extrabold sm:text-3xl">{projeto.nome}</h3>
                    <a href={projeto.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir o site ${projeto.nome} em nova aba`} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary hover:underline">
                      Abrir site <ArrowRight className="h-4 w-4" aria-hidden />
                    </a>
                  </div>
                  <p className="mt-3 max-w-3xl text-sm text-muted-foreground">{projeto.descricao}</p>
                  <p className="mt-3 break-all text-xs text-muted-foreground">{projeto.dominio}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <button type="button" aria-label="Projeto anterior" onClick={()=>ir(i-1)} className="absolute left-3 top-[38%] flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/90 font-bold shadow"><ChevronLeft aria-hidden/></button>
          <button type="button" aria-label="Próximo projeto" onClick={()=>ir(i+1)} className="absolute right-3 top-[38%] flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/90 font-bold shadow"><ChevronRight aria-hidden/></button>
        </div>
        <div className="mt-2 flex items-center justify-center gap-1">
          {portfolioReal.map((projeto,n)=><button key={projeto.nome} type="button" aria-label={`Ver o projeto ${projeto.nome}`} aria-pressed={i===n} onClick={()=>ir(n)} className="flex h-11 items-center px-1"><span className={`h-2.5 rounded-full transition-all ${i===n?"w-8 bg-primary":"w-2.5 bg-border"}`}/></button>)}
        </div>
      </div>
    </section>
  );
}

function QuizDestaque() {
  return <section aria-labelledby="quiz-title" className="bg-light px-5 py-14 sm:py-20 text-light-foreground">
    <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Sites de quiz</p>
        <h2 id="quiz-title" className="mt-4 text-3xl font-black sm:text-5xl">Perguntas que viram clientes.</h2>
        <p className="mt-5 text-lg text-white/80">A pessoa responde um quiz rápido no celular. Cada resposta vira informação no seu banco de dados. No final, ela deixa o contato ou cai direto na sua página de venda.</p>
        <ul className="mt-6 space-y-3">{["Perguntas que qualificam quem está do outro lado","Banco de dados com as respostas de cada pessoa","Captura de WhatsApp, Instagram ou e-mail no final","Direciona para a landing page ou para o seu time chamar"].map(t=><li key={t} className="flex items-center gap-3"><Check className="h-5 w-5 shrink-0 text-primary" aria-hidden />{t}</li>)}</ul>
        <p className="mt-7 text-sm text-white/80">Exemplo real no ar: o quiz <strong className="text-white">Crescer Certo</strong>, no portfólio acima. Projeto sob medida, com preço fechado no diagnóstico gratuito.</p>
        <a href="#diagnostico" className="mt-5 inline-flex items-center rounded-full bg-primary px-7 py-4 font-bold text-primary-foreground">Quero meu site de quiz <ArrowRight className="ml-2 h-5 w-5" aria-hidden /></a>
      </div>
      <figure className="overflow-hidden rounded-3xl border border-white/15">
        <img src="./site-quiz.jpg" alt="Exemplo de site de quiz no celular, com pergunta, alternativas e barra de progresso" width="1280" height="853" loading="lazy" className="aspect-[3/2] w-full object-cover" />
        <figcaption className="bg-white px-4 py-2 text-xs text-neutral-600">Exemplo ilustrativo de site de quiz</figcaption>
      </figure>
    </div>
  </section>;
}

function Demos() {
  const [active,setActive]=useState(0);
  const [selected,setSelected]=useState("");
  const [mobile,setMobile]=useState(false);
  const [page,setPage]=useState("Início");
  const demo=demos[active];
  const beneficiosProjeto=["Facilite pedidos de avaliação para seus tratamentos.","Apresente sua atuação com clareza e profissionalismo.","Organize seus imóveis e facilite o contato de interessados.","Simplifique agendamentos e organize seu atendimento."];
  const descriptions=[
    ["Uma experiência de cuidado individual, com apresentação dos tratamentos e convite para avaliação.","Conheça os cuidados disponíveis e escolha o que deseja conhecer melhor."],
    ["Uma apresentação sóbria das áreas de atuação, com informações claras e acesso ao atendimento.","Conheça as áreas de atuação deste escritório fictício."],
    ["Uma vitrine de imóveis organizada por categoria, com navegação simples.","Escolha uma categoria para simular uma busca de imóveis."],
    ["Uma interface para organizar horários e solicitações de atendimento.","Selecione um horário fictício para experimentar o fluxo."]
  ];
  return <section id="demos" className="scroll-mt-20 border-y border-border bg-card px-5 py-14 sm:py-20">
    <div className="mx-auto max-w-6xl">
      <SectionTitle kicker="Estúdio de projetos" title="Veja como seu negócio pode conquistar mais oportunidades online" sub="Escolha seu segmento e experimente uma solução digital. Os quatro projetos são demonstrações fictícias, não trabalhos de clientes."/>
      <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">{demos.map((item,i)=><button key={item.seg} type="button" aria-pressed={active===i} onClick={()=>{setActive(i);setSelected("");setPage("Início");}} className={`rounded-xl border p-4 text-left ${active===i?"border-primary bg-background":"border-border"}`}><span className="block text-xs text-muted-foreground">PROJETO 0{i+1}</span><span className="mt-2 block font-bold">{item.seg}</span><span className="mt-1 block text-xs text-muted-foreground">{i===0?"Landing page":i===3?"Aplicativo web":"Site institucional"}</span></button>)}</div>
      <p className="mt-6 text-lg font-semibold">{beneficiosProjeto[active]}</p><div className="mt-6 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-muted-foreground">Prévia interativa · {demo.marca}</p><div className="flex gap-2">{["Computador","Celular"].map((t,i)=><button key={t} type="button" aria-pressed={mobile===(i===1)} onClick={()=>setMobile(i===1)} className={`rounded-full border px-4 py-2 text-xs font-bold ${mobile===(i===1)?"bg-primary text-primary-foreground":"border-border"}`}>{t}</button>)}</div></div>
      <div className={`mx-auto mt-4 overflow-hidden rounded-2xl border border-border bg-background ${mobile?"max-w-[390px]":"w-full"}`}>
        <div className="flex justify-between px-4 py-3 text-xs text-muted-foreground"><span>● ● ●</span><span>PROJETO CONCEITUAL</span></div>
        <div style={{background:demo.cor,color:demo.tinta}}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-current/20 p-5"><span className="font-display text-xl font-black">{demo.marca}</span><nav aria-label="Navegação da demonstração" className="flex flex-wrap gap-3">{["Início","Sobre","Serviços","Contato"].map(t=><button type="button" key={t} aria-pressed={page===t} onClick={()=>{setPage(t);setSelected("");}} className={`text-xs font-semibold ${page===t?"underline underline-offset-4":""}`}>{t}</button>)}</nav></div>
          {page==="Início"?<div className={`relative overflow-hidden p-7 ${mobile?"":"sm:p-14"}`}><div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-current opacity-10"/><p className="relative text-xs font-bold uppercase tracking-widest">{demo.seg}</p><h3 className={`relative mt-8 max-w-xl font-black ${mobile?"text-3xl":"text-4xl sm:text-6xl"}`}>{demo.titulo}</h3><p className="relative mt-5 max-w-md">{demo.texto}</p><div className="relative mt-6 max-w-lg"><PortfolioVisual index={active}/></div><button type="button" onClick={()=>setPage("Serviços")} className="relative mt-7 rounded-full border border-current px-5 py-3 text-sm font-bold">Conheça as opções ↗</button></div>:<div className="p-7 sm:p-10"><h3 className="text-3xl font-black">{page}</h3><p className="mt-4">{page==="Sobre"?descriptions[active][0]:page==="Serviços"?descriptions[active][1]:"Este é um projeto fictício. Nenhum contato real será enviado."}</p>{page==="Serviços"&&<div className="mt-6 grid gap-3">{demo.servicos.map(t=><button key={t} type="button" aria-pressed={selected===t} onClick={()=>setSelected(t)} className="rounded-xl border border-current p-4 text-left font-semibold">{t}</button>)}<p aria-live="polite" className="text-sm">{selected?"Selecionado: "+selected+" (simulação)":"Escolha uma opção."}</p></div>}{page==="Contato"&&<button type="button" onClick={()=>setSelected("Solicitação simulada")} className="mt-5 rounded-full border border-current px-5 py-3 font-bold">Simular solicitação</button>}{page==="Contato"&&<p aria-live="polite" className="mt-3 text-sm">{selected}</p>}</div>}
          <div className="border-t border-current/20 p-5 text-xs">{demo.marca} · Demonstração fictícia</div>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4"><p className="text-sm text-muted-foreground">Seu projeto terá identidade e conteúdo próprios.</p><a href="#diagnostico" className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">Quero um projeto para meu negócio ↗</a></div>
    </div>
  </section>;
}

function CarrosselSites() {
  const slides=[
    {img:"./carrossel-clinica.jpg",titulo:"Site para clínica médica",texto:"Agendamento online, especialidades e confiança logo na primeira tela."},
    {img:"./carrossel-advocacia.jpg",titulo:"Site para escritório de advocacia",texto:"Autoridade e credibilidade para o cliente chamar no WhatsApp."},
    {img:"./carrossel-estetica.jpg",titulo:"Site para clínica de estética",texto:"Visual que vende o resultado antes da primeira conversa."},
    {img:"./carrossel-imobiliaria.jpg",titulo:"Site para imobiliária",texto:"Busca de imóveis e destaque para os anúncios que mais vendem."},
  ];
  const [i,setI]=useState(0);
  const [pausado,setPausado]=useState(false);
  useEffect(()=>{
    if(pausado) return;
    const t=setInterval(()=>setI(v=>(v+1)%slides.length),4500);
    return ()=>clearInterval(t);
  },[pausado]);
  const ir=(n:number)=>setI((n+slides.length)%slides.length);
  return <section aria-labelledby="carrossel-title" className="scroll-mt-20 px-5 py-14 sm:py-20">
    <div className="mx-auto max-w-6xl">
      <SectionTitle kicker="Exemplos por segmento" title="Um site pensado para o seu tipo de negócio" sub="Passe pelos exemplos e imagine a sua empresa apresentada assim, com a sua marca, suas fotos e seu WhatsApp."/>
      <div className="relative mt-10 overflow-hidden rounded-3xl border border-border bg-card shadow-glow" onMouseEnter={()=>setPausado(true)} onMouseLeave={()=>setPausado(false)} onTouchStart={()=>setPausado(true)}>
        <div className="flex transition-transform duration-700 ease-out" style={{transform:`translateX(-${i*100}%)`}}>
          {slides.map(s=><figure key={s.img} className="w-full shrink-0">
            <img src={s.img} alt={s.titulo} className="aspect-[3/2] w-full object-cover" loading="lazy"/>
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-6 py-5">
              <span className="font-display text-lg font-extrabold">{s.titulo}</span>
              <span className="text-sm text-muted-foreground">{s.texto}</span>
            </figcaption>
          </figure>)}
        </div>
        <button type="button" aria-label="Exemplo anterior" onClick={()=>ir(i-1)} className="absolute left-3 top-[38%] flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/90 font-bold shadow"><ChevronLeft aria-hidden/></button>
        <button type="button" aria-label="Próximo exemplo" onClick={()=>ir(i+1)} className="absolute right-3 top-[38%] flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/90 font-bold shadow"><ChevronRight aria-hidden/></button>
      </div>
      <div className="mt-2 flex items-center justify-center gap-1">
        {slides.map((s,n)=><button key={s.img} type="button" aria-label={`Ver ${s.titulo}`} aria-pressed={i===n} onClick={()=>ir(n)} className="flex h-11 items-center px-1"><span className={`h-2.5 rounded-full transition-all ${i===n?"w-8 bg-primary":"w-2.5 bg-border"}`}/></button>)}
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">Exemplos ilustrativos por segmento, com marcas fictícias. O seu site é feito sob medida para a sua empresa.</p>
    </div>
  </section>;
}

function Especialidades() {
  return <section className="px-5 py-14 sm:py-20"><div className="mx-auto max-w-6xl"><SectionTitle kicker="Soluções por segmento" title="Cada negócio tem uma história diferente" sub="Adaptamos a experiência digital ao seu público e ao seu serviço."/><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[
    ["Advocacia","Apresente áreas de atuação e facilite o primeiro contato do cliente."],
    ["Medicina","Apresente especialidades e facilite o agendamento de consultas."],
    ["Odontologia","Mostre tratamentos e facilite pedidos de avaliação."],
    ["Estética","Apresente procedimentos e facilite pedidos de orçamento."],
    ["Barbearias","Mostre serviços e horários, e facilite o agendamento."],
    ["Salões de beleza","Apresente serviços e pacotes, e facilite o agendamento."],
    ["Engenharia","Apresente projetos e serviços com uma vitrine profissional."],
    ["Arquitetura","Mostre portfólio e projetos com uma apresentação visual forte."],
    ["Mercado imobiliário","Organize imóveis e facilite o contato de interessados."],
    ["Academias","Apresente planos, horários e modalidades."],
    ["Profissionais liberais","Apresente sua atuação e facilite o contato de novos clientes."],
    ["Prestadores de serviços","Mostre serviços, áreas atendidas e canais de contato."],
    ["Empreendedores digitais","Transforme uma ideia em uma ferramenta digital para vender."]
  ].map(([title,desc])=><article key={title} className="fx-card rounded-2xl border border-border p-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 text-sm text-muted-foreground">{desc}</p><a href="#diagnostico" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary">Conversar sobre meu projeto ↗</a></article>)}</div></div></section>;
}

const passos = [
  { t: "Conversa e diagnóstico", d: "Você conta sobre seu negócio e o que precisa. Analisamos sua presença atual." },
  { t: "Entendimento das necessidades", d: "Entendemos o que seu negócio precisa e o que seus clientes procuram." },
  { t: "Definição do projeto", d: "Definimos juntos o escopo, as páginas e as funcionalidades do projeto." },
  { t: "Criação do design", d: "Criamos o layout alinhado à identidade da sua marca." },
  { t: "Desenvolvimento", d: "Construímos o site ou aplicativo com a estrutura combinada." },
  { t: "Apresentação e ajustes", d: "Você revisa o projeto e ajustamos os detalhes antes da entrega." },
  { t: "Publicação e entrega", d: "Publicamos no seu domínio e configuramos o contato pelo WhatsApp." },
];

const comparativoLinhas = [
  { item: "Desenvolvimento personalizado", avora: "Sim", freelancer: "Em parte", agencia: "Sim", construtor: "Não" },
  { item: "Prazo definido antes de fechar", avora: "Sim", freelancer: "Em parte", agencia: "Sim", construtor: "Não" },
  { item: "Atendimento direto com quem desenvolve", avora: "Sim", freelancer: "Sim", agencia: "Não", construtor: "Não" },
  { item: "Preço de entrada", avora: "A partir de R$ 600", freelancer: "Varia", agencia: "Geralmente maior", construtor: "Mensalidade" },
  { item: "Você precisa montar sozinho", avora: "Não", freelancer: "Não", agencia: "Não", construtor: "Sim" },
];

function Comparativo() {
  return (
    <section id="comparativo" aria-labelledby="c-t" className="scroll-mt-20 px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Comparativo</p>
          <h2 id="c-t" className="mt-3 text-3xl font-black sm:text-4xl">Compare antes de decidir</h2>
          <p className="mt-4 text-muted-foreground">Preço, prazo e acompanhamento, lado a lado.</p>
        </div>
        <p className="mt-8 text-center text-sm font-semibold text-primary sm:hidden">Arraste para o lado para comparar →</p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-border sm:mt-10">
          <table className="w-full min-w-[560px] border-collapse bg-card text-[13px] sm:text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="sticky left-0 bg-card p-3 font-semibold sm:p-4"></th>
                <th className="p-4 font-extrabold text-primary">AVORA</th>
                <th className="p-4 font-semibold">Freelancer</th>
                <th className="p-4 font-semibold">Agência</th>
                <th className="p-4 font-semibold">Construtor pronto</th>
              </tr>
            </thead>
            <tbody>
              {comparativoLinhas.map((l) => (
                <tr key={l.item} className="border-b border-border last:border-0">
                  <td className="sticky left-0 bg-card p-3 font-semibold sm:p-4">{l.item}</td>
                  <td className="p-4 font-bold text-primary">{l.avora}</td>
                  <td className="p-4 text-muted-foreground">{l.freelancer}</td>
                  <td className="p-4 text-muted-foreground">{l.agencia}</td>
                  <td className="p-4 text-muted-foreground">{l.construtor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Processo() {
  return (
    <section id="processo" aria-labelledby="p-t" className="scroll-mt-20 px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Processo</p>
          <h2 id="p-t" className="mt-3 text-3xl font-black sm:text-4xl">Do primeiro contato ao site no ar</h2>
        </div>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {passos.map((p, i) => (
            <li key={p.t} className="fx-card rounded-2xl border border-border p-6">
              <span className="font-display text-4xl font-black text-primary">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-extrabold">{p.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const faqs = [
  { q: "O domínio (www.seunegocio.com.br) está incluso?", a: "O domínio é registrado em seu nome, para que ele seja sempre seu. Orientamos e ajudamos no registro; a taxa anual é paga diretamente ao órgão ou empresa registradora." },
  { q: "E a hospedagem?", a: "Explicamos as opções de hospedagem na proposta, com os custos mensais ou anuais claros, antes de você fechar." },
  { q: "Já tenho domínio. Posso usar?", a: "Sim. Apontamos seu domínio atual para o novo site." },
  { q: "Como é feito o orçamento?", a: "Depois do diagnóstico, enviamos uma proposta por escrito com escopo, prazo e valor. Os preços desta página são referências iniciais." },
  { q: "Por que o aplicativo tem escopo sob avaliação?", a: "Cada aplicativo tem funções diferentes. Avaliamos o que você precisa para definir o valor final, a partir de R$500." },
  { q: "Vou conseguir aparecer no Google?", a: "Entregamos o site com a base técnica que o Google valoriza. A posição nas buscas depende também de concorrência e conteúdo, por isso não prometemos posições." },
  { q: "Quais são os valores?", a: "Landing pages a partir de R$600, sites institucionais de R$1.000 a R$2.000 e aplicativos a partir de R$500. Esses são valores de referência: o orçamento final é enviado por escrito, após o diagnóstico." },
  { q: "Qual é o prazo de entrega?", a: "Landing pages em 3 a 5 dias úteis, sites institucionais em 7 a 10 dias úteis e aplicativos em 10 a 20 dias úteis, conforme o escopo. Os prazos contam a partir da aprovação do diagnóstico e do conteúdo." },
  { q: "A manutenção está inclusa?", a: "A manutenção é combinada na proposta, conforme o que o seu projeto precisa. Depois do diagnóstico, explicamos as opções e os custos antes de você fechar." },
  { q: "O site é personalizado para o meu negócio?", a: "Sim. Cada projeto é desenvolvido de forma personalizada, com design e conteúdo alinhados à identidade do seu negócio." },
  { q: "Como funciona um aplicativo da Avora?", a: "Os aplicativos são ferramentas sob medida para o seu negócio, como agendamento, catálogo de serviços, gestão de clientes e organização de tarefas. O escopo e o valor final são definidos após a avaliação do que você precisa, a partir de R$500." },
  { q: "Quais são as formas de pagamento?", a: "As formas de pagamento são apresentadas na proposta por escrito, após o diagnóstico, conforme o escopo do projeto." },
  { q: "E o suporte depois da entrega?", a: "O suporte é combinado na proposta, conforme o projeto. Depois da entrega, você tem um canal direto para falar sobre o seu site ou aplicativo." },
];

function Faq() {
  return (
    <section id="faq" aria-labelledby="f-t" className="scroll-mt-20 bg-light px-5 py-14 sm:py-20 text-light-foreground">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Dúvidas frequentes</p>
          <h2 id="f-t" className="mt-3 text-3xl font-black sm:text-4xl">Preços, prazos e como funciona</h2>
        </div>
        <div className="mt-10 divide-y divide-light-foreground/10 rounded-2xl border border-light-foreground/10">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="mt-3 text-sm text-light-foreground/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const schema = z.object({
  segmento: z.string().trim().min(1, "Informe seu segmento").max(80),
  nome: z.string().trim().min(2, "Informe seu nome").max(80),
  contato: z.string().trim().min(8, "Informe WhatsApp ou e-mail").max(120),
});

function Agendamento() {
  const dias: Date[]=[];
  const cursor=new Date();
  while(dias.length<6){
    cursor.setDate(cursor.getDate()+1);
    if(cursor.getDay()!==0) dias.push(new Date(cursor));
  }
  const horarios=["09:00","10:00","11:00","14:00","15:00","16:00","17:00"];
  const [dia,setDia]=useState(0);
  const [hora,setHora]=useState("");
  const dataTexto=dias[dia].toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"2-digit"});
  const link=hora?whatsappLink(`Olá! Quero agendar uma conversa sobre meu projeto na AVORA. ${dataTexto} às ${hora}. Pode confirmar?`):null;
  return <section id="agendamento" aria-labelledby="agendamento-title" className="scroll-mt-20 px-5 py-14 sm:py-20">
    <div className="mx-auto max-w-6xl">
      <SectionTitle kicker="Agendamento online" title="Escolha um horário e fale comigo" sub="Conversa gratuita de diagnóstico, sem compromisso. Você escolhe o dia e a hora, confirma no WhatsApp e eu respondo confirmando."/>
      <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-border bg-card p-6 shadow-glow sm:p-8">
        <p className="text-sm font-bold uppercase tracking-widest text-primary">1. Escolha o dia</p>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {dias.map((d,i)=><button key={d.toISOString()} type="button" aria-pressed={dia===i} onClick={()=>setDia(i)} className={`rounded-xl border px-2 py-3 text-center ${dia===i?"border-primary bg-primary text-primary-foreground":"border-border bg-background"}`}>
            <span className="block text-xs font-semibold capitalize">{d.toLocaleDateString("pt-BR",{weekday:"short"}).replace(".","")}</span>
            <span className="mt-1 block font-display text-lg font-extrabold">{d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"})}</span>
          </button>)}
        </div>
        <p className="mt-8 text-sm font-bold uppercase tracking-widest text-primary">2. Escolha a hora</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {horarios.map(h=><button key={h} type="button" aria-pressed={hora===h} onClick={()=>setHora(h)} className={`rounded-full border px-5 py-3 font-bold ${hora===h?"border-primary bg-primary text-primary-foreground":"border-border bg-background"}`}>{h}</button>)}
        </div>
        <a href={link??"#agendamento"} aria-disabled={!link} onClick={e=>{if(!link)e.preventDefault();}} className={`mt-8 flex items-center justify-center rounded-full px-7 py-4 font-bold ${link?"bg-primary text-primary-foreground":"cursor-not-allowed bg-muted text-muted-foreground"}`}>
          {hora?`Confirmar ${dataTexto} às ${hora} no WhatsApp`:"Escolha um horário para confirmar"}
        </a>
        <p className="mt-4 text-center text-xs text-muted-foreground">Atendimento de segunda a sábado. A confirmação final do horário é feita no WhatsApp.</p>
      </div>
    </div>
  </section>;
}

function Diagnostico() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sent" | "unconfigured">("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = schema.safeParse(Object.fromEntries(fd));
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) { const k = i.path[0]; if (typeof k === "string") errs[k] = i.message; }
      setErrors(errs);
      return;
    }
    setErrors({});
    const msg = `Olá! Quero um diagnóstico.\nNome: ${r.data.nome}\nSegmento: ${r.data.segmento}\nContato: ${r.data.contato}`;
    const link = whatsappLink(msg);
    if (!link) { setStatus("unconfigured"); return; }
    window.open(link, "_blank", "noopener,noreferrer");
    setStatus("sent");
  }

  const field = "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-hidden focus:border-primary focus:ring-2 focus:ring-ring";
  return (
    <section id="diagnostico" aria-labelledby="g-t" className="scroll-mt-20 px-5 py-14 sm:py-20">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Diagnóstico gratuito</p>
          <h2 id="g-t" className="mt-3 text-3xl font-black sm:text-4xl">Pare de perder tempo e dinheiro por falta de um site profissional.</h2>
          <p className="mt-4 text-muted-foreground">Entre em contato com a AVORA e descubra como uma presença digital profissional pode ajudar sua empresa a conquistar novas oportunidades. Atendemos São José dos Campos e todo o Brasil.</p>
        </div>
        <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-6">
          {(["segmento", "nome", "contato"] as const).map((k) => {
            const label = { segmento: "Segmento do seu negócio", nome: "Seu nome", contato: "WhatsApp ou e-mail" }[k];
            const ph = { segmento: "Ex.: clínica, restaurante, loja", nome: "Como podemos te chamar?", contato: "(00) 00000-0000" }[k];
            const err = errors[k];
            return (
              <div key={k} className="mb-4">
                <label htmlFor={k} className="text-sm font-semibold">{label}</label>
                <input id={k} name={k} placeholder={ph} className={field} aria-invalid={!!err} aria-describedby={err ? `${k}-e` : undefined}
                  autoComplete={k === "nome" ? "name" : k === "contato" ? "tel" : "organization-title"} />
                {err && <p id={`${k}-e`} className="mt-1 text-sm text-destructive">{err}</p>}
              </div>
            );
          })}
          <button type="submit" className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-bold text-primary-foreground hover:opacity-90">
            {CTA} <ArrowRight className="h-5 w-5" aria-hidden />
          </button>
          <div aria-live="polite" className="mt-4 text-sm">
            {status === "sent" && <p className="text-primary">Continue no WhatsApp e toque em enviar para iniciar a conversa.</p>}
            {status === "unconfigured" && <p className="text-muted-foreground">O envio ainda não está configurado: o número de WhatsApp desta página não foi definido. Seus dados não foram enviados.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}