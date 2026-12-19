import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AvoraIntelligence } from "@/components/avora-intelligence";

const escolhas = [
  "Só rede social ou perfil no Google",
  "Receber pedidos de orçamento",
  "Instagram e outras redes sociais",
  "Quero resolver neste mês",
  "Tenho uma parte",
  "WhatsApp manual",
];

describe("Avora Intelligence, fluxo da última pergunta", () => {
  it("não pula para o resultado ao responder a última pergunta e permite revisar", () => {
    render(<AvoraIntelligence />);

    escolhas.forEach((texto, i) => {
      fireEvent.click(screen.getByRole("radio", { name: texto }));
      if (i < escolhas.length - 1) {
        fireEvent.click(screen.getByRole("button", { name: /Continuar/ }));
      }
    });

    // Última escolha continua visível e marcada, sem resultado automático.
    expect(screen.getByRole("radio", { name: "WhatsApp manual" })).toHaveAttribute("aria-checked", "true");
    expect(screen.queryByText("Seu diagnóstico inicial")).not.toBeInTheDocument();

    const ver = screen.getByRole("button", { name: /Ver meu diagnóstico/ });
    expect(ver).toBeEnabled();
    fireEvent.click(ver);
    expect(screen.getByText("Seu diagnóstico inicial")).toBeInTheDocument();

    // Voltar do resultado mantém as respostas para revisão.
    fireEvent.click(screen.getByRole("button", { name: /Voltar e revisar respostas/ }));
    expect(screen.getByText(/Pergunta 6 de 6/)).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "WhatsApp manual" })).toHaveAttribute("aria-checked", "true");

    // Trocar a última resposta e ver de novo também funciona.
    fireEvent.click(screen.getByRole("radio", { name: "Às vezes demora para responder" }));
    expect(screen.queryByText("Seu diagnóstico inicial")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Ver meu diagnóstico/ }));
    expect(screen.getByText("Seu diagnóstico inicial")).toBeInTheDocument();
  });
});
