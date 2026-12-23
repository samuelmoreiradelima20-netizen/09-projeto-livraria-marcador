import { describe, it, expect } from "vitest";
import { formatCurrency } from "./formatCurrency";

describe("formatCurrency", () => {
  it("deve formatar um número como moeda brasileira", () => {
    expect(formatCurrency(1500)).toBe("R$ 1.500,00");
  });

  it("deve lançar um erro quando receber um valor inválido", () => {
    expect(() => formatCurrency("1500")).toThrow(TypeError);
  });
});