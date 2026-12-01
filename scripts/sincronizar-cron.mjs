// Lee calendario.json y reescribe el bloque 'schedule' de publicar.yml,
// con un disparo diario por cada hora distinta de las piezas programadas.
// Lo corre el workflow 'sincronizar' cada vez que cambia calendario.json.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { leerCalendario, aUTC } from "./horarios.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const ARCHIVO_WORKFLOW = join(RAIZ, ".github", "workflows", "publicar.yml");
const MARCA_INICIO = "# INICIO-CRON";
const MARCA_FIN = "# FIN-CRON";

const cal = leerCalendario();

// Solo piezas que aún no salieron.
const pendientes = cal.piezas.filter((p) => p.estado === "programada");

// Horas únicas en UTC, en formato de cron: "minuto hora * * *".
const expresiones = [...new Set(
  pendientes.map((p) => {
    const { hora, minuto } = aUTC(p.hora);
    return `${minuto} ${hora} * * *`;
  })
)].sort();

if (expresiones.length === 0) {
  // Sin piezas pendientes: un disparo diario inofensivo para no dejar el workflow vacío.
  expresiones.push("0 3 * * *");
}

const bloque = [
  MARCA_INICIO,
  "  schedule:",
  ...expresiones.map((e) => `    - cron: "${e}"`),
  "  " + MARCA_FIN,
].join("\n");

const original = readFileSync(ARCHIVO_WORKFLOW, "utf8");
const re = new RegExp(`${MARCA_INICIO}[\\s\\S]*?${MARCA_FIN}`);
if (!re.test(original)) throw new Error("publicar.yml no tiene las marcas INICIO-CRON / FIN-CRON");

const nuevo = original.replace(re, bloque);
writeFileSync(ARCHIVO_WORKFLOW, nuevo);
console.log(`Cron sincronizado: ${expresiones.length} disparo(s) diario(s) en UTC: ${expresiones.join(" | ")}`);
