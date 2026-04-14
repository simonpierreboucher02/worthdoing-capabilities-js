#!/usr/bin/env node

/**
 * WorthDoing Capabilities — Interactive CLI Explorer
 * Built by WorthDoing AI
 */

import * as readline from "node:readline";

// ── ANSI Colors ──────────────────────────────────────────────
const c = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  underline: "\x1b[4m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  red: "\x1b[31m",
  white: "\x1b[37m",
  bgBlue: "\x1b[44m",
  bgCyan: "\x1b[46m",
  bgGreen: "\x1b[42m",
  bgMagenta: "\x1b[45m",
};

// ── Capability Registry ──────────────────────────────────────
interface Capability {
  name: string;
  description: string;
  auth: string;
  envVar: string;
  methods: { name: string; description: string; example: string }[];
}

interface Provider {
  name: string;
  color: string;
  icon: string;
  category: string;
  capabilities: Capability[];
}

const providers: Provider[] = [
  {
    name: "Exa",
    color: c.cyan,
    icon: "🔍",
    category: "Search & Discovery",
    capabilities: [
      {
        name: "exa.search",
        description: "Semantic web search with AI-powered results",
        auth: "API Key (x-api-key header)",
        envVar: "EXA_API_KEY",
        methods: [
          { name: "search()", description: "Search the web with neural/keyword modes", example: 'runtime.exa.search({ query: "latest AI research", numResults: 10 })' },
          { name: "findSimilar()", description: "Find pages similar to a given URL", example: 'runtime.exa.findSimilar("https://arxiv.org/abs/2301.00001")' },
          { name: "contents()", description: "Extract content from known URLs", example: 'runtime.exa.contents(["https://example.com"])' },
          { name: "answer()", description: "Get a direct answer grounded by citations", example: 'runtime.exa.answer("What is quantum computing?")' },
        ],
      },
    ],
  },
  {
    name: "Tavily",
    color: c.green,
    icon: "🌐",
    category: "Search & Discovery",
    capabilities: [
      {
        name: "tavily.search",
        description: "AI-powered web search with answer summaries",
        auth: "Bearer Token",
        envVar: "TAVILY_API_KEY",
        methods: [
          { name: "search()", description: "Search with topic filtering and AI answers", example: 'runtime.tavily.search({ query: "climate change", topic: "news" })' },
          { name: "extract()", description: "Extract clean content from web pages", example: 'runtime.tavily.extract(["https://example.com"])' },
        ],
      },
    ],
  },
  {
    name: "Firecrawl",
    color: c.red,
    icon: "🔥",
    category: "Web Scraping",
    capabilities: [
      {
        name: "firecrawl.scrape",
        description: "Scrape, search, and map websites",
        auth: "Bearer Token",
        envVar: "FIRECRAWL_API_KEY",
        methods: [
          { name: "scrape()", description: "Scrape a URL and get clean markdown", example: 'runtime.firecrawl.scrape("https://example.com")' },
          { name: "search()", description: "Search the web and scrape results", example: 'runtime.firecrawl.search("AI frameworks", { limit: 5 })' },
          { name: "map()", description: "Discover all URLs on a website", example: 'runtime.firecrawl.map("https://docs.example.com")' },
        ],
      },
    ],
  },
  {
    name: "OpenRouter",
    color: c.magenta,
    icon: "🤖",
    category: "AI & LLM",
    capabilities: [
      {
        name: "openrouter.chat",
        description: "Chat with 350+ LLMs through one API",
        auth: "Bearer Token",
        envVar: "OPENROUTER_API_KEY",
        methods: [
          { name: "chat()", description: "Send chat completions to any model", example: 'runtime.openrouter.chat({ model: "anthropic/claude-sonnet-4", messages: [{ role: "user", content: "Hello!" }] })' },
          { name: "models()", description: "List and search available models", example: 'runtime.openrouter.models({ query: "claude" })' },
        ],
      },
    ],
  },
  {
    name: "OpenAlex",
    color: c.blue,
    icon: "📚",
    category: "Academic Research",
    capabilities: [
      {
        name: "openalex.works",
        description: "Search 250M+ scholarly papers, articles, and datasets",
        auth: "API Key (query param)",
        envVar: "OPENALEX_API_KEY",
        methods: [
          { name: "works()", description: "Search papers by keyword, DOI, or filters", example: 'runtime.openalex.works({ search: "transformer neural networks" })' },
          { name: "authors()", description: "Search researchers and author profiles", example: 'runtime.openalex.authors({ search: "Yoshua Bengio" })' },
          { name: "institutions()", description: "Search universities and organizations", example: 'runtime.openalex.institutions({ search: "MIT" })' },
        ],
      },
    ],
  },
  {
    name: "Financial Modeling Prep",
    color: c.green,
    icon: "📈",
    category: "Finance",
    capabilities: [
      {
        name: "fmp.quote",
        description: "Real-time stock quotes, company data, and financials",
        auth: "API Key (query param)",
        envVar: "FMP_API_KEY",
        methods: [
          { name: "quote()", description: "Get real-time stock quote", example: 'runtime.fmp.quote("AAPL")' },
          { name: "profile()", description: "Get company profile and details", example: 'runtime.fmp.profile("TSLA")' },
          { name: "financialStatements()", description: "Income, balance sheet, cash flow", example: 'runtime.fmp.financialStatements("MSFT", { type: "income" })' },
          { name: "historicalPrices()", description: "Historical daily price data", example: 'runtime.fmp.historicalPrices("GOOGL", { from: "2024-01-01" })' },
        ],
      },
    ],
  },
  {
    name: "EODHD",
    color: c.yellow,
    icon: "📊",
    category: "Finance",
    capabilities: [
      {
        name: "eodhd.eod",
        description: "End-of-day historical data and fundamentals",
        auth: "API Token (query param)",
        envVar: "EODHD_API_KEY",
        methods: [
          { name: "eod()", description: "End-of-day historical prices", example: 'runtime.eodhd.eod("AAPL.US")' },
          { name: "fundamentals()", description: "Company fundamental data", example: 'runtime.eodhd.fundamentals("AAPL.US")' },
          { name: "search()", description: "Search for tickers", example: 'runtime.eodhd.search("Apple")' },
        ],
      },
    ],
  },
  {
    name: "Documents",
    color: c.white,
    icon: "📄",
    category: "Document Generation",
    capabilities: [
      {
        name: "documents",
        description: "Generate LaTeX documents and process text",
        auth: "None",
        envVar: "—",
        methods: [
          { name: "generateLatex()", description: "Generate complete .tex files", example: 'DocumentClient.generateLatex({ outputPath: "paper.tex", title: "My Paper", content: [...] })' },
        ],
      },
    ],
  },
];

