#!/usr/bin/env node
// Comprueba que cada ficha cumple la plantilla antes de publicar.
// Uso: npm run validar   (se ejecuta también antes de cada build)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const RAIZ = 'src/content/patologias';
const SECCIONES = [
  'Definición',
  'Epidemiología',
  'Etiología y factores de riesgo',
  'Patogenia y fisiopatología',
  'Clínica',
  'Exploración',
  'Diagnóstico',
  'Diagnóstico diferencial',
  'Pruebas complementarias',
  'Abordaje fisioterapéutico',
  'Pronóstico',
  'Puntos clave',
];
const MESES_REVISION = 24;

const archivos = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? archivos(p) : p.endsWith('.md') ? [p] : [];
  });

let errores = 0;
let avisos = 0;
const error = (f, m) => { errores++; console.error(`✗ ${f}: ${m}`); };
const aviso = (f, m) => { avisos++; console.warn(`! ${f}: ${m}`); };

for (const ruta of archivos(RAIZ)) {
  const f = relative(RAIZ, ruta);
  const texto = readFileSync(ruta, 'utf8');
  const m = texto.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) { error(f, 'no tiene frontmatter'); continue; }
  const [, fm, cuerpo] = m;
  if (/^borrador:\s*true/m.test(fm)) { aviso(f, 'es un borrador (no se publica)'); continue; }

  // 1. Secciones obligatorias y en orden
  const h2 = [...cuerpo.matchAll(/^## (.+)$/gm)].map((x) => x[1].trim());
  let ultimo = -1;
  for (const s of SECCIONES) {
    const i = h2.indexOf(s);
    if (i === -1) error(f, `falta la sección «## ${s}»`);
    else if (i < ultimo) error(f, `la sección «${s}» está fuera de orden`);
    else ultimo = i;
  }

  // 2. Citas [n] dentro de rango y todas las referencias citadas
  const nRefs = (fm.match(/^\s+- cita:/gm) ?? []).length;
  const citadas = new Set();
  for (const c of cuerpo.matchAll(/\[(\d+(?:\s*[,–-]\s*\d+)*)\]/g)) {
    for (const parte of c[1].split(/\s*,\s*/)) {
      const [a, b = a] = parte.split(/[–-]/).map(Number);
      for (let k = a; k <= b; k++) citadas.add(k);
    }
  }
  for (const k of citadas) if (k < 1 || k > nRefs) error(f, `cita [${k}] sin referencia (hay ${nRefs})`);
  for (let k = 1; k <= nRefs; k++) if (!citadas.has(k)) aviso(f, `la referencia ${k} no se cita en el texto`);
  if (citadas.size === 0) error(f, 'no hay ninguna cita en el texto');

  // 3. Cada sección clínica debería tener al menos una cita
  const bloques = cuerpo.split(/^## /m).slice(1);
  for (const b of bloques) {
    const titulo = b.split('\n')[0].trim();
    if (['Abordaje fisioterapéutico', 'Etiología y factores de riesgo', 'Pruebas complementarias', 'Diagnóstico'].includes(titulo) && !/\[\d/.test(b))
      aviso(f, `la sección «${titulo}» no tiene citas`);
  }

  // 4. Fecha de revisión
  const fecha = fm.match(/^revisado:\s*(\S+)/m)?.[1];
  if (fecha) {
    const meses = (Date.now() - new Date(fecha).getTime()) / (1000 * 60 * 60 * 24 * 30.4);
    if (meses > MESES_REVISION) aviso(f, `revisada hace ${Math.round(meses)} meses: conviene actualizarla`);
  }

  // 5. Referencias con PMID o DOI
  const refs = fm.split(/^\s+- cita:/m).slice(1);
  refs.forEach((r, i) => {
    if (!/pmid:|doi:|url:/.test(r)) error(f, `la referencia ${i + 1} no tiene PMID, DOI ni URL`);
  });
}

console.log(`\n${errores} errores · ${avisos} avisos`);
process.exit(errores ? 1 : 0);
