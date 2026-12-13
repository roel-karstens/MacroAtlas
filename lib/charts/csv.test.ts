import { describe, expect, it } from "vitest";
import { toCsv } from "@/lib/charts/csv";

describe("csv", () => {
  it("quotes cells that contain commas or quotes", () => {
    expect(toCsv(["Note"], [['say "hello", then stop']])).toBe('Note\r\n"say ""hello"", then stop"');
  });
});