// ── UI Helpers ───────────────────────────────────────────────
function clearScreen(): void {
  process.stdout.write("\x1b[2J\x1b[H");
}

function printBanner(): void {
  const banner = `
${c.cyan}${c.bold}  ╦ ╦┌─┐┬─┐┌┬┐┬ ┬╔╦╗┌─┐┬┌┐┌┌─┐  ╔═╗╦
  ║║║│ │├┬┘ │ ├─┤ ║║│ │││││├┤   ╠═╣║
  ╚╩╝└─┘┴└─ ┴ ┴ ┴═╩╝└─┘┴┘└┘└─┘ ╩ ╩╩${c.reset}

  ${c.dim}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${c.reset}
  ${c.bold}  Capability Explorer${c.reset}  ${c.dim}v0.1.0${c.reset}
  ${c.dim}  AI That Decides What Matters${c.reset}
  ${c.dim}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${c.reset}
`;
  console.log(banner);
}

function printHelp(): void {
  console.log(`
  ${c.bold}Navigation:${c.reset}

    ${c.cyan}↑ / ↓${c.reset}    Move between items
    ${c.cyan}Enter${c.reset}    Select / Expand
    ${c.cyan}b${c.reset}        Back to provider list
    ${c.cyan}q${c.reset}        Quit
    ${c.cyan}?${c.reset}        Show this help
`);
}

function totalMethods(): number {
  return providers.reduce(
    (sum, p) => sum + p.capabilities.reduce((s, cap) => s + cap.methods.length, 0),
    0,
  );
}

