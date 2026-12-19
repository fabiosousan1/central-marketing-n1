export type IntelligenceAnswers = {
  presenca: string;
  objetivo: string;
  origem: string;
  prazo: string;
  conteudo: string;
  atendimento: string;
};

export type IntelligenceResult = {
  nivel: string;
  resumo: string;
  recomendacao: string;
  prioridades: string[];
};

export function avaliarIntelligence(a: IntelligenceAnswers): IntelligenceResult {
  const prioridades: string[] = [];

  if (a.presenca === "nao-aparece" || a.presenca === "so-rede-social") {
    prioridades.push("Criar uma página própria para o cliente encontrar a empresa fora das redes sociais.");
  } else if (a.presenca === "site-antigo") {
    prioridades.push("Atualizar a página atual para celular, leitura rápida e contato direto.");
  } else {
    prioridades.push("Aproveitar a presença atual e melhorar o caminho até o pedido de orçamento.");
  }

  if (a.objetivo === "orcamento") prioridades.push("Colocar uma oferta clara e um botão de WhatsApp visível em toda a página.");
  if (a.objetivo === "agendamento") prioridades.push("Organizar serviços, horários e confirmação pelo WhatsApp em um caminho simples.");
  if (a.objetivo === "apresentar") prioridades.push("Apresentar empresa, serviços, diferenciais e formas de contato com credibilidade.");
  if (a.objetivo === "automatizar") prioridades.push("Mapear a tarefa repetitiva antes de construir um aplicativo ou automação.");

  if (a.origem === "google") prioridades.push("Estruturar título, texto e páginas para a busca que o cliente já faz.");
  if (a.origem === "instagram") prioridades.push("Transformar o interesse das redes sociais em conversa e pedido de orçamento.");
  if (a.origem === "indicacao") prioridades.push("Facilitar o compartilhamento de um link profissional depois da indicação.");
  if (a.origem === "anuncios") prioridades.push("Preparar uma página de destino alinhada ao anúncio e ao próximo passo.");

  if (a.conteudo !== "pronto") prioridades.push("Organizar logo, fotos, serviços e textos antes da construção para não travar o projeto.");
  if (a.atendimento === "demora" || a.atendimento === "manual") prioridades.push("Definir mensagens e respostas rápidas para nenhum contato ficar sem retorno.");

  const recomendacao =
    a.objetivo === "automatizar"
      ? "Aplicativo ou automação sob medida, depois de mapear a rotina"
      : a.objetivo === "apresentar"
        ? "Site institucional"
        : a.objetivo === "agendamento"
          ? "Página com agendamento pelo WhatsApp"
          : "Landing page focada em pedidos de orçamento";

  const nivel =
    a.presenca === "site-bom" && a.conteudo === "pronto"
      ? "Base pronta para otimizar"
      : a.presenca === "nao-aparece"
        ? "Presença digital inicial"
        : "Presença em construção";

  return {
    nivel,
    resumo:
      a.prazo === "pesquisando"
        ? "Você está comparando caminhos. O próximo passo é confirmar a prioridade antes de investir."
        : "Seu objetivo está claro. O próximo passo é validar conteúdo, prazo e caminho de contato em uma conversa curta.",
    recomendacao,
    prioridades: prioridades.slice(0, 3),
  };
}
