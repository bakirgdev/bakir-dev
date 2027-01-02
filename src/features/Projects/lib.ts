import {
  ComputerTerminal01Icon,
  ServerStack01Icon,
  WorkflowSquare01Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

export interface Project {
  name: string;
  description: string;
  // A square image path, or an icon while the project has no artwork of its own.
  visual: string | IconSvgElement;
  links: { label: string; href: string }[];
}

// Ordered by impact, highest first.
export const myProjects: Project[] = [
  {
    name: "CrocApp",
    description:
      "Unofficial native SwiftUI app for croc on iPhone, iPad and Mac: send files, folders and text to any device with a short code phrase. Free, open source and end-to-end encrypted.",
    visual: "/static/images/projects/crocapp.webp",
    links: [
      { label: "Website", href: "https://crocapp.dev" },
      { label: "GitHub", href: "https://github.com/bakirgdev/CrocApp" },
    ],
  },
  {
    name: "Omega",
    description:
      "Orchestrator mode for Claude Code: a lead session plans, sends the implementation to cheaper worker agents in parallel, re-runs every check and has a fresh reviewer read the finished diff.",
    visual: ComputerTerminal01Icon,
    links: [{ label: "GitHub", href: "https://github.com/bakirgdev/omega" }],
  },
  {
    name: "ai-native-sdlc",
    description:
      "My implementation of Anthropic's AI-native SDLC playbook as Claude Code skills, agents, rules and hooks. Every change moves through intent, design, plan, build, test and deploy.",
    visual: WorkflowSquare01Icon,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/bakirgdev/ai-native-sdlc",
      },
      {
        label: "Blog post",
        href: "/blog/ai-native-sdlc-and-agent-orchestration",
      },
    ],
  },
  {
    name: "gh-runners",
    description:
      "Self-hosted GitHub Actions runners for many organizations and repositories from one Docker Compose service. Every job gets a fresh container and its own Docker daemon, one job at a time.",
    visual: ServerStack01Icon,
    links: [
      { label: "GitHub", href: "https://github.com/bakirgdev/gh-runners" },
    ],
  },
];
