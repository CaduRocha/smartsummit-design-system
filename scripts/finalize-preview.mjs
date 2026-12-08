// Ajusta o build estático (out/) para ser servido de qualquer subcaminho:
// a página do showcase vira index.html e as URLs das fontes no CSS ficam relativas.
import { copyFileSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync, renameSync, statSync } from "node:fs";
import { join } from "node:path";
const route = process.env.PREVIEW_ROUTE ?? "design-system";
copyFileSync(`out/${route}.html`, "out/index.html");
const cssDir = "out/_next/static/chunks";
if (existsSync(cssDir)) for (const f of readdirSync(cssDir).filter((f) => f.endsWith(".css"))) {
  const p = join(cssDir, f);
  writeFileSync(p, readFileSync(p, "utf8").replaceAll("url(./_next/static/media/", "url(../media/").replaceAll("url(/_next/static/media/", "url(../media/").replaceAll("url(/brand/", "url(../../../brand/"));
}
for (const f of ["design-system.html", "design-system.txt", "motion-lab.html", "motion-lab.txt", "motion-selecao.html", "motion-selecao.txt", "motion-selecao", "motion-final.html", "motion-final.txt", "motion-final", "404.html", "_not-found.html", "_not-found.txt", "index.txt", "design-system", "motion-lab", "_not-found"]) rmSync(join("out", f), { force: true, recursive: true });
for (const f of readdirSync("out")) if (f.startsWith("__next")) rmSync(join("out", f), { force: true });
console.log("preview pronto em out/");

// Hospedagens que reservam o prefixo "_" (ex.: artifacts): _next → assets
if (process.env.PREVIEW_RENAME_NEXT !== "0") {
  renameSync("out/_next", "out/assets");
  const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
  for (const f of walk("out").filter((f) => /\.(html|js|css|json|txt)$/.test(f))) {
    const s = readFileSync(f, "utf8");
    const t = s.replaceAll("/_next/", "/assets/").replaceAll('"_next/', '"assets/');
    if (t !== s) writeFileSync(f, t);
  }
  console.log("_next renomeado para assets/");
}
