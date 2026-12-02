// Construye rutas internas respetando el `base` de GitHub Pages.
export function url(ruta = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const limpia = ruta.replace(/^\//, '');
  return `${base}/${limpia}`;
}

export const fmtFecha = (d: Date) =>
  d.toLocaleDateString('es-ES', { year: 'numeric', month: 'long' });

export const EVID: Record<string, string> = { alto: 'alta', moderado: 'moderada', bajo: 'baja' };
