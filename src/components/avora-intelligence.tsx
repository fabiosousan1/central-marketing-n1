import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BrainCircuit, Check, MessageCircle, RotateCcw, Sparkles } from "lucide-react";
import { avaliarIntelligence, type IntelligenceAnswers } from "@/lib/avora-intelligence";
import { whatsappLink } from "@/lib/site-config";
import { avoraIntelligenceFoto } from "@/assets/avora-intelligence-foto";

type Key = keyof IntelligenceAnswers;
const perguntas: { key: Key; titulo: string; ajuda: string; opcoes: [string, string][] }[] = [
  {
    key: "presenca",
    titulo: "Quando o cliente pesquisa sua empresa, o que ele encontra?",
    ajuda: "Escolha a situação mais próxima da realidade hoje.",
    opcoes: [
      ["nao-aparece", "Quase nada aparece"],
      ["so-rede-social", "Só rede social ou perfil no Google"],
      ["site-antigo", "Um site antigo ou difícil de usar no celular"],
      ["site-bom", "Um site bom, mas ele gera poucos contatos"],
    ],
  },
  {
    key: "objetivo",
    titulo: "Qual resultado você quer primeiro?",
    ajuda: "Uma página boa começa com uma ação principal.",
    opcoes: [
      ["orcamento", "Receber pedidos de orçamento"],
      ["agendamento", "Receber agendamentos"],
      ["apresentar", "Apresentar a empresa com credibilidade"],
      ["automatizar", "Automatizar uma rotina da empresa"],
    ],
  },
  {
    key: "origem",
    titulo: "De onde seus clientes chegam hoje?",
    ajuda: "Isso define onde a página precisa trabalhar mais.",
    opcoes: [
      ["indicacao", "Indicação"],
      ["instagram", "Instagram e outras redes sociais"],
      ["google", "Pesquisa no Google"],
      ["anuncios", "Anúncios"],
    ],
  },
  {
    key: "prazo",
    titulo: "Qual é o seu momento?",
    ajuda: "Sem promessa automática: prazo real depende de conteúdo e aprovação.",
    opcoes: [
      ["semana", "Quero começar agora"],
      ["mes", "Quero resolver neste mês"],
      ["pesquisando", "Estou pesquisando e comparando"],
    ],
  },
  {
    key: "conteudo",
    titulo: "Você já tem logo, fotos e textos da empresa?",
    ajuda: "Conteúdo organizado evita atraso no projeto.",
    opcoes: [
      ["pronto", "Sim, está organizado"],
      ["parcial", "Tenho uma parte"],
      ["nao", "Ainda não tenho"],
    ],
  },
  {
    key: "atendimento",
    titulo: "Como o contato é atendido hoje?",
    ajuda: "A página precisa entregar a pessoa para um atendimento que responde.",
    opcoes: [
      ["manual", "WhatsApp manual"],
      ["demora", "Às vezes demora para responder"],
      ["equipe", "Tem pessoa ou equipe responsável"],
      ["automacao", "Quero organizar respostas e triagem"],
    ],
  },
];

const vazio: Partial<IntelligenceAnswers> = {};

