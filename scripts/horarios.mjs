// Utilidades compartidas: lectura del calendario y conversión de hora Guatemala a UTC.
// Guatemala es UTC-6 todo el año (sin horario de verano).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
export const RUTA_CALENDARIO = join(RAIZ, "calendario.json");

export function leerCalendario(ruta = RUTA_CALENDARIO) {
  const datos = JSON.parse(readFileSync(ruta, "utf8"));
  if (!Array.isArray(datos.piezas)) throw new Error("calendario.json: 'piezas' debe ser una lista");
  return datos;
}

// "15:00" (Guatemala) -> { hora: 21, minuto: 0 } en UTC
export function aUTC(horaLocal) {
  const m = /^(\d{2}):(\d{2})$/.exec(horaLocal);
  if (!m) throw new Error(`Hora inválida: ${horaLocal}. Usa HH:MM`);
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) throw new Error(`Hora fuera de rango: ${horaLocal}`);
  return { hora: (h + 6) % 24, minuto: min };
}
