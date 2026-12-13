export type CredentialTag =
  | "GitHub"
  | "HubSpot"
  | "Anthropic"
  | "Total TypeScript"
  | "AI Hero"
  | "Google Cloud";

export interface Credential {
  name: string;
  description: string;
  image: string;
  verify: string;
  tags: CredentialTag[];
  // No verifiable completion record: `verify` links to the course page.
  course?: boolean;
}

export const myCredentials: Credential[] = [
  {
    name: "Building with the Claude API",
    description: "Integrating Claude into applications with the Claude API.",
    image:
      "/static/images/credentials/anthropic/building-with-the-claude-api.webp",
    verify:
      "https://academy.claude.com/verify/44276e3ca498d70aedcd0d56c05a2086",
    tags: ["Anthropic"],
  },
  {
    name: "Claude Code 101",
    description:
      "Using Claude Code effectively in a daily development workflow and core coding tasks.",
    image: "/static/images/credentials/anthropic/claude-code-101.webp",
    verify:
      "https://academy.claude.com/verify/5ecf214a749eb61813c1c46cd021a1d2",
    tags: ["Anthropic"],
  },
  {
    name: "Claude Platform 101",
    description:
      "Building on the Claude Developer Platform from the ground up.",
    image: "/static/images/credentials/anthropic/claude-platform-101.webp",
    verify:
      "https://academy.claude.com/verify/84751d597ca917bf2635949a5f0e4db6",
    tags: ["Anthropic"],
  },
  {
    name: "Introduction to evals",
    description:
      "Choosing models by cost per task, building small evals and running them in CI.",
    image: "/static/images/credentials/anthropic/introduction-to-evals.webp",
    verify:
      "https://academy.claude.com/verify/e447457725baab3a71b456d48f8d49d5",
    tags: ["Anthropic"],
  },
  {
    name: "Claude 101",
    description:
      "Using Claude for everyday tasks, its core features and resources for advanced topics.",
    image: "/static/images/credentials/anthropic/claude-101.webp",
    verify:
      "https://academy.claude.com/verify/0cbeec1f6afc559d6c6108268b61c540",
    tags: ["Anthropic"],
  },
  {
    name: "AI Fluency: Framework and foundations",
    description:
      "Collaborating with AI effectively, efficiently, ethically and safely in real work.",
    image:
      "/static/images/credentials/anthropic/ai-fluency-framework-and-foundations.webp",
    verify:
      "https://academy.claude.com/verify/c9ee69d26b70d452b78f99897cb7907a",
    tags: ["Anthropic"],
  },
  {
    name: "AI Fluency for builders",
    description:
      "The 4D Framework for builders, from acceptance tests to owning what ships.",
    image: "/static/images/credentials/anthropic/ai-fluency-for-builders.webp",
    verify:
      "https://academy.claude.com/verify/8936b00dd893900f2cd8276f07c66e61",
    tags: ["Anthropic"],
  },
  {
    name: "AI capabilities and limitations",
    description:
      "How AI works, where its core capabilities are strong and where its limits appear.",
    image:
      "/static/images/credentials/anthropic/ai-capabilities-and-limitations.webp",
    verify:
      "https://academy.claude.com/verify/0b63cf62ed4f2af7a2d28d218b238e20",
    tags: ["Anthropic"],
  },
  {
    name: "AI Fluency for small businesses",
    description:
      "Practical AI collaboration skills for small business teams through the 4D Framework.",
    image:
      "/static/images/credentials/anthropic/ai-fluency-for-small-businesses.webp",
    verify:
      "https://academy.claude.com/verify/f1da97a5fb6920794a65072736ae6284",
    tags: ["Anthropic"],
  },
  {
    name: "Model Context Protocol: Advanced topics",
    description:
      "Production MCP patterns: sampling, notifications, file access and transports.",
    image:
      "/static/images/credentials/anthropic/model-context-protocol-advanced-topics.webp",
    verify:
      "https://academy.claude.com/verify/e37e25fb6b8f95276e8189fb0558d4a6",
    tags: ["Anthropic"],
  },
  {
    name: "Introduction to Model Context Protocol",
    description:
      "Building MCP servers and clients in Python that connect Claude to services.",
    image:
      "/static/images/credentials/anthropic/introduction-to-model-context-protocol.webp",
    verify:
      "https://academy.claude.com/verify/e6596042a765a0edff5b6d0559c578a9",
    tags: ["Anthropic"],
  },
  {
    name: "Claude Code in action",
    description:
      "Integrating Claude Code into a development workflow through practical coding tasks.",
    image: "/static/images/credentials/anthropic/claude-code-in-action.webp",
    verify:
      "https://academy.claude.com/verify/9fc17fa4c867ea0f4e0f85207f556a7a",
    tags: ["Anthropic"],
  },
  {
    name: "Introduction to agent skills",
    description:
      "Building, configuring and sharing Claude Code skills across teams and workflows.",
    image:
      "/static/images/credentials/anthropic/introduction-to-agent-skills.webp",
    verify:
      "https://academy.claude.com/verify/6a3cb289dc6798710765f6dd578a6db5",
    tags: ["Anthropic"],
  },
  {
    name: "Introduction to Claude Cowork",
    description:
      "Working with Claude on real files and steering multi-step work responsibly.",
    image:
      "/static/images/credentials/anthropic/introduction-to-claude-cowork.webp",
    verify:
      "https://academy.claude.com/verify/737e777665e8ea11356cb7690e56df03",
    tags: ["Anthropic"],
  },
  {
    name: "AI Fluency for educators",
    description:
      "Applying AI fluency to teaching practice and institutional strategy.",
    image: "/static/images/credentials/anthropic/ai-fluency-for-educators.webp",
    verify:
      "https://academy.claude.com/verify/eddc0553a595a39c6bfe0129ec6f6833",
    tags: ["Anthropic"],
  },
  {
    name: "AI Fluency for nonprofits",
    description:
      "Using AI to increase nonprofit impact and efficiency while staying true to the mission.",
    image:
      "/static/images/credentials/anthropic/ai-fluency-for-nonprofits.webp",
    verify:
      "https://academy.claude.com/verify/d3dd6f70fa33fd1784b87e702d498a6f",
    tags: ["Anthropic"],
  },
  {
    name: "Claude on Google Cloud",
    description:
      "Building and deploying Claude on Google Cloud: tool use, RAG and agents in production.",
    image: "/static/images/credentials/anthropic/claude-on-google-cloud.webp",
    verify:
      "https://academy.claude.com/verify/4a18e5039df226dd32f4849202c5d551",
    tags: ["Anthropic"],
  },
  {
    name: "Claude with Amazon Bedrock",
    description:
      "Building and deploying Claude on AWS: tool use, RAG pipelines and agents in production.",
    image:
      "/static/images/credentials/anthropic/claude-with-amazon-bedrock.webp",
    verify:
      "https://academy.claude.com/verify/aef8589bb160259950307751055e40d9",
    tags: ["Anthropic"],
  },
  {
    name: "Tool use with the Messages API",
    description:
      "Reliable, parallel and streamed tool calls, built-in tools and cutting their cost.",
    image:
      "/static/images/credentials/anthropic/tool-use-with-the-messages-api.webp",
    verify:
      "https://academy.claude.com/verify/f7fd289bf2e86cfa84071aafc81a801a",
    tags: ["Anthropic"],
  },
  {
    name: "Introduction to subagents",
    description:
      "Using and creating Claude Code subagents to delegate tasks and manage context.",
    image:
      "/static/images/credentials/anthropic/introduction-to-subagents.webp",
    verify:
      "https://academy.claude.com/verify/46bc03f1c85d619f7213385520b8c78e",
    tags: ["Anthropic"],
  },
  {
    name: "Deploying Claude Enterprise",
    description:
      "The five configuration decisions that shape a Claude Enterprise rollout.",
    image:
      "/static/images/credentials/anthropic/deploying-claude-enterprise-with-confidence.webp",
    verify:
      "https://academy.claude.com/verify/b9363707ee876ecd4c36671e8f15b3d9",
    tags: ["Anthropic"],
  },
  {
    name: "Introduction to Claude Tag",
    description:
      "Working with Claude as a Slack teammate, from single requests to ongoing work.",
    image:
      "/static/images/credentials/anthropic/introduction-to-claude-tag.webp",
    verify:
      "https://academy.claude.com/verify/815909b6b95727834d61b49e7b1346ca",
    tags: ["Anthropic"],
  },
  {
    name: "Building effective human-agent teams",
    description:
      "Moving teams from single-player to multiplayer AI with clear roles and norms.",
    image:
      "/static/images/credentials/anthropic/building-effective-human-agent-teams.webp",
    verify:
      "https://academy.claude.com/verify/4ac35ee325b19fefc915d5138c18b231",
    tags: ["Anthropic"],
  },
  {
    name: "Teaching AI Fluency",
    description:
      "Teaching and assessing AI fluency in instructor-led settings.",
    image: "/static/images/credentials/anthropic/teaching-ai-fluency.webp",
    verify:
      "https://academy.claude.com/verify/aeb85f93935026db98c54f6a5ce930a0",
    tags: ["Anthropic"],
  },
  {
    name: "AI Fluency for creative work",
    description:
      "Deciding where AI fits in a creative practice with the 4D Framework.",
    image:
      "/static/images/credentials/anthropic/ai-fluency-for-creative-work.webp",
    verify:
      "https://academy.claude.com/verify/35d13697e8bf9aa26232b27f3e02752c",
    tags: ["Anthropic"],
  },
  {
    name: "AI Fluency for pK–12 educators",
    description:
      "The 4D Framework for pK–12 teaching, student data protection and AI ethics.",
    image:
      "/static/images/credentials/anthropic/ai-fluency-for-k-12-educators.webp",
    verify:
      "https://academy.claude.com/verify/fe275e476e1d57c1385fca09b0a4bd02",
    tags: ["Anthropic"],
  },
  {
    name: "AI Fluency for students",
    description:
      "Responsible AI use for learning, career planning and academic work.",
    image: "/static/images/credentials/anthropic/ai-fluency-for-students.webp",
    verify:
      "https://academy.claude.com/verify/03f994eb9ebef4b172014563a8a3a3f4",
    tags: ["Anthropic"],
  },
  {
    name: "The AI-native SDLC playbook",
    description:
      "Bringing Claude into each SDLC stage so reviews keep pace with AI-written code.",
    image: "/static/images/credentials/anthropic/ai-native-sdlc-playbook.webp",
    verify: "https://academy.claude.com/courses/ai-native-sdlc-playbook",
    tags: ["Anthropic"],
    course: true,
  },
  {
    name: "GitHub Foundations",
    description:
      "Foundational GitHub products and concepts for collaborating and contributing on GitHub.",
    image: "/static/images/credentials/github/github-foundations.png",
    verify:
      "https://www.credly.com/badges/6e715e2b-cb75-4c1b-9a2f-aa4610e2c8fc",
    tags: ["GitHub"],
  },
  {
    name: "Introduction to Large Language Models",
    description:
      "What large language models are, where they are useful and how prompt tuning improves them.",
    image: "/static/images/credentials/google/llm-intro.png",
    verify:
      "https://www.skills.google/public_profiles/480398c5-ca1f-41e6-8d91-d662e7a197fa/badges/18421606",
    tags: ["Google Cloud"],
  },
  {
    name: "Introduction to Responsible AI",
    description:
      "What responsible AI is, why it matters and how Google applies its 7 AI principles.",
    image: "/static/images/credentials/google/intro-responsible-ai.png",
    verify:
      "https://www.skills.google/public_profiles/480398c5-ca1f-41e6-8d91-d662e7a197fa/badges/18421065",
    tags: ["Google Cloud"],
  },
  {
    name: "Introduction to Generative AI",
    description:
      "What generative AI is, how it is used and how it differs from traditional machine learning.",
    image: "/static/images/credentials/google/intro-gen-ai.png",
    verify:
      "https://www.skills.google/public_profiles/480398c5-ca1f-41e6-8d91-d662e7a197fa/badges/17719291",
    tags: ["Google Cloud"],
  },
  {
    name: "Digital Marketing",
    description:
      "Applying digital marketing practices with an inbound mindset.",
    image: "/static/images/credentials/hubspot/digital-marketing.png",
    verify:
      "https://app-eu1.hubspot.com/academy/achievements/h7mvzl5k/en/1/bakir-gracic/digital-marketing",
    tags: ["HubSpot"],
  },
  {
    name: "LLM Fundamentals",
    description:
      "How large language models work, to use them more effectively.",
    image: "/static/images/credentials/aihero/llm-fundamentals.png",
    verify: "https://www.aihero.dev/llm-fundamentals",
    tags: ["AI Hero"],
    course: true,
  },
  {
    name: "The AI Engineer Roadmap",
    description: "A roadmap for building AI-powered applications.",
    image: "/static/images/credentials/aihero/ai-engineer-roadmap.png",
    verify: "https://www.aihero.dev/ai-engineer-roadmap",
    tags: ["AI Hero"],
    course: true,
  },
  {
    name: "Model Context Protocol Tutorial",
    description:
      "The fundamentals of building with the Model Context Protocol.",
    image: "/static/images/credentials/aihero/mcp-tutorial.png",
    verify: "https://www.aihero.dev/model-context-protocol-tutorial",
    tags: ["AI Hero"],
    course: true,
  },
  {
    name: "Vercel AI SDK Tutorial",
    description:
      "Building LLM apps in TypeScript with the AI SDK: streaming, tools and agents.",
    image: "/static/images/credentials/aihero/vercel-ai-sdk-tutorial.png",
    verify: "https://www.aihero.dev/vercel-ai-sdk-tutorial",
    tags: ["AI Hero"],
    course: true,
  },
  {
    name: "Beginner's TypeScript",
    description: "Hands-on practice with the foundations of TypeScript.",
    image: "/static/images/credentials/totaltypescript/beginner-s-ts.png",
    verify: "https://www.totaltypescript.com/tutorials/beginners-typescript",
    tags: ["Total TypeScript"],
    course: true,
  },
  {
    name: "Solving TypeScript Errors",
    description:
      "Reading, interpreting and resolving TypeScript error messages.",
    image: "/static/images/credentials/totaltypescript/solving-ts-errors.webp",
    verify:
      "https://www.totaltypescript.com/tutorials/solving-typescript-errors",
    tags: ["Total TypeScript"],
    course: true,
  },
  {
    name: "React with TypeScript",
    description: "Typing React components, hooks and props with TypeScript.",
    image: "/static/images/credentials/totaltypescript/react-with-ts.webp",
    verify: "https://www.totaltypescript.com/tutorials/react-with-typescript",
    tags: ["Total TypeScript"],
    course: true,
  },
  {
    name: "Zod",
    description:
      "Validating data at runtime with Zod and inferring types from schemas.",
    image: "/static/images/credentials/totaltypescript/zod.png",
    verify: "https://www.totaltypescript.com/tutorials/zod",
    tags: ["Total TypeScript"],
    course: true,
  },
];
