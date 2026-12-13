"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { indicatorById } from "@/lib/content/digital-indicators";
import { sourceById } from "@/lib/content/sources";
import { edgeTypes, nodeById, systemEdges, systemNodes, type EdgeType, type SystemNode } from "@/lib/content/system-map";

const edgeStroke: Record<EdgeType, string> = {
  physical: "#141414",
  money: "#0072B2",
  cause: "#D55E00",
  policy: "#8A5EA8",
};

export function SystemMap() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [layers, setLayers] = useState<Record<EdgeType, boolean>>(() =>
    Object.fromEntries(edgeTypes.map((layer) => [layer.id, layer.defaultOn])) as Record<EdgeType, boolean>,
  );
  const rootRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelRef = useRef<HTMLElement | null>(null);
  const headingId = useId();
  const selected = selectedId ? nodeById(selectedId) : undefined;
  const visibleEdges = systemEdges.filter((edge) => layers[edge.type]);

  useEffect(() => {
    if (!selectedId) return;
    panelRef.current?.focus();
  }, [selectedId]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape" || !selectedId) return;
      const root = rootRef.current;
      if (root && event.target instanceof Node && !root.contains(event.target)) return;
      const current = selectedId;
      setSelectedId(null);
      buttonRefs.current[current]?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId]);

  return (
    <div ref={rootRef} className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)]">
      <div className="min-w-0">
        <fieldset className="mb-4">
          <legend className="mb-2 text-sm font-medium">Layers</legend>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {edgeTypes.map((layer) => (
              <label key={layer.id} className="inline-flex min-h-11 items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={layers[layer.id]}
                  onChange={() => setLayers((current) => ({ ...current, [layer.id]: !current[layer.id] }))}
                />
                {layer.label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="relative w-full overflow-hidden border border-[#e4e6ea] bg-white" style={{ aspectRatio: "100 / 120" }}>
          <svg viewBox="0 0 100 120" className="absolute inset-0 h-full w-full" role="img" aria-label="Schematic of the computing system. Solid lines are physical or money links that are switched on. Dashed lines are cause or policy links, and only appear when that layer is on. Choose a node for the written account. The drawing is not a measured flow.">
            {visibleEdges.map((edge, index) => {
              const from = nodeById(edge.from);
              const to = nodeById(edge.to);
              if (!from || !to) return null;
              const same = visibleEdges.filter((item) => item.from === edge.from && item.to === edge.to);
              const slot = same.findIndex((item) => item.label === edge.label);
              const bend = (slot - (same.length - 1) / 2) * 2.2;
              const dashed = edge.type === "cause" || edge.type === "policy";
              return (
                <line
                  key={`${edge.from}-${edge.to}-${edge.label}-${index}`}
                  x1={from.x}
                  y1={from.y + bend}
                  x2={to.x}
                  y2={to.y + bend}
                  stroke={edgeStroke[edge.type]}
                  strokeWidth="0.6"
                  strokeDasharray={dashed ? "1.6 1.2" : undefined}
                />
              );
            })}
          </svg>
          {systemNodes.map((node) => {
            const active = node.id === selectedId;
            return (
              <button
                key={node.id}
                ref={(element) => {
                  buttonRefs.current[node.id] = element;
                }}
                type="button"
                aria-pressed={active}
                aria-controls="system-node-panel"
                onClick={() => setSelectedId(node.id)}
                className={`absolute z-10 flex min-h-11 w-[28%] max-w-[9.5rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center border px-1 text-center text-sm leading-tight ${
                  active ? "border-[#141414] bg-[#141414] text-white" : "border-[#c5cad3] bg-white text-[#141414]"
                }`}
                style={{ left: `${(node.x / 100) * 100}%`, top: `${(node.y / 120) * 100}%` }}
              >
                {node.short}
              </button>
            );
          })}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#3f4651]">
          <li>Black solid: physical</li>
          <li>Blue solid: money</li>
          <li>Vermilion dashed: cause, off until selected</li>
          <li>Purple dashed: policy, off until selected</li>
        </ul>
        <ul className="mt-3 space-y-1 text-sm">
          {visibleEdges.map((edge) => (
            <li key={`${edge.from}-${edge.label}`}>
              {nodeById(edge.from)?.short} → {nodeById(edge.to)?.short}: {edge.label}. {edge.type}. {edge.evidence}.
            </li>
          ))}
        </ul>
      </div>
      <article
        id="system-node-panel"
        ref={panelRef}
        tabIndex={-1}
        aria-labelledby={headingId}
        className="border border-[#e4e6ea] p-5 outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
      >
        {selected ? <NodePanel node={selected} headingId={headingId} /> : <p id={headingId} className="text-sm leading-relaxed">Select a node. Enter opens this panel. Escape closes it.</p>}
      </article>
    </div>
  );
}

function NodePanel({ node, headingId }: { node: SystemNode; headingId: string }) {
  const indicators = node.indicatorIds.map((id) => indicatorById(id)).filter((item) => item != null);
  const anchorSource = sourceById(node.nlAnchor.sourceId);
  const incident = systemEdges.filter((edge) => edge.from === node.id || edge.to === node.id);

  return (
    <div className="space-y-3 text-sm leading-relaxed">
      <p className="text-[#3f4651]">{node.layer}</p>
      <h3 id={headingId} className="font-display text-4xl leading-none font-semibold">
        {node.label}
      </h3>
      <p>{node.role}</p>
      <p>
        <span className="font-medium">Inputs. </span>
        {node.inputs}
      </p>
      <p>
        <span className="font-medium">Outputs. </span>
        {node.outputs}
      </p>
      <p>
        <span className="font-medium">Netherlands. </span>
        {node.nlAnchor.text}{" "}
        {anchorSource ? (
          <a className="underline underline-offset-4" href={anchorSource.url}>
            {anchorSource.publisher}
          </a>
        ) : null}
      </p>
      <ul className="space-y-3">
        {indicators.map((indicator) => {
          const source = indicator.sourceId ? sourceById(indicator.sourceId) : undefined;
          return (
            <li key={indicator.id}>
              <span className="font-medium">{indicator.label}. </span>
              {indicator.name}: {indicator.value}. {indicator.unit}. {indicator.frequency}. {indicator.licence}.
              {source ? (
                <>
                  {" "}
                  <a className="underline underline-offset-4" href={source.url}>
                    Source
                  </a>
                  .
                </>
              ) : null}
            </li>
          );
        })}
      </ul>
      {incident.some((edge) => edge.notThis) ? (
        <ul className="space-y-2 text-[#3f4651]">
          {incident
            .filter((edge) => edge.notThis)
            .map((edge) => (
              <li key={`${edge.label}-not`}>{edge.notThis}</li>
            ))}
        </ul>
      ) : null}
      <p>
        <Link href="/topics/digital-infrastructure/the-physical-digital-chain" className="underline underline-offset-4">
          The essay on units
        </Link>
      </p>
    </div>
  );
}
