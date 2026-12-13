import { describe, expect, it } from "vitest";
import { digitalIndicators, indicatorById } from "@/lib/content/digital-indicators";
import { sourceById } from "@/lib/content/sources";
import { edgeTypes, systemEdges, systemNodes } from "@/lib/content/system-map";

const edgeTypeIds = new Set(edgeTypes.map((layer) => layer.id));
const evidence = new Set(["observation", "mechanism", "rule", "scenario"]);

describe("system map integrity", () => {
  it("gives every edge a type and an evidence label", () => {
    expect(systemEdges.length).toBeGreaterThan(0);
    for (const edge of systemEdges) {
      expect(edgeTypeIds.has(edge.type), edge.label).toBe(true);
      expect(evidence.has(edge.evidence), edge.label).toBe(true);
      expect(systemNodes.some((node) => node.id === edge.from), edge.from).toBe(true);
      expect(systemNodes.some((node) => node.id === edge.to), edge.to).toBe(true);
    }
  });

  it("requires a real source on every observation edge", () => {
    const observed = systemEdges.filter((edge) => edge.evidence === "observation");
    expect(observed.length).toBeGreaterThan(0);
    for (const edge of observed) {
      expect(edge.sourceId, edge.label).toBeTruthy();
      expect(sourceById(edge.sourceId ?? "")?.title, edge.label).toBeTruthy();
    }
  });

  it("keeps cause and policy off until the reader turns them on", () => {
    expect(edgeTypes.find((layer) => layer.id === "cause")?.defaultOn).toBe(false);
    expect(edgeTypes.find((layer) => layer.id === "policy")?.defaultOn).toBe(false);
    expect(edgeTypes.find((layer) => layer.id === "physical")?.defaultOn).toBe(true);
  });

  it("states the hyperscale rule as a draft and does not treat it as settled law", () => {
    const policy = systemNodes.find((node) => node.id === "policy");
    expect(policy?.nlAnchor.text).toBe(
      "Draft cabinet decision of 10 June 2022 limiting hyperscale data centres to two areas; current legal status not verified.",
    );
    const blob = JSON.stringify({ systemNodes, systemEdges, digitalIndicators });
    expect(blob).not.toMatch(/final cabinet decision/i);
    expect(blob).not.toMatch(/Enexis/);
  });

  it("resolves every node anchor and indicator", () => {
    for (const node of systemNodes) {
      expect(node.layer).toBeTruthy();
      expect(node.short).toBeTruthy();
      expect(sourceById(node.nlAnchor.sourceId)?.title, node.id).toBeTruthy();
      expect(node.indicatorIds.length, node.id).toBeGreaterThan(0);
      for (const indicatorId of node.indicatorIds) {
        expect(indicatorById(indicatorId)?.name, indicatorId).toBeTruthy();
      }
    }
  });
});
