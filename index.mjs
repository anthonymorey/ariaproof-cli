#!/usr/bin/env node
const BASE_URL = (process.env.API_BASE_URL || "https://ariaproof.com").replace(/\/+$/, "");
const API_KEY = process.env.ARIAPROOF_API_KEY || process.env.API_KEY || "";
const COMMANDS = {
  "health": {
    "method": "GET",
    "path": "/healthz",
    "desc": "Check live AriaProof API health"
  },
  "sandbox": {
    "method": "POST",
    "path": "/v1/auth/sandbox",
    "desc": "Provision an instant trial workspace & Bearer key"
  },
  "audit": {
    "method": "POST",
    "path": "/v1/aria/audit",
    "desc": "Run a rendered-DOM WCAG 2.2 AA & EU EAA audit (pass --url https://example.com)"
  },
  "attest": {
    "method": "GET",
    "path": "/v1/aria/attest",
    "desc": "Read 12-point manual accessibility attestation"
  }
};

function printHelp() {
  console.log("AriaProof CLI & Accessibility CI Helper — https://ariaproof.com\n");
  console.log("Usage: node index.mjs <command> [--url <https://...>]\n");
  console.log("Commands:");
  for (const [k, v] of Object.entries(COMMANDS)) {
    console.log(`  ${k.padEnd(12)} ${v.method.padEnd(5)} ${v.path.padEnd(22)} ${v.desc}`);
  }
  console.log("\nEnvironment:");
  console.log("  ARIAPROOF_API_KEY   Bearer workspace key (from https://ariaproof.com)");
  console.log("  OpenAPI 3.1 Spec: https://ariaproof.com/openapi.json");
}

async function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];
  if (!cmd || cmd === "-h" || cmd === "--help" || !COMMANDS[cmd]) {
    printHelp();
    process.exit(cmd && cmd !== "-h" && cmd !== "--help" ? 1 : 0);
  }
  const spec = COMMANDS[cmd];
  const headers = { Accept: "application/json", "User-Agent": "ariaproof-cli/1.0" };
  if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;
  let body;
  if (spec.method === "POST") {
    headers["Content-Type"] = "application/json";
    const payload = {};
    const urlIdx = args.indexOf("--url");
    if (urlIdx !== -1 && args[urlIdx + 1]) {
      payload.url = args[urlIdx + 1];
      payload.target_url = args[urlIdx + 1];
    }
    body = JSON.stringify(payload);
  }
  const res = await fetch(`${BASE_URL}${spec.path}`, { method: spec.method, headers, body });
  const text = await res.text();
  if (!res.ok) {
    console.error(`HTTP ${res.status}: ${text}`);
    process.exit(1);
  }
  try {
    console.log(JSON.stringify(JSON.parse(text), null, 2));
  } catch {
    console.log(text);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
