import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import {
  ArrowRight, Search, Smartphone, Gauge, ShieldCheck, MessageCircle, LayoutTemplate,
  Building2, AppWindow, Check, ChevronDown,
} from "lucide-react";
import { whatsappLink } from "@/lib/site-config";

const TITLE = "Central de Marketing N1 — Sites que trazem clientes pelo Google";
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
      { name: "theme-color", content: "#171717" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Central de Marketing N1",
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

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Beneficios />
        <Ofertas />
        <Demos />
        <Processo />
        <Faq />
        <Diagnostico />
      </main>
      <footer className="border-t border-border px-5 py-10 text-center text-sm text-muted-foreground">
        <p className="font-display font-extrabold text-foreground">Central de Marketing <span className="text-primary">N1</span></p>
        <p className="mt-2">Sites, landing pages e aplicativos para negócios locais.</p>
        <p className="mt-4">© {new Date().getFullYear()} Central de Marketing N1</p>
      </footer>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#conteudo" className="font-display text-lg font-black tracking-tight">
          Central de Marketing <span className="text-primary">N1</span>
        </a>
        <nav aria-label="Principal" className="hidden gap-6 text-sm text-muted-foreground md:flex">
          <a href="#ofertas" className="hover:text-foreground">Ofertas</a>
          <a href="#demos" className="hover:text-foreground">Demonstrações</a>
          <a href="#processo" className="hover:text-foreground">Processo</a>
          <a href="#faq" className="hover:text-foreground">Dúvidas</a>
        </nav>
        <a href="#diagnostico" className="shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
          Diagnóstico
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-12 md:pb-24 md:pt-20">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium uppercase tracking-widest text-primary">
            <Search className="h-3.5 w-3.5" aria-hidden /> Presença digital que vende
          </p>
          <h1 className="mt-5 text-4xl font-black leading-[1.05] sm:text-5xl lg:text-6xl">
            Quando seu cliente pesquisa no Google, ele encontra <span className="text-primary">você</span> ou seu concorrente?
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Criamos landing pages, sites e aplicativos rápidos, bonitos no celular e preparados para o Google —
            com um caminho direto para o cliente falar com você.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#diagnostico" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-bold text-primary-foreground shadow-glow hover:opacity-90">
              {CTA} <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
            <a href="#ofertas" className="inline-flex items-center justify-center rounded-full border border-border px-7 py-4 text-base font-semibold hover:bg-muted">
              Ver preços
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Landing pages a partir de R$600.</p>
        </div>
        <DeviceMockup />
      </div>
    </section>
  );
}

function DeviceMockup() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-label="Ilustração conceitual de um site em computador e celular" role="img">
      <div className="rounded-2xl border border-border bg-card p-2 shadow-glow">
        <div className="flex gap-1.5 px-2 py-1.5"><span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" /><span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" /><span className="h-2.5 w-2.5 rounded-full bg-primary" /></div>
        <div className="rounded-xl bg-light p-5 text-light-foreground">
          <div className="flex items-center justify-between"><div className="h-3 w-20 rounded bg-light-foreground" /><div className="h-6 w-16 rounded-full bg-primary" /></div>
          <div className="mt-6 h-5 w-3/4 rounded bg-light-foreground" />
          <div className="mt-2 h-5 w-1/2 rounded bg-light-foreground" />
          <div className="mt-4 h-2.5 w-full rounded bg-light-foreground/20" />
          <div className="mt-1.5 h-2.5 w-5/6 rounded bg-light-foreground/20" />
          <div className="mt-5 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-14 rounded-lg bg-light-foreground/10" />)}</div>
        </div>
      </div>
      <div className="absolute -bottom-8 -left-2 w-28 rounded-[1.4rem] border-4 border-card bg-light p-2 shadow-glow sm:w-32">
        <div className="mx-auto h-1 w-8 rounded bg-light-foreground/30" />
        <div className="mt-3 h-3 w-3/4 rounded bg-light-foreground" />
        <div className="mt-1.5 h-3 w-1/2 rounded bg-light-foreground" />
        <div className="mt-3 h-10 rounded-md bg-light-foreground/10" />
        <div className="mt-3 h-5 rounded-full bg-primary" />
      </div>
      <p className="mt-12 text-center text-xs text-muted-foreground">Ilustração conceitual</p>
    </div>
  );
}