export function AvoraIntelligence() {
  const [etapa, setEtapa] = useState(0);
  const [respostas, setRespostas] = useState<Partial<IntelligenceAnswers>>(vazio);
  const [empresa, setEmpresa] = useState("");
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const completo = perguntas.every((p) => respostas[p.key]);
  const resultado = useMemo(
    () => (completo && mostrarResultado ? avaliarIntelligence(respostas as IntelligenceAnswers) : null),
    [completo, mostrarResultado, respostas],
  );
  const atual = perguntas[etapa]!;
  const progresso = resultado ? 100 : Math.round(((etapa + (respostas[atual.key] ? 1 : 0)) / perguntas.length) * 100);

  function escolher(valor: string) {
    setRespostas((r) => ({ ...r, [atual.key]: valor }));
  }

  function reiniciar() {
    setRespostas(vazio);
    setEmpresa("");
    setEtapa(0);
    setMostrarResultado(false);
  }

  function revisarRespostas() {
    setMostrarResultado(false);
    setEtapa(perguntas.length - 1);
  }

  const rotulo = (key: Key) => {
    const pergunta = perguntas.find((p) => p.key === key);
    return pergunta?.opcoes.find(([valor]) => valor === respostas[key])?.[1] ?? "";
  };

  const mensagem = resultado
    ? [
        "Olá! Fiz o diagnóstico Avora Intelligence no site.",
        empresa.trim() ? `Empresa ou segmento: ${empresa.trim()}` : "",
        `Presença atual: ${rotulo("presenca")}`,
        `Objetivo: ${rotulo("objetivo")}`,
        `Origem dos clientes: ${rotulo("origem")}`,
        `Momento: ${rotulo("prazo")}`,
        `Conteúdo: ${rotulo("conteudo")}`,
        `Atendimento: ${rotulo("atendimento")}`,
        `Resultado na tela: ${resultado.nivel}. Recomendação inicial: ${resultado.recomendacao}.`,
        "Quero conversar sobre o próximo passo.",
      ]
        .filter(Boolean)
        .join("\n")
    : "";
  const link = resultado ? whatsappLink(mensagem) : null;

  return (
    <section id="avora-intelligence" aria-labelledby="avora-intelligence-title" className="scroll-mt-20 px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-primary/30 bg-card shadow-glow">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden bg-primary p-7 text-primary-foreground sm:p-10">
            <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[36px] border-white/15" />
            <p className="relative inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest">
              <BrainCircuit className="h-4 w-4" aria-hidden /> Avora Intelligence
            </p>
            <h2 id="avora-intelligence-title" className="relative mt-6 text-3xl font-black leading-tight sm:text-5xl">
              Descubra o próximo passo digital da sua empresa.
            </h2>
            <p className="relative mt-5 max-w-md text-primary-foreground/85">
              Responda seis perguntas e veja na tela uma recomendação inicial de página, site, agendamento ou automação. Depois, continue no WhatsApp da AVORA com o resumo pronto.
            </p>
            <ul className="relative mt-8 space-y-3 text-sm font-semibold">
              {["Diagnóstico inicial na própria tela", "Sem cadastro para ver o resultado", "Resumo pronto para o WhatsApp"].map((item) => (
                <li key={item} className="flex gap-3"><Check className="h-5 w-5 shrink-0" aria-hidden />{item}</li>
              ))}
            </ul>
            <figure className="relative mt-6 lg:mt-8">
              <img
                src={avoraIntelligenceFoto}
                alt="Fábio Sousa, fundador da AVORA, sentado em escritório com a marca Avora Intelligence ao fundo"
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
                className="h-44 w-full rounded-3xl object-cover object-[center_18%] shadow-glow sm:h-60 lg:aspect-[4/3] lg:h-auto"
              />
            </figure>
            <p className="relative mt-6 text-xs text-primary-foreground/75">
              Suas respostas ficam nesta tela e só são enviadas se você tocar no botão do WhatsApp e confirmar o envio.
            </p>
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex items-center justify-between gap-4 text-sm font-bold">
              <span>{resultado ? "Seu diagnóstico inicial" : `Pergunta ${etapa + 1} de ${perguntas.length}`}</span>
              <span className="text-primary">{progresso}%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
              <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${progresso}%` }} />
            </div>

            {!resultado ? (
              <div className="mt-8">
                <h3 className="text-2xl font-black leading-tight">{atual.titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{atual.ajuda}</p>
                <div className="mt-6 grid gap-3" role="radiogroup" aria-label={atual.titulo}>
                  {atual.opcoes.map(([valor, texto]) => {
                    const ativo = respostas[atual.key] === valor;
                    return (
                      <button
                        key={valor}
                        type="button"
                        role="radio"
                        aria-checked={ativo}
                        onClick={() => escolher(valor)}
                        className={`min-h-14 rounded-2xl border px-5 py-4 text-left font-semibold transition ${ativo ? "border-primary bg-primary text-primary-foreground shadow-glow" : "border-border bg-background hover:border-primary/60 hover:bg-muted"}`}
                      >
                        {texto}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-8 flex gap-3">
                  <button
                    type="button"
                    disabled={etapa === 0}
                    onClick={() => setEtapa((e) => Math.max(0, e - 1))}
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-border px-5 font-bold disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="mr-2 h-5 w-5" aria-hidden /> Voltar
                  </button>
                  {etapa === perguntas.length - 1 ? (
                    <button
                      type="button"
                      disabled={!completo}
                      onClick={() => setMostrarResultado(true)}
                      className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-primary px-5 font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Sparkles className="mr-2 h-5 w-5" aria-hidden /> Ver meu diagnóstico
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!respostas[atual.key]}
                      onClick={() => setEtapa((e) => Math.min(perguntas.length - 1, e + 1))}
                      className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-primary px-5 font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Continuar <ArrowRight className="ml-2 h-5 w-5" aria-hidden />
                    </button>
                  )}
                </div>
                {etapa === perguntas.length - 1 && respostas[atual.key] && (
                  <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
                    <Sparkles className="h-4 w-4" aria-hidden /> Confira sua escolha e toque em Ver meu diagnóstico quando estiver pronto. Você também pode voltar para revisar as respostas anteriores.
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-8" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">{resultado.nivel}</p>
                <h3 className="mt-3 text-3xl font-black leading-tight">{resultado.recomendacao}</h3>
                <p className="mt-4 text-muted-foreground">{resultado.resumo}</p>
                <ol className="mt-6 space-y-3">
                  {resultado.prioridades.map((prioridade, i) => (
                    <li key={prioridade} className="flex gap-3 rounded-2xl border border-border bg-background p-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-black text-primary-foreground">{i + 1}</span>
                      <span className="font-medium">{prioridade}</span>
                    </li>
                  ))}
                </ol>
                <label htmlFor="intelligence-empresa" className="mt-6 block text-sm font-bold">
                  Empresa ou segmento, se quiser incluir no resumo
                </label>
                <input
                  id="intelligence-empresa"
                  value={empresa}
                  onChange={(e) => setEmpresa(e.target.value.slice(0, 80))}
                  placeholder="Ex.: clínica em São José dos Campos"
                  className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-hidden focus:border-primary focus:ring-2 focus:ring-ring"
                />
                {link ? (
                  <a href={link} target="_blank" rel="noreferrer" className="mt-5 flex min-h-14 items-center justify-center rounded-full bg-primary px-6 py-4 text-center font-black text-primary-foreground shadow-glow hover:opacity-90">
                    <MessageCircle className="mr-2 h-5 w-5" aria-hidden /> Continuar no WhatsApp da AVORA
                  </a>
                ) : (
                  <p className="mt-5 rounded-2xl border border-border bg-muted p-4 text-sm">
                    O WhatsApp desta página ainda não está configurado. Seu resultado continua visível nesta tela e nada foi enviado.
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  <button type="button" onClick={revisarRespostas} className="inline-flex min-h-11 items-center font-bold text-primary">
                    <ArrowLeft className="mr-2 h-4 w-4" aria-hidden /> Voltar e revisar respostas
                  </button>
                  <button type="button" onClick={reiniciar} className="inline-flex min-h-11 items-center font-bold text-primary">
                    <RotateCcw className="mr-2 h-4 w-4" aria-hidden /> Refazer diagnóstico
                  </button>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Este é um diagnóstico inicial feito a partir das suas respostas. A recomendação final depende da conversa, do conteúdo da empresa e da validação do projeto.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
