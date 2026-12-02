// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Convierte las citas escritas como [1] o [2,4] en el texto de una ficha
 * en superíndices que enlazan a la lista de referencias (#ref-n).
 */
function remarkCitas() {
  const patron = /\[(\d+(?:\s*[,–-]\s*\d+)*)\]/g;
  /** @param {any} nodo */
  const recorrer = (nodo) => {
    if (!nodo.children) return;
    const nuevos = [];
    for (const hijo of nodo.children) {
      if (hijo.type !== 'text' || !patron.test(hijo.value)) {
        recorrer(hijo);
        nuevos.push(hijo);
        continue;
      }
      patron.lastIndex = 0;
      let ultimo = 0;
      for (const m of hijo.value.matchAll(patron)) {
        if (m.index > ultimo) nuevos.push({ type: 'text', value: hijo.value.slice(ultimo, m.index) });
        const enlaces = m[1]
          .split(/\s*,\s*/)
          .map((n) => {
            const primero = n.split(/[–-]/)[0].trim();
            return `<a class="cita" href="#ref-${primero}">${n.replace('-', '–')}</a>`;
          })
          .join(',');
        nuevos.push({ type: 'html', value: `<sup>[${enlaces}]</sup>` });
        ultimo = m.index + m[0].length;
      }
      if (ultimo < hijo.value.length) nuevos.push({ type: 'text', value: hijo.value.slice(ultimo) });
    }
    nodo.children = nuevos;
  };
  return (/** @type {any} */ arbol) => recorrer(arbol);
}

// En GitHub Pages la web vive en https://<usuario>.github.io/<repo>/
// El workflow de despliegue rellena SITE y BASE_PATH automáticamente.
export default defineConfig({
  site: process.env.SITE ?? 'http://localhost:4321',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { remarkPlugins: [remarkCitas] },
});