const beneficios = [
  { icon: Search, t: "Pronto para o Google", d: "Títulos, descrições, estrutura de dados e páginas organizadas para buscadores entenderem seu negócio." },
  { icon: Smartphone, t: "Feito para o celular", d: "Pensado primeiro para a tela do celular, de onde vem a maior parte de quem chega pelo Instagram." },
  { icon: Gauge, t: "Carrega rápido", d: "Código leve e imagens otimizadas: menos espera, menos gente desistindo antes de ver sua oferta." },
  { icon: MessageCircle, t: "Contato em um toque", d: "Botões que levam direto para o seu WhatsApp ou formulário, sem o cliente se perder." },
  { icon: ShieldCheck, t: "Seguro (HTTPS)", d: "Endereço com cadeado de segurança, que passa confiança e é exigido pelos navegadores." },
  { icon: LayoutTemplate, t: "Acessível", d: "Contraste, textos legíveis e navegação por teclado para atender todo tipo de visitante." },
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

function Beneficios() {
  return (
    <section aria-labelledby="b-t" className="bg-light px-5 py-20 text-light-foreground">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Benefícios</p>
          <h2 id="b-t" className="mt-3 text-3xl font-black sm:text-4xl">O que seu site precisa ter para trabalhar por você</h2>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {beneficios.map(({ icon: Icon, t, d }) => (
            <li key={t} className="rounded-2xl border border-light-foreground/10 p-6">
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

const ofertas = [
  { icon: LayoutTemplate, nome: "Landing page", preco: "a partir de R$600", desc: "Uma página focada em uma oferta, ideal para campanhas e para o link da bio.", itens: ["Página única de alta conversão", "Botão de WhatsApp", "Pronta para Google e celular"], destaque: true },
  { icon: Building2, nome: "Site institucional", preco: "R$1.000 a R$2.000", desc: "Site completo com páginas de serviços, sobre e contato para fortalecer sua marca.", itens: ["Várias páginas", "Estrutura para o Google", "Formulário de contato"], destaque: false },
  { icon: AppWindow, nome: "Aplicativo simples", preco: "a partir de R$500", desc: "Ferramentas sob medida, como agendamentos ou catálogos. Escopo sob avaliação.", itens: ["Funciona no navegador e celular", "Escopo definido com você", "Valor final após avaliação"], destaque: false },
];

function Ofertas() {
  return (
    <section id="ofertas" aria-labelledby="o-t" className="scroll-mt-20 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Ofertas</p>
          <h2 id="o-t" className="mt-3 text-3xl font-black sm:text-4xl">Preços claros, sem surpresa</h2>
          <p className="mt-4 text-muted-foreground">Valores de referência. O orçamento final depende do seu projeto.</p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {ofertas.map(({ icon: Icon, nome, preco, desc, itens, destaque }) => (
            <article key={nome} className={`flex flex-col rounded-2xl border p-7 ${destaque ? "border-primary bg-card shadow-glow" : "border-border bg-card"}`}>
              <Icon className="h-7 w-7 text-primary" aria-hidden />
              <h3 className="mt-4 text-xl font-extrabold">{nome}</h3>
              <p className="mt-2 font-display text-3xl font-black text-primary">{preco}</p>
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
  { seg: "Clínica / saúde", titulo: "Agende sua avaliação", cor: "bg-primary" },
  { seg: "Restaurante", titulo: "Cardápio e pedidos", cor: "bg-light-foreground" },
  { seg: "Serviços locais", titulo: "Orçamento em minutos", cor: "bg-primary" },
];

function Demos() {
  return (
    <section id="demos" aria-labelledby="d-t" className="scroll-mt-20 border-y border-border bg-card px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Demonstrações</p>
          <h2 id="d-t" className="mt-3 text-3xl font-black sm:text-4xl">Como seu projeto pode ficar</h2>
          <p className="mt-4 text-muted-foreground">Exemplos conceituais criados para ilustrar estilos. Não são clientes reais.</p>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {demos.map((d) => (
            <li key={d.seg} className="rounded-2xl border border-border bg-background p-4">
              <div className="rounded-xl bg-light p-4 text-light-foreground" role="img" aria-label={`Ilustração conceitual de site para ${d.seg}`}>
                <div className={`h-24 rounded-lg ${d.cor}`} />
                <p className="mt-3 font-display text-base font-extrabold">{d.titulo}</p>
                <div className="mt-2 h-2 w-4/5 rounded bg-light-foreground/20" />
                <div className="mt-1.5 h-2 w-3/5 rounded bg-light-foreground/20" />
                <div className="mt-4 h-7 w-28 rounded-full bg-primary" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-2">
                <p className="font-semibold">{d.seg}</p>
                <span className="shrink-0 rounded-full border border-primary px-2.5 py-0.5 text-xs font-semibold text-primary">Conceitual</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const passos = [
  { t: "Diagnóstico", d: "Você conta sobre seu negócio e o que precisa. Analisamos sua presença atual." },
  { t: "Proposta", d: "Enviamos escopo, prazo e valor por escrito antes de começar." },
  { t: "Criação", d: "Desenvolvemos o layout e o conteúdo, com ajustes a partir do seu retorno." },
  { t: "No ar", d: "Publicamos no seu domínio e configuramos o contato pelo WhatsApp." },
];

function Processo() {
  return (
    <section id="processo" aria-labelledby="p-t" className="scroll-mt-20 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Processo</p>
          <h2 id="p-t" className="mt-3 text-3xl font-black sm:text-4xl">Do primeiro contato ao site no ar</h2>
        </div>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {passos.map((p, i) => (
            <li key={p.t} className="rounded-2xl border border-border p-6">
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
];

function Faq() {
  return (
    <section id="faq" aria-labelledby="f-t" className="scroll-mt-20 bg-light px-5 py-20 text-light-foreground">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Dúvidas frequentes</p>
          <h2 id="f-t" className="mt-3 text-3xl font-black sm:text-4xl">Domínio, hospedagem e orçamento</h2>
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
    <section id="diagnostico" aria-labelledby="g-t" className="scroll-mt-20 px-5 py-20">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Diagnóstico gratuito</p>
          <h2 id="g-t" className="mt-3 text-3xl font-black sm:text-4xl">Descubra o que falta para o cliente te encontrar</h2>
          <p className="mt-4 text-muted-foreground">Preencha os dados e continue a conversa pelo WhatsApp. Sem compromisso.</p>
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
            {status === "sent" && <p className="text-primary">Abrimos o WhatsApp com sua mensagem. É só tocar em enviar.</p>}
            {status === "unconfigured" && <p className="text-muted-foreground">O envio ainda não está configurado: o número de WhatsApp desta página não foi definido. Seus dados não foram enviados.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}