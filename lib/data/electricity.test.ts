import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { citedDayAhead } from "@/lib/data/cited-day-ahead";
import { electricityFacts, electricityShortAnswer, euMembers } from "@/lib/data/electricity";

describe("dutch electricity", () => {
  const facts = electricityFacts();

  it("matches the CBS normalised consumption anchors", () => {
    expect(facts.renewable.normalisedMlnKwh).toBe(66447);
    expect(facts.renewable.normalisedShare2025).toBe(55.07);
    expect(facts.renewable.normalisedShare2024).toBe(50.62);
    expect(facts.cbs.windSolarShare).toBeCloseTo(43.1, 1);
    expect(facts.cbs.windShare).toBeCloseTo(24.1, 1);
    expect(facts.cbs.fossilShare).toBeCloseTo(48.0, 1);
    expect(facts.cbs.gasShare).toBeGreaterThan(facts.cbs.coalShare);
  });

  it("matches Ember’s EU wind and solar share and a different Dutch boundary", () => {
    expect(facts.ember.euWindSolar).toBe(30.2);
    expect(facts.ember.nlWindSolar).toBeCloseTo(46.1, 1);
    expect(facts.ember.nlWind).toBeCloseTo(25.0, 1);
    expect(facts.ember.nlFossil).toBeCloseTo(45.8, 1);
    expect(euMembers()).toHaveLength(27);
    expect(facts.cbs.windSolarShare).toBeLessThan(44);
  });

  it("recomputes the dunkelflaute from the generation snapshot", () => {
    expect(facts.nl.eventWindSolarGw).toBeCloseTo(0.63, 2);
    expect(facts.nl.eventGasGw).toBeCloseTo(9.73, 2);
    expect(facts.nl.yearWindSolarGw).toBeCloseTo(5.96, 2);
    expect(facts.nl.yearGasGw).toBeCloseTo(4.26, 2);
    expect(facts.nl.nightMinGw).toBeCloseTo(11.89, 2);
    expect(facts.nl.hourlyPeakGw).toBeCloseTo(19.03, 2);
    expect(facts.nl.completeHours).toBeGreaterThan(8700);
    expect((facts.nl.hourlyPeakGw ?? 0) - (facts.nl.hourlyAt500Gw ?? 0)).toBeCloseTo(4.97, 1);
    expect(facts.de.eventWindSolarGw).toBeCloseTo(4.99, 2);
    expect(facts.de.yearWindSolarGw).toBeCloseTo(25.14, 1);
    expect(facts.de.eventWindSolarGw).toBeLessThan(facts.de.yearWindSolarGw / 3);
  });

  it("does not store a price series", () => {
    const nl = readFileSync("data/energy/energy-charts-nl.json", "utf8");
    const de = readFileSync("data/energy/energy-charts-de-hourly.json", "utf8");
    expect(nl).not.toMatch(/day_ahead|epex|EUR \/ MWh/i);
    expect(de).not.toMatch(/day_ahead|epex|EUR \/ MWh/i);
    expect(citedDayAhead.hoursAbove500).toBe(29);
    expect(citedDayAhead.hoursInEvent).toBe(120);
    expect(citedDayAhead.nlQuarter.eurPerMwh).toBe(925.32);
    expect(citedDayAhead.dk1SameQuarter.eurPerMwh).toBe(1004.02);
    expect(Object.keys(citedDayAhead)).not.toContain("series");
  });

  it("keeps the short answer short", () => {
    const words = electricityShortAnswer().split(/\s+/).filter(Boolean);
    expect(words.length).toBeGreaterThan(20);
    expect(words.length).toBeLessThanOrEqual(60);
  });
});
