import { describe, it, expect } from "vitest";
import { getAttendanceBadge, getRowBgClass } from "./drilldownUtils";

describe("getAttendanceBadge", () => {
  it("возвращает secondary для total=0", () => {
    expect(getAttendanceBadge(0, 0)).toEqual({ variant: "secondary", text: "—" });
  });

  it("возвращает default (>= 95%)", () => {
    const result = getAttendanceBadge(100, 3);
    expect(result.variant).toBe("default");
    expect(result.text).toBe("97%");
  });

  it("возвращает outline (90-94%)", () => {
    const result = getAttendanceBadge(100, 8);
    expect(result.variant).toBe("outline");
    expect(result.text).toBe("92%");
  });

  it("возвращает destructive (< 90%)", () => {
    const result = getAttendanceBadge(100, 15);
    expect(result.variant).toBe("destructive");
    expect(result.text).toBe("85%");
  });
});

describe("getRowBgClass", () => {
  it("пустая строка для total=0", () => {
    expect(getRowBgClass(0, 0)).toBe("");
  });

  it("зелёный >= 95%", () => {
    expect(getRowBgClass(100, 3)).toContain("green");
  });

  it("жёлтый 90-94%", () => {
    expect(getRowBgClass(100, 8)).toContain("yellow");
  });

  it("красный < 90%", () => {
    expect(getRowBgClass(100, 15)).toContain("red");
  });
});
