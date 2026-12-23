import { describe, it, expect } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("deve formatar uma data no padrão brasileiro", () => {
    expect(formatDate("2026-12-23T12:00:00")).toBe("23/12/2026");
  });

  it("deve lançar um erro quando receber uma data inválida", () => {
    expect(() => formatDate("data inválida")).toThrow(TypeError);
  });
});