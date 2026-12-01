// Programador: revisa calendario.json y publica las piezas cuya hora ya llegó.
// ESTADO: publicación NO activa. Falta el token de Meta (secreto META_PAGE_TOKEN).
// Sin token no se publica nada: solo se listan las piezas vencidas.
import { leerCalendario, aUTC } from "./horarios.mjs";

const cal = leerCalendario();
const ahora = Date.now();

// Una pieza está vencida si su fecha y hora (Guatemala) ya pasaron.
function vencida(p) {
  if (p.estado !== "programada") return false;
  const { hora, minuto } = aUTC(p.hora);
  const [anio, mes, dia] = p.fecha.split("-").map(Number); // fecha: "YYYY-MM-DD"
  const objetivo = Date.UTC(anio, mes - 1, dia, hora, minuto);
  return objetivo <= ahora;
}

const vencidas = cal.piezas.filter(vencida);

if (vencidas.length === 0) {
  console.log("Sin piezas vencidas.");
  process.exit(0);
}

if (!process.env.META_PAGE_TOKEN) {
  console.log(`Hay ${vencidas.length} pieza(s) vencida(s), pero falta META_PAGE_TOKEN. No se publica nada.`);
  process.exit(0);
}

// TODO: publicar con la API de Meta, registrar resultado en calendario.json,
// reintentar 2 veces (5 min) y avisar en error.
console.log("Publicación con Meta aún no implementada.");
