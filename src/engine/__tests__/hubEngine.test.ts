import { describe, expect, it } from "vitest";
import { countByCategory, filterResearchNotes, totalReadMinutes } from "../hubEngine";
import type { ResearchNote } from "../types";

const sampleNotes: ResearchNote[] = [
  {
    id: "hermes-oci",
    title: "Deploying Nous Hermes Agent on Oracle Cloud",
    category: "Infra",
    date: "Dec 2026",
    summary: "Running autonomous agents in Docker on Ubuntu 24.04.",
    keyTakeaways: ["Isolate agent runtime in containers"],
    stack: ["Docker", "Ubuntu 24.04", "Oracle Cloud"],
    readMinutes: 4,
    featured: true,
  },
  {
    id: "n8n-nod",
    title: "n8n Labs Nod Local-First AI Agent",
    category: "AI Agents",
    date: "Dec 2026",
    summary: "Evaluating open-source local-first agent workflows.",
    keyTakeaways: ["Local execution avoids vendor lock-in"],
    stack: ["n8n", "AI Agents"],
    readMinutes: 3,
  },
  {
    id: "code-trust",
    title: "Code Trust vs Coding Speed",
    category: "DevSecOps",
    date: "Dec 2026",
    summary: "Why AI-assisted teams bottleneck on review and verification.",
    keyTakeaways: ["Automated checks beat manual review"],
    stack: ["DevSecOps", "Code Review"],
    readMinutes: 5,
  },
];

describe("hubEngine", () => {
  it("filters by category accurately", () => {
    const res = filterResearchNotes(sampleNotes, {
      category: "AI Agents",
      query: "",
    });
    expect(res).toHaveLength(1);
    expect(res[0].id).toBe("n8n-nod");
  });

  it("filters by case-insensitive query across stack and title", () => {
    const res = filterResearchNotes(sampleNotes, {
      category: "All",
      query: "docker",
    });
    expect(res).toHaveLength(1);
    expect(res[0].id).toBe("hermes-oci");
  });

  it("returns all notes when category is All and query is blank", () => {
    const res = filterResearchNotes(sampleNotes, {
      category: "All",
      query: "   ",
    });
    expect(res).toHaveLength(3);
  });

  it("counts notes by category", () => {
    const counts = countByCategory(sampleNotes);
    expect(counts).toEqual({
      All: 3,
      "AI Agents": 1,
      Backend: 0,
      DevSecOps: 1,
      Infra: 1,
    });
  });

  it("sums total reading minutes", () => {
    expect(totalReadMinutes(sampleNotes)).toBe(12);
  });
});