function printStats(): void {
  const total = totalMethods();
  console.log(
    `  ${c.dim}${providers.length} providers${c.reset}  ${c.dim}│${c.reset}  ${c.dim}${total} methods${c.reset}  ${c.dim}│${c.reset}  ${c.dim}0 dependencies${c.reset}\n`,
  );
}

// ── Interactive Menu ─────────────────────────────────────────
type View = "providers" | "methods" | "detail";

let currentView: View = "providers";
let selectedIndex = 0;
let selectedProvider = 0;
let selectedMethod = 0;

function getVisibleItems(): string[] {
  if (currentView === "providers") {
    return providers.map(
      (p) =>
        `${p.icon}  ${p.color}${c.bold}${p.name}${c.reset}  ${c.dim}— ${p.category} (${p.capabilities.reduce((s, cap) => s + cap.methods.length, 0)} methods)${c.reset}`,
    );
  }

  if (currentView === "methods") {
    const p = providers[selectedProvider];
    const items: string[] = [];
    for (const cap of p.capabilities) {
      for (const method of cap.methods) {
        items.push(
          `${c.cyan}▸${c.reset} ${c.bold}${method.name}${c.reset}  ${c.dim}— ${method.description}${c.reset}`,
        );
      }
    }
    return items;
  }

  return [];
}

function getAllMethods(providerIdx: number): { name: string; description: string; example: string; capName: string; auth: string; envVar: string }[] {
  const p = providers[providerIdx];
  const result: { name: string; description: string; example: string; capName: string; auth: string; envVar: string }[] = [];
  for (const cap of p.capabilities) {
    for (const method of cap.methods) {
      result.push({ ...method, capName: cap.name, auth: cap.auth, envVar: cap.envVar });
    }
  }
  return result;
}

function render(): void {
  clearScreen();
  printBanner();
  printStats();

  if (currentView === "providers") {
    console.log(`  ${c.bold}${c.underline}Select a Provider${c.reset}\n`);
    const items = getVisibleItems();
    items.forEach((item, i) => {
      const prefix = i === selectedIndex ? `  ${c.bgCyan}${c.bold} ▶ ${c.reset} ` : "     ";
      console.log(`${prefix}${item}`);
    });
    console.log(`\n  ${c.dim}↑/↓ navigate  •  Enter select  •  q quit  •  ? help${c.reset}`);
  } else if (currentView === "methods") {
    const p = providers[selectedProvider];
    console.log(`  ${p.icon}  ${p.color}${c.bold}${p.name}${c.reset}  ${c.dim}— ${p.category}${c.reset}`);
    console.log(`  ${c.dim}Auth: ${p.capabilities[0].auth}  •  Env: ${p.capabilities[0].envVar}${c.reset}\n`);

    const items = getVisibleItems();
    items.forEach((item, i) => {
      const prefix = i === selectedIndex ? `  ${c.bgGreen}${c.bold} ▶ ${c.reset} ` : "     ";
      console.log(`${prefix}${item}`);
    });
    console.log(`\n  ${c.dim}↑/↓ navigate  •  Enter details  •  b back  •  q quit${c.reset}`);
  } else if (currentView === "detail") {
    const methods = getAllMethods(selectedProvider);
    const method = methods[selectedMethod];
    const p = providers[selectedProvider];

    console.log(`  ${p.icon}  ${p.color}${c.bold}${p.name}${c.reset} ${c.dim}›${c.reset} ${c.bold}${method.name}${c.reset}\n`);

    console.log(`  ${c.bold}Description${c.reset}`);
    console.log(`  ${method.description}\n`);

    console.log(`  ${c.bold}Capability${c.reset}    ${c.cyan}${method.capName}${c.reset}`);
    console.log(`  ${c.bold}Auth${c.reset}          ${method.auth}`);
    console.log(`  ${c.bold}Env Variable${c.reset}  ${c.yellow}${method.envVar}${c.reset}\n`);

    console.log(`  ${c.bold}Example${c.reset}\n`);
    console.log(`  ${c.green}${method.example}${c.reset}\n`);

    console.log(`  ${c.dim}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${c.reset}`);
    console.log(`\n  ${c.bold}Quick Install${c.reset}\n`);
    console.log(`  ${c.cyan}npm install worthdoing-capabilities${c.reset}\n`);
    console.log(`  ${c.bold}Setup${c.reset}\n`);
    console.log(`  ${c.green}import { CapabilityRuntime } from "worthdoing-capabilities";${c.reset}`);
    console.log(`  ${c.green}const runtime = new CapabilityRuntime();${c.reset}\n`);

    console.log(`  ${c.dim}b back  •  q quit${c.reset}`);
  }
}

