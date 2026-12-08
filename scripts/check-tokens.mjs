// Garante que os hex documentados em lib/ds/tokens.ts batem com styles/ds-tokens.css
// e que nenhum componente usa hex solto. Uso: node scripts/check-tokens.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const css = readFileSync("styles/ds-tokens.css", "utf8");
const ts = readFileSync("lib/ds/tokens.ts", "utf8");
let fail = 0;
for (const m of ts.matchAll(/token: "(--color-ss-[a-z-]+)",\s*hex: "(#[0-9a-f]{6})"/g)) {
  const re = new RegExp(`${m[1]}:\\s*(#[0-9a-f]{6})`, "i");
  const found = css.match(re)?.[1]?.toLowerCase();
  const ok = found === m[2];
  if (!ok) fail++;
  console.log(`${ok ? "ok  " : "FAIL"} ${m[1]} css=${found} ts=${m[2]}`);
}
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const f of [...walk("components/ds"), ...walk("app/design-system"), ...walk("app/motion-lab")].filter((f) => f.endsWith(".tsx"))) {
  const hits = readFileSync(f, "utf8").match(/#[0-9a-fA-F]{6}\b/g);
  if (hits) {
    fail++;
    console.log(`FAIL hex solto em ${f}: ${hits.join(", ")}`);
  }
}
console.log(fail ? `\n${fail} problema(s)` : "\nTokens em sincronia, nenhum hex solto.");
process.exit(fail ? 1 : 0);
