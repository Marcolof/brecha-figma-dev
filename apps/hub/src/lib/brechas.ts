// Brechas Figma · web DEV · prototipo (relevamiento del 01/12/2026, actualizado el 04/12 y el 17/12/2026).
// Fuente editable: ../relevamiento-2026-12/brechas.json, generado desde MATRIZ-SIN-FINES.md.
import { images, texts } from '@brecha/content';

const SOURCE = 'relevamiento-2026-12/brechas.json';
const BASE = 'relevamiento-2026-12/';

export type SideState = 'ref' | 'ok' | 'diff' | 'na' | 'info';
export type Owner = 'DEV' | 'Pedido' | 'Prototipo' | 'Figma' | 'Decidir' | 'Coincide';

export interface BrechaSide {
  state: SideState;
  text: string;
  image: string | null;
}

export interface Brecha {
  num: string;
  tab: string;
  group: string;
  title: string;
  figma: BrechaSide;
  dev: BrechaSide;
  proto: BrechaSide;
  ref: string;
  ajustar: string;
  owners: Owner[];
  /** Descripción breve de lo que se observa (opcional). */
  observacion?: string;
}

interface Data {
  title: string;
  scope: string;
  surveyed: string;
  tabs: { id: string; title: string }[];
  notes: string[];
  items: Brecha[];
}

const empty: Data = { title: '', scope: '', surveyed: '', tabs: [], notes: [], items: [] };

export const brechas: Data = texts[SOURCE] ? (JSON.parse(texts[SOURCE]) as Data) : empty;

export const brechaTabs = brechas.tabs;
export const brechasOf = (tab: string) => brechas.items.filter((i) => i.tab === tab);
export const brechaByNum = (tab: string, num: string) => brechas.items.find((i) => i.tab === tab && i.num === num);
export const brechaRoute = (tab: string, num?: string) => `/brechas/${tab}${num ? '/' + num : ''}`;
export const brechaImage = (rel: string | null) => (rel ? images[BASE + rel] : undefined);

export function groupBrechas(items: Brecha[]) {
  const out: { group: string; items: Brecha[] }[] = [];
  for (const it of items) {
    let g = out.find((x) => x.group === it.group);
    if (!g) out.push((g = { group: it.group, items: [] }));
    g.items.push(it);
  }
  return out;
}

export const ownerLabel: Record<Owner, string> = {
  DEV: 'Ajustar en DEV',
  Pedido: 'Pedir a DEV (definición nueva)',
  Prototipo: 'Ajustar en el prototipo',
  Figma: 'Ajustar en Figma',
  Decidir: 'A decidir / verificar',
  Coincide: 'Coincide',
};

export const stateLabel: Record<SideState, string> = {
  ref: 'Referencia',
  ok: 'Coincide',
  diff: 'Difiere',
  na: 'No aplica',
  info: 'Sin referencia',
};
