import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const aliases = {
  RAIHSUITE_TENANT_ID: ['RAIHSUITE_TENANT_ID', 'TENANT_ID'],
  RAIHSUITE_API_BASE_URL: ['RAIHSUITE_API_BASE_URL', 'RAISUITE_API_BASE'],
};

const required = Object.keys(aliases);

let missing = [];
for (const v of required) {
  if (!aliases[v].some((name) => process.env[name]?.trim())) {
    missing.push(v);
  }
}

if (missing.length) {
  console.error('[preflight] Missing required environment variables:', missing.join(', '));
  process.exit(1);
} else {
  console.log('[preflight] Environment OK.');
}

try {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const examplePath = path.join(__dirname, '..', '.env.example');
  const example = readFileSync(examplePath, 'utf-8');
  for (const v of required) {
    if (!aliases[v].some((name) => example.includes(name))) {
      console.warn(`[preflight] Variable ${v} not found in env.example.`);
    }
  }
} catch {}