// ── Main Loop ────────────────────────────────────────────────
function main(): void {
  const args = process.argv.slice(2);

  // Non-interactive: wdcap list
  if (args[0] === "list") {
    printBanner();
    console.log(`  ${c.bold}All Capabilities${c.reset}\n`);
    for (const p of providers) {
      console.log(`  ${p.icon}  ${p.color}${c.bold}${p.name}${c.reset}  ${c.dim}(${p.capabilities[0].envVar})${c.reset}`);
      for (const cap of p.capabilities) {
        for (const method of cap.methods) {
          console.log(`     ${c.cyan}▸${c.reset} ${c.bold}${method.name.padEnd(28)}${c.reset} ${c.dim}${method.description}${c.reset}`);
        }
      }
      console.log();
    }
    console.log(`  ${c.dim}Total: ${totalMethods()} methods across ${providers.length} providers${c.reset}\n`);
    process.exit(0);
  }

  // Non-interactive: wdcap help
  if (args[0] === "help" || args[0] === "--help" || args[0] === "-h") {
    printBanner();
    console.log(`  ${c.bold}Usage:${c.reset}\n`);
    console.log(`    ${c.cyan}wdcap${c.reset}           Launch interactive capability explorer`);
    console.log(`    ${c.cyan}wdcap list${c.reset}       List all capabilities`);
    console.log(`    ${c.cyan}wdcap help${c.reset}       Show this help message`);
    console.log(`    ${c.cyan}wdcap version${c.reset}    Show version\n`);
    process.exit(0);
  }

  if (args[0] === "version" || args[0] === "--version" || args[0] === "-v") {
    console.log("worthdoing-capabilities v0.1.0");
    process.exit(0);
  }

  // Interactive mode
  if (!process.stdin.isTTY) {
    console.log("Interactive mode requires a TTY. Use `wdcap list` for non-interactive output.");
    process.exit(1);
  }

  readline.emitKeypressEvents(process.stdin);
  process.stdin.setRawMode(true);

  render();

  process.stdin.on("keypress", (_str: string | undefined, key: readline.Key) => {
    if (!key) return;

    // Quit
    if (key.name === "q" || (key.ctrl && key.name === "c")) {
      clearScreen();
      console.log(`\n  ${c.cyan}${c.bold}Thanks for using WorthDoing AI${c.reset} ${c.dim}— worthdoing.ai${c.reset}\n`);
      process.exit(0);
    }

    // Help
    if (key.name === "question" || key.sequence === "?") {
      clearScreen();
      printBanner();
      printHelp();
      return;
    }

    // Back
    if (key.name === "b" || key.name === "escape") {
      if (currentView === "detail") {
        currentView = "methods";
        selectedIndex = selectedMethod;
      } else if (currentView === "methods") {
        currentView = "providers";
        selectedIndex = selectedProvider;
      }
      render();
      return;
    }

    // Navigate
    if (key.name === "up" || key.name === "k") {
      const max =
        currentView === "providers"
          ? providers.length
          : getAllMethods(selectedProvider).length;
      selectedIndex = (selectedIndex - 1 + max) % max;
      render();
      return;
    }

    if (key.name === "down" || key.name === "j") {
      const max =
        currentView === "providers"
          ? providers.length
          : getAllMethods(selectedProvider).length;
      selectedIndex = (selectedIndex + 1) % max;
      render();
      return;
    }

    // Select
    if (key.name === "return") {
      if (currentView === "providers") {
        selectedProvider = selectedIndex;
        selectedIndex = 0;
        currentView = "methods";
      } else if (currentView === "methods") {
        selectedMethod = selectedIndex;
        currentView = "detail";
      }
      render();
      return;
    }
  });
}

main();
