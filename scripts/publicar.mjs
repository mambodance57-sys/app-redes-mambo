// Programador: publica piezas vencidas en Instagram y Facebook.
// ESTADO: esqueleto. No publica nada todavía. Falta conectar Supabase y la API de Meta.
// Nunca escribir tokens aquí: se leen de variables de entorno (secretos de GitHub).

const required = ["SUPABASE_URL", "SUPABASE_SERVICE_KEY", "META_PAGE_TOKEN", "IG_USER_ID", "FB_PAGE_ID"];
const faltan = required.filter((k) => !process.env[k]);

if (faltan.length > 0) {
  console.log(`Faltan secretos: ${faltan.join(", ")}. No se publica nada.`);
  process.exit(0);
}

// TODO (siguiente paso):
// 1. Leer de Supabase las publicaciones con estado 'programada' y hora <= ahora.
// 2. Para cada una: marcar 'publicando', llamar a la API de Meta, registrar resultado.
// 3. Reintentar hasta 2 veces, espaciadas 5 minutos. Si falla, estado 'error' y aviso.
// 4. Borrar el archivo del bucket al quedar 'publicada'.
console.log("Esqueleto ejecutado. Sin publicaciones pendientes en este build.");
