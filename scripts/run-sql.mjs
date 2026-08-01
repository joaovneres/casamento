// Executa um arquivo .sql no Supabase via Management API.
// Uso: node scripts/run-sql.mjs <caminho.sql>
import fs from 'node:fs';

const secrets = fs.readFileSync('secrets/tokens.env', 'utf8');
const get = (k) => (secrets.match(new RegExp('^' + k + '=(.*)$', 'm')) || [])[1]?.trim();
const TOKEN = get('SUPABASE_ACCESS_TOKEN');
const REF = get('SUPABASE_PROJECT_REF');
const sqlPath = process.argv[2];
if (!TOKEN || !REF || !sqlPath) {
  console.error('Faltando TOKEN, REF ou caminho do SQL');
  process.exit(1);
}
const query = fs.readFileSync(sqlPath, 'utf8');

const res = await fetch(`https://api.supabase.com/v1/projects/${REF}/database/query`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ query }),
});
const text = await res.text();
console.log('HTTP', res.status);
console.log(text.slice(0, 2000));
if (!res.ok) process.exit(1);
