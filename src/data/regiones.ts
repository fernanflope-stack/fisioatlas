// Regiones del atlas. `vista` indica en qué silueta aparece el punto
// (anterior o posterior) y `x`,`y` su posición en el SVG (viewBox 0 0 200 440).
export const REGION_IDS = [
  'cabeza-atm',
  'cervical',
  'hombro',
  'codo',
  'muneca-mano',
  'dorsal',
  'lumbar',
  'cadera-pelvis',
  'rodilla',
  'tobillo-pie',
] as const;

export type RegionId = (typeof REGION_IDS)[number];

export interface Region {
  id: RegionId;
  nombre: string;
  descripcion: string;
  vista: 'anterior' | 'posterior';
  x: number;
  y: number;
}

export const REGIONES: Region[] = [
  { id: 'cabeza-atm', nombre: 'Cabeza y ATM', descripcion: 'Articulación temporomandibular, cefaleas de origen cervical.', vista: 'anterior', x: 100, y: 32 },
  { id: 'cervical', nombre: 'Columna cervical', descripcion: 'Cervicalgia, radiculopatía cervical, latigazo cervical.', vista: 'posterior', x: 100, y: 60 },
  { id: 'hombro', nombre: 'Hombro', descripcion: 'Manguito rotador, capsulitis, inestabilidad glenohumeral.', vista: 'anterior', x: 58, y: 84 },
  { id: 'codo', nombre: 'Codo', descripcion: 'Epicondilalgia lateral y medial, rigidez postraumática.', vista: 'anterior', x: 49, y: 160 },
  { id: 'muneca-mano', nombre: 'Muñeca y mano', descripcion: 'Túnel carpiano, De Quervain, rizartrosis, fracturas distales.', vista: 'anterior', x: 35, y: 238 },
  { id: 'dorsal', nombre: 'Columna dorsal y tórax', descripcion: 'Dorsalgia, disfunción costal, hipercifosis.', vista: 'posterior', x: 100, y: 118 },
  { id: 'lumbar', nombre: 'Columna lumbar', descripcion: 'Lumbalgia inespecífica, radiculopatía, estenosis de canal.', vista: 'posterior', x: 100, y: 192 },
  { id: 'cadera-pelvis', nombre: 'Cadera y pelvis', descripcion: 'Dolor glúteo lateral, artrosis de cadera, FAI, dolor inguinal.', vista: 'anterior', x: 80, y: 224 },
  { id: 'rodilla', nombre: 'Rodilla', descripcion: 'Dolor femoropatelar, LCA, menisco, tendinopatía rotuliana, artrosis.', vista: 'anterior', x: 84, y: 322 },
  { id: 'tobillo-pie', nombre: 'Tobillo y pie', descripcion: 'Esguince lateral, tendinopatía aquílea, fascitis plantar.', vista: 'anterior', x: 85, y: 402 },
];

export const regionPorId = (id: string) => REGIONES.find((r) => r.id === id);
