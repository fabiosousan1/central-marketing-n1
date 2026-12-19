import { describe, expect, it } from "vitest";
import { avaliarIntelligence } from "@/lib/avora-intelligence";

describe("Avora Intelligence", () => {
  it("recomenda landing page para pedido de orçamento", () => {
    const r = avaliarIntelligence({
      presenca: "so-rede-social",
      objetivo: "orcamento",
      origem: "instagram",
      prazo: "mes",
      conteudo: "parcial",
      atendimento: "manual",
    });
    expect(r.recomendacao).toContain("Landing page");
    expect(r.prioridades).toHaveLength(3);
  });

  it("recomenda mapear rotina antes de aplicativo", () => {
    const r = avaliarIntelligence({
      presenca: "site-bom",
      objetivo: "automatizar",
      origem: "google",
      prazo: "pesquisando",
      conteudo: "pronto",
      atendimento: "equipe",
    });
    expect(r.recomendacao).toContain("mapear a rotina");
    expect(r.nivel).toBe("Base pronta para otimizar");
  });
});
